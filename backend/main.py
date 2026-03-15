import asyncio
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from backend.graph_engine import CognitiveGraphEngine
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
        engine = CognitiveGraphEngine()
        # Trigger mock stream leverage core execution flows
        asyncio.create_task(engine.execute_thought_stream())

        
        while True:
            # Maintain persistent connection
            await websocket.receive_text()
    except WebSocketDisconnect:
        manager.disconnect(websocket)
    except Exception:
         manager.disconnect(websocket)

@app.get("/health")
async def health():
    return {"status": "Telemetry API Alive"}
