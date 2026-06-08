from enum import StrEnum
from pydantic import BaseModel, Field


class Role(StrEnum):
    admin = "admin"
    member = "member"
    vendor = "vendor"


class Tone(StrEnum):
    neutral = "neutral"
    christian = "christian"
    muslim = "muslim"


class OtpRequest(BaseModel):
    phone: str


class OtpVerifyRequest(BaseModel):
    phone: str | None = None
    code: str = Field(min_length=4, max_length=8)


class SessionResponse(BaseModel):
    token: str
    userId: str
    phone: str
    role: Role


class EventCreate(BaseModel):
    name: str
    date: str
    city: str


class EventResponse(EventCreate):
    id: str


class MinutesRequest(BaseModel):
    notes: str


class MinutesResponse(BaseModel):
    minutes: str


class ThankYouRequest(BaseModel):
    tone: Tone
    recipientName: str


class ThankYouResponse(BaseModel):
    message: str


class GateScanRequest(BaseModel):
    qrPayload: str


class GateScanResponse(BaseModel):
    status: str
    message: str

