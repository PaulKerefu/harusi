from app.schemas import Tone


async def generate_meeting_minutes(notes: str) -> str:
    # Local stub. Production route will call Claude with a structured prompt.
    clean_notes = notes.strip() or "No notes provided."
    return (
        "Meeting Minutes Draft\n\n"
        "Agenda:\n"
        "- Review wedding committee progress.\n\n"
        "Discussion Notes:\n"
        f"{clean_notes}\n\n"
        "Action Items:\n"
        "- Confirm pending contributions.\n"
        "- Share next meeting reminder."
    )


async def generate_thank_you(recipient_name: str, tone: Tone) -> str:
    blessing = {
        Tone.neutral: "Tunawashukuru sana kwa upendo na mchango wenu.",
        Tone.christian: "Mungu awabariki sana kwa upendo na mchango wenu.",
        Tone.muslim: "Jazakallah kheri kwa upendo na mchango wenu.",
    }[tone]

    return f"Ndugu {recipient_name}, {blessing} Harusi imefanikiwa kwa sababu ya ushiriki wenu."

