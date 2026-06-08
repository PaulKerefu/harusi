import { Session, Tone } from '@/types';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL ?? 'http://localhost:8000';

async function post<TResponse>(path: string, body: unknown): Promise<TResponse> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json() as Promise<TResponse>;
}

export function requestOtp(payload: { phone: string }) {
  return post<{ ok: true }>('/auth/otp/request', payload);
}

export function verifyOtp(payload: { phone?: string; code: string }) {
  return post<Session>('/auth/otp/verify', payload);
}

export function draftMeetingMinutes(payload: { notes: string }) {
  return post<{ minutes: string }>('/ai/minutes', payload);
}

export function draftThankYou(payload: { tone: Tone; recipientName: string }) {
  return post<{ message: string }>('/ai/thank-you', payload);
}

export function validateGateScan(payload: { qrPayload: string }) {
  return post<{ status: 'admit' | 'warning' | 'reject'; message: string }>('/gate/scan', payload);
}

