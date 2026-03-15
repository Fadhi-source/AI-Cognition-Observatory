import time
import json
import uuid
from enum import Enum
from typing import Dict, Any, Optional
from pydantic import BaseModel, Field, field_validator

class NodeType(str, Enum):
    ANALYSIS = "ANALYSIS"
    HYPOTHESIS = "HYPOTHESIS"
    EVIDENCE = "EVIDENCE"
    SYNTHESIS = "SYNTHESIS"
    REFLECTION = "REFLECTION"

class CognitiveNode(BaseModel):
    id: str
    label: str
    type: NodeType
    metadata: Dict[str, Any] = Field(default_factory=dict)
    confidence: float = Field(default=1.0, ge=0.0, le=1.0)
    color: Optional[str] = None

    @field_validator('label')
    @classmethod
    def validate_label_length(cls, v: str) -> str:
        words = v.split()
        if len(words) > 3:
            raise ValueError('Label must be at most 3 words for DAG clarity.')
        return v

    def __init__(self, **data):
        super().__init__(**data)
        # Auto-assign colors based on confidence and type if not provided
        if not self.color:
            if self.type == NodeType.REFLECTION:
                self.color = "#BF00FF"  # Pulse Purple (Self-Correction)
            elif self.confidence < 0.6:
                self.color = "#FFB800"  # Tactical Amber (Low Confidence)
            else:
                self.color = "#00F0FF"  # Electric Cyan (High Confidence)

class GraphEvent(BaseModel):
    type: str  # e.g., 'NODE_CREATED', 'EDGE_CREATED', 'STREAM_COMPLETE'
    payload: Dict[str, Any]
    timestamp: int = Field(default_factory=lambda: int(time.time() * 1000))

def safe_parse(raw_json: str) -> CognitiveNode:
    """
    Safeguard A: The 'Broken Brain' Safeguard
    Guards against malformed LLM JSON or schema violations.
    Returns an error node instead of crashing the server.
    """
    try:
        data = json.loads(raw_json)
        return CognitiveNode(**data)
    except Exception as e:
        return CognitiveNode(
            id=f"err-{uuid.uuid4().hex[:8]}",
            label="Cognitive Parsing Error",
            type=NodeType.REFLECTION,
            confidence=0.0,
            metadata={"error": str(e), "raw_input": raw_json[:500]},
            color="#BF00FF"
        )
