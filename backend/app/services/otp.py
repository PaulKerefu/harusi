async def send_otp(phone: str) -> None:
    # Local stub. Production will write OTP to Redis and send through Africa's Talking.
    _ = phone


async def verify_otp_code(phone: str, code: str) -> bool:
    # Local stub accepts any 4+ digit code. Replace with Redis TTL lookup.
    _ = phone
    return len(code) >= 4

