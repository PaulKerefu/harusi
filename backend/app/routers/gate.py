from fastapi import APIRouter

from app.schemas import GateScanRequest, GateScanResponse

router = APIRouter(prefix="/gate", tags=["gate"])


@router.post("/scan")
async def scan_gate(payload: GateScanRequest) -> GateScanResponse:
    if "invitation" not in payload.qrPayload:
        return GateScanResponse(status="reject", message="Invalid invitation QR.")

    return GateScanResponse(status="admit", message="Valid invitation. Karibu.")

