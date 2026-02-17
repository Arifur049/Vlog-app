
export interface GroundingSource {
  title: string;
  uri: string;
}

export interface VlogScript {
  title: string;
  hook: string;
  mainPoints: {
    point: string;
    description: string;
    visualSuggestion: string;
  }[];
  callToAction: string;
  suggestedCaption: string;
  suggestedHashtags: string[];
}

export interface GenerationResult {
  script: VlogScript;
  sources: GroundingSource[];
}

export enum AppState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
