import { z } from "zod";

export type Sector = "banque" | "assurance" | "retail" | "luxe" | "santé" | "énergie";
export type Domain = "B2B" | "B2C" | "B2E";
export type ImpactType = "business" | "UX" | "ops";
export type StorytellingTechnique = 
  | "hero-journey" 
  | "probleme-tension-resolution" 
  | "before-after-bridge" 
  | "jtbd";
export type LLMOption = "GPT" | "Gemini" | "Claude" | "Llama" | "Perplexity";
export type Tool = "Gamma" | "SlidesAI" | "Google Slides";

export interface Brief {
  id: string;
  sector: Sector;
  domain: Domain;
  title: string;
  description: string;
  context: string;
  objectives: string[];
}

export interface StorytellingTechniqueData {
  id: StorytellingTechnique;
  name: string;
  description: string;
  structure: string[];
  recommendation?: string;
}

export interface LLMData {
  id: LLMOption;
  name: string;
  prompt: string;
  carbonFootprint?: string;
}

export interface WorkflowState {
  currentStep: number;
  startTime?: number;
  brief?: {
    sector: Sector;
    domain: Domain;
    briefId: string;
  };
  objective?: {
    impactType: ImpactType;
    cta: string;
    description: string;
  };
  storytelling?: {
    technique: StorytellingTechnique;
  };
  brainstorm?: {
    llm: LLMOption;
    output: string;
  };
  prompt?: {
    tool: Tool;
    generatedPrompt: string;
  };
  quality?: {
    checklist: Record<string, boolean>;
  };
  score?: {
    stars: number;
    criteria: {
      structure: number;
      clarity: number;
      prompt: number;
      validation: number;
    };
    badge?: "Pitch Master";
  };
}

export interface QualityChecklistItem {
  id: string;
  label: string;
  description?: string;
}

