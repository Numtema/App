export interface Project {
  id: string;
  title: string;
  createdAt: number;
  originalRequest: string;
  jsonModel: any;
  finalPrompt: string;
  generatedImage?: string;
  generatedImageMeta?: {
    ratio: string;
    resolution: string;
  };
}

export interface PromptVariable {
  key: string;
  value: string | string[];
  description: string;
}

export interface AiResponse {
  subject: string;
  variables: Record<string, any>;
  prompt: string;
  explanation: string;
}

export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4';
export type Resolution = '1K' | '2K';

export interface StudioSettings {
  aspectRatio: AspectRatio;
  resolution: Resolution;
  style: string;
}
