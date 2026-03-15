import json
from typing import List
from fastapi import WebSocket, WebSocketDisconnect

class ConnectionManager:
    """
    Safeguard C: The 'Broken Pipe' Safeguard
    Maintains WebSocket state and silently handles dead connections 
    without interrupting the live reasoning loop.
    """
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        """
        Broadcasts message to all connected clients.
        Catches dead pipes and removes them silently.
        """
        dead_connections = []
        for connection in self.active_connections:
            try:
                await connection.send_json(message)
            except (WebSocketDisconnect, Exception):
                dead_connections.append(connection)

        # Cleanup dead pipes to avoid memory leaks/errors
        for connection in dead_connections:
            self.disconnect(connection)

manager = ConnectionManager()
