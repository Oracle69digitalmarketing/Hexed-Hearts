export enum View {
  DASHBOARD = 'Dashboard',
  STORYBOARD = 'Storyboard & Prompts',
  SCRIPT = 'Dialogue Script',
  TIMELINE = 'Production Timeline',
  WORKFLOW = 'Workflow & Stack',
}

export interface DialogueLine {
  character: string;
  line: string;
}

export interface Scene {
  id: string;
  title: string;
  duration: string;
  visuals: string;
  audio: string;
  transitions: string;
  dialogue: DialogueLine[];
  dreaminaPrompt: string;
}

export interface TimelineTask {
  day: string;
  task: string;
  subtasks: string;
  tools: string;
  deliverables: string;
}

export interface Tool {
  layer: string;
  name: string;
  purpose: string;
}

export interface Character {
  name: string;
  description: string;
}

export interface Act {
  title: string;
  points: string[];
}
