export interface ItineraryItem {
  id: string;
  time: string;
  title: string;
  description: string;
  type: 'sight' | 'food' | 'transport' | 'logistics';
  locationName: string;
  tips?: string[];
}

export interface DayPlan {
  id: string;
  date: string;
  title: string;
  summary: string;
  highlights: string[];
  items: ItineraryItem[];
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
  maps?: {
    uri: string;
    title: string;
    placeAnswerSources?: {
      reviewSnippets?: {
        content: string;
      }[];
    };
  };
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  groundingChunks?: GroundingChunk[];
}