import asyncio
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from backend.graph_engine import LiveCognitiveEngine
from backend.connection_manager import manager

app = FastAPI(title="AI Cognition Observatory")

# WebSocket/WebGL Cross-Origin Support
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        # Pass the specific socket to our Groq engine
        engine = LiveCognitiveEngine(websocket)
        
        while True:
            # Wait for the frontend to send a query string
            data = await websocket.receive_text()
            
            # Fire up the LangGraph reasoning engine
            asyncio.create_task(engine.execute(query=data))

    except WebSocketDisconnect:
        manager.disconnect(websocket)
    except Exception as e:
         print(f"Socket Error: {e}")
         manager.disconnect(websocket)

@app.get("/health")
async def health():
    return {"status": "Telemetry API Alive"}
