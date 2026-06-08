from fastapi import APIRouter

from app.schemas import EventCreate, EventResponse

router = APIRouter(prefix="/events", tags=["events"])


@router.post("")
async def create_event(payload: EventCreate) -> EventResponse:
    return EventResponse(id="event-dev-1", **payload.model_dump())


@router.get("")
async def list_events() -> list[EventResponse]:
    return [
        EventResponse(
            id="event-dev-1",
            name="Harusi ya Asha na Juma",
            date="2026-09-12",
            city="Dar es Salaam",
        )
    ]

