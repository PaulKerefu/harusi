# Harusi Yangu

Harusi Yangu is a full-lifecycle wedding committee management platform for Tanzania and East Africa.

This starter workspace contains:

- `mobile/` - Expo + React Native app skeleton.
- `backend/` - FastAPI backend skeleton.
- `outputs/HARUSI_YANGU_PRD.md` - practical PRD and MVP blueprint.

## MVP Focus

The first build targets the committee workflow:

- Phone OTP auth.
- Event setup.
- Contributor and pledge tracking.
- Manual payment recording.
- QR invitations.
- Gate scanner validation.
- AI-assisted meeting minutes and shukrani drafts through the backend.

## Integration Boundaries

Secrets stay on the backend:

- Claude API keys.
- Africa's Talking and Beem SMS credentials.
- Selcom Paylot credentials.
- Meta WhatsApp Cloud API credentials.

The mobile app calls `mobile/lib/api.ts`, which talks to the FastAPI backend.

## Local Development

Install dependencies separately when ready.

Mobile:

```bash
cd mobile
npm install
npm run start
```

Backend:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -e .
uvicorn app.main:app --reload
```

## Notes

This is a scaffold, not a fully installed app. The dependency manifests encode the intended stack, but no packages have been downloaded in this workspace.

