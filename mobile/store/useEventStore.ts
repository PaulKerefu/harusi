import { create } from 'zustand';

type EventState = {
  currentEventId: string | null;
  setCurrentEventId: (eventId: string) => void;
};

export const useEventStore = create<EventState>((set) => ({
  currentEventId: null,
  setCurrentEventId: (currentEventId) => set({ currentEventId })
}));

