from fastapi import APIRouter

from app.schemas import OtpRequest, OtpVerifyRequest, SessionResponse
from app.services.otp import send_otp, verify_otp_code

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/otp/request")
async def request_otp(payload: OtpRequest) -> dict[str, bool]:
    await send_otp(payload.phone)
    return {"ok": True}


@router.post("/otp/verify")
async def verify_otp(payload: OtpVerifyRequest) -> SessionResponse:
    await verify_otp_code(payload.phone or "+255000000000", payload.code)
    return SessionResponse(
        token="dev-session-token",
        userId="dev-user",
        phone=payload.phone or "+255000000000",
        role="admin",
    )

