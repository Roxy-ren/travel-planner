// ---- User Input ----
export interface TripRequest {
  destination_type: string;
  origin: string;
  start_date: string;
  days: number;
  budget: string;
  interests: string[];
  people: number;
}

// ---- Agent Outputs ----
export interface PlannerOutput {
  destination_type: string;
  days: number;
  budget: string;
  interests: string[];
  people: number;
  origin: string;
  start_date: string;
}

export interface CityOption {
  city: string;
  country: string;
  reason: string;
  score: number;
  best_season: string;
}

export interface DestinationOutput {
  cities: CityOption[];
}

export interface DayPlan {
  day: number;
  date: string;
  attractions: string[];
  meals: string[];
  transport: string;
  notes: string;
}

export interface ItineraryOutput {
  days: DayPlan[];
}

export interface BudgetBreakdown {
  total: number;
  currency: string;
  flights: number;
  hotel: number;
  food: number;
  tickets: number;
  transport: number;
  other: number;
}

export interface BudgetOutput {
  breakdown: BudgetBreakdown;
}

export interface WeatherInfo {
  date: string;
  temp_high: number;
  temp_low: number;
  condition: string;
  humidity: number;
  clothing_tips: string;
}

export interface WeatherOutput {
  weather: WeatherInfo[];
}

export interface TripPlan {
  id: string;
  planner: PlannerOutput;
  destination: DestinationOutput;
  itinerary: ItineraryOutput;
  budget: BudgetOutput;
  weather: WeatherOutput;
  created_at: string;
}

// ---- SSE Events ----
export interface PipelineEvent {
  type: 'agent_start' | 'agent_complete' | 'agent_error' | 'pipeline_complete' | 'cache_hit';
  agent?: string;
  data?: Record<string, unknown>;
  message?: string;
  cache_level?: string;
  tokens_saved?: number;
  timestamp: number;
}

// ---- API Responses ----
export interface CacheStats {
  hits: number;
  misses: number;
  hit_rate: number;
  tokens_saved_total: number;
  by_level: Record<string, { hits: number; misses: number }>;
}

export interface HistoryItem {
  id: string;
  destination_type: string;
  days: number;
  budget: string;
  created_at: string;
  cached: boolean;
}
