import asyncio
import os
from typing import TypedDict, List
from dotenv import load_dotenv

from langgraph.graph import StateGraph, END
from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate
from backend.schemas import CognitiveNode, GraphEvent
from fastapi import WebSocket

# Load the GROQ_API_KEY from your .env file
load_dotenv()

# Define the shared memory for the AI Agent
class ObservatoryState(TypedDict):
    query: str
    nodes: List[CognitiveNode]
    edges: List[tuple]
    current_step: str

class LiveCognitiveEngine:
    """
    The True LangGraph Brain powered by Groq LPUs. 
    Routes a user query through discrete cognitive steps and streams the topological state.
    """
    def __init__(self, websocket: WebSocket):
        self.ws = websocket
        
        # Initialize Groq using Llama 3 8B for extreme speed
        self.llm = ChatGroq(
            model="llama3-8b-8192", 
            temperature=0.2,
            api_key=os.getenv("GROQ_API_KEY")
        )
        
        # Force the LLM to strictly output our Pydantic schema
        self.structured_llm = self.llm.with_structured_output(CognitiveNode)

    async def broadcast_thought(self, node: CognitiveNode, parent_id: str = None):
        """Streams the parsed thought directly to the WebGL frontend."""
        # 1. Send the Node
        node_event = GraphEvent(type="NODE_CREATED", payload=node.model_dump(mode='json'))
        await self.ws.send_json(node_event.model_dump(mode='json'))
        
        # Slight delay so the UI animation doesn't look like a chaotic explosion
        await asyncio.sleep(0.3) 

        # 2. Send the Edge if it connects to previous reasoning
        if parent_id:
            edge_event = GraphEvent(type="EDGE_CREATED", payload={"source": parent_id, "target": node.id})
            await self.ws.send_json(edge_event.model_dump(mode='json'))
            await asyncio.sleep(0.3)

    # --- LANGGRAPH NODES ---

    async def analyze_query(self, state: ObservatoryState):
        prompt = ChatPromptTemplate.from_messages([
            ("system", "You are the Analysis sector of an AI. Deconstruct the user's query into a core problem space. Keep the label under 3 words. Set type to ANALYSIS."),
            ("user", "Query: {query}")
        ])
        chain = prompt | self.structured_llm
        thought = await chain.ainvoke({"query": state["query"]})
        
        await self.broadcast_thought(thought)
        return {"nodes": [thought], "current_step": thought.id}

    async def generate_hypothesis(self, state: ObservatoryState):
        parent_id = state["current_step"]
        prompt = ChatPromptTemplate.from_messages([
            ("system", "Generate a plausible hypothesis for the query based on the initial analysis. Keep the label under 3 words. Set type to HYPOTHESIS."),
            ("user", "Query: {query}")
        ])
        chain = prompt | self.structured_llm
        thought = await chain.ainvoke({"query": state["query"]})
        
        await self.broadcast_thought(thought, parent_id)
        return {"nodes": [thought], "current_step": thought.id}

    async def synthesize_answer(self, state: ObservatoryState):
        parent_id = state["current_step"]
        prompt = ChatPromptTemplate.from_messages([
            ("system", "Provide a final synthesis/answer to the query. Keep the label under 3 words. Set type to SYNTHESIS. Set confidence to 1.0."),
            ("user", "Query: {query}")
        ])
        chain = prompt | self.structured_llm
        thought = await chain.ainvoke({"query": state["query"]})
        
        await self.broadcast_thought(thought, parent_id)
        return {"nodes": [thought], "current_step": thought.id}

    # --- BUILD THE GRAPH ---
    def build_graph(self):
        workflow = StateGraph(ObservatoryState)
        
        workflow.add_node("analyze", self.analyze_query)
        workflow.add_node("hypothesis", self.generate_hypothesis)
        workflow.add_node("synthesize", self.synthesize_answer)

        workflow.set_entry_point("analyze")
        workflow.add_edge("analyze", "hypothesis")
        workflow.add_edge("hypothesis", "synthesize")
        workflow.add_edge("synthesize", END)

        return workflow.compile()

    async def execute(self, query: str):
        graph = self.build_graph()
        await graph.ainvoke({
            "query": query,
            "nodes": [],
            "edges": [],
            "current_step": None
        })
        
        complete_event = GraphEvent(type="STREAM_COMPLETE", payload={"status": "done"})
        await self.ws.send_json(complete_event.model_dump(mode='json'))
