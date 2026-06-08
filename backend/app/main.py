from fastapi import FastAPI

from app.routers import ai, auth, events, gate

app = FastAPI(title="Harusi Yangu API", version="0.1.0")

app.include_router(auth.router)
app.include_router(events.router)
app.include_router(ai.router)
app.include_router(gate.router)


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}

