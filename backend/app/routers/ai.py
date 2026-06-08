from fastapi import APIRouter

from app.schemas import MinutesRequest, MinutesResponse, ThankYouRequest, ThankYouResponse
from app.services.ai import generate_meeting_minutes, generate_thank_you

router = APIRouter(prefix="/ai", tags=["ai"])


@router.post("/minutes")
async def draft_minutes(payload: MinutesRequest) -> MinutesResponse:
    minutes = await generate_meeting_minutes(payload.notes)
    return MinutesResponse(minutes=minutes)


@router.post("/thank-you")
async def draft_thank_you(payload: ThankYouRequest) -> ThankYouResponse:
    message = await generate_thank_you(payload.recipientName, payload.tone)
    return ThankYouResponse(message=message)

