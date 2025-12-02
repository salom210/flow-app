import { WorkflowState } from "@/types/workflow";
import scoringData from "@/lib/data/scoring.json";

export interface ScoreBreakdown {
  structure: number;
  clarity: number;
  prompt: number;
  validation: number;
  average: number;
}

export function calculateScore(state: WorkflowState): ScoreBreakdown {
  const criteria = scoringData.criteria;
  let structure = 0;
  let clarity = 0;
  let prompt = 0;
  let validation = 0;

  // Structure score (based on storytelling technique selection and brainstorm quality)
  if (state.storytelling?.technique) {
    structure += 2; // Technique selected
  }
  if (state.brainstorm?.output && state.brainstorm.output.length > 100) {
    structure += 3; // Substantial brainstorm output
  } else if (state.brainstorm?.output && state.brainstorm.output.length > 50) {
    structure += 2;
  } else if (state.brainstorm?.output) {
    structure += 1;
  }

  // Clarity score (based on objective definition)
  if (state.objective?.description && state.objective.description.length > 50) {
    clarity += 2;
  } else if (state.objective?.description) {
    clarity += 1;
  }
  if (state.objective?.cta && state.objective.cta.length > 10) {
    clarity += 2;
  } else if (state.objective?.cta) {
    clarity += 1;
  }
  if (state.objective?.impactType) {
    clarity += 1;
  }

  // Prompt score (based on prompt generation)
  if (state.prompt?.generatedPrompt && state.prompt.generatedPrompt.length > 200) {
    prompt = 5;
  } else if (state.prompt?.generatedPrompt && state.prompt.generatedPrompt.length > 100) {
    prompt = 4;
  } else if (state.prompt?.generatedPrompt) {
    prompt = 3;
  }

  // Validation score (based on quality checklist completion)
  if (state.quality?.checklist) {
    const items = Object.values(state.quality.checklist);
    const completed = items.filter(Boolean).length;
    const total = items.length;
    validation = Math.round((completed / total) * 5);
  }

  // Normalize to 1-5 scale
  structure = Math.min(5, Math.max(1, structure));
  clarity = Math.min(5, Math.max(1, clarity));
  prompt = Math.min(5, Math.max(1, prompt));
  validation = Math.min(5, Math.max(1, validation));

  const average = (structure + clarity + prompt + validation) / 4;

  return {
    structure: Math.round(structure * 10) / 10,
    clarity: Math.round(clarity * 10) / 10,
    prompt: Math.round(prompt * 10) / 10,
    validation: Math.round(validation * 10) / 10,
    average: Math.round(average * 10) / 10,
  };
}

export function getStars(score: number): number {
  return Math.round(score);
}

export function hasBadge(score: number): boolean {
  return score >= scoringData.badge.threshold;
}

