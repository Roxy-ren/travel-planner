import { useCallback } from 'react';
import { usePlanStore } from '../stores/planStore';
import type { TripRequest, PipelineEvent, TripPlan } from '@shared/types';

export function useAgentPipeline() {
  const { setRequest, addEvent, setResult, setIsPlanning, reset } = usePlanStore();

  const startPlanning = useCallback(async (request: TripRequest) => {
    reset();
    setRequest(request);
    setIsPlanning(true);

    try {
      const response = await fetch('/api/plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
      });

      if (!response.ok || !response.body) throw new Error('Request failed');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';
        for (const line of lines) {
          if (line.startsWith('data: ') && line !== 'data: [DONE]') {
            try {
              const event: PipelineEvent = JSON.parse(line.slice(6));
              addEvent(event);
              if (event.type === 'pipeline_complete' && event.data) {
                setResult(event.data as unknown as TripPlan);
              }
            } catch { /* skip parse errors */ }
          }
        }
      }
    } finally {
      setIsPlanning(false);
    }
  }, [reset, setRequest, addEvent, setResult, setIsPlanning]);

  return { startPlanning };
}
