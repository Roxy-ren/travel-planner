import { create } from 'zustand';
import type { TripRequest, PipelineEvent, TripPlan, CacheStats } from '@shared/types';

interface PlanState {
  request: TripRequest | null;
  events: PipelineEvent[];
  result: TripPlan | null;
  cacheStats: CacheStats | null;
  isPlanning: boolean;
  setRequest: (r: TripRequest) => void;
  addEvent: (e: PipelineEvent) => void;
  setResult: (r: TripPlan) => void;
  setIsPlanning: (v: boolean) => void;
  reset: () => void;
}

export const usePlanStore = create<PlanState>((set) => ({
  request: null,
  events: [],
  result: null,
  cacheStats: null,
  isPlanning: false,
  setRequest: (r) => set({ request: r }),
  addEvent: (e) => set((s) => ({ events: [...s.events, e] })),
  setResult: (r) => set({ result: r }),
  setIsPlanning: (v) => set({ isPlanning: v }),
  reset: () => set({ request: null, events: [], result: null, isPlanning: false }),
}));
