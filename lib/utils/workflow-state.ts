import { WorkflowState } from "@/types/workflow";

const STORAGE_KEY = "flo-workflow-state";

export function saveWorkflowState(state: WorkflowState): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
}

export function loadWorkflowState(): WorkflowState | null {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored) as WorkflowState;
      } catch {
        return null;
      }
    }
  }
  return null;
}

export function clearWorkflowState(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY);
  }
}

export function initializeWorkflowState(): WorkflowState {
  return {
    currentStep: 0,
    startTime: Date.now(),
  };
}

