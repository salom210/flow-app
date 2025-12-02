"use client";

import { useState, useEffect } from "react";
import { WorkflowState } from "@/types/workflow";
import {
  initializeWorkflowState,
  loadWorkflowState,
  saveWorkflowState,
} from "@/lib/utils/workflow-state";
import { VerticalStepper } from "@/components/VerticalStepper";
import { StepIntro } from "./StepIntro";
import { StepBrief } from "./StepBrief";
import { StepObjective } from "./StepObjective";
import { StepStorytelling } from "./StepStorytelling";
import { StepBrainstorm } from "./StepBrainstorm";
import { StepPrompt } from "./StepPrompt";
import { StepGeneration } from "./StepGeneration";
import { StepQuality } from "./StepQuality";
import { StepScore } from "./StepScore";

const STEPS = [
  { id: 0, label: "Introduction", description: "Bienvenue dans Flo" },
  { id: 1, label: "Sélection du brief", description: "Choisissez votre contexte" },
  { id: 2, label: "Objectif du pitch", description: "Définissez vos objectifs" },
  { id: 3, label: "Storytelling", description: "Choisissez votre technique" },
  { id: 4, label: "Brainstorm LLM", description: "Générez votre storyline" },
  { id: 5, label: "Prompt final", description: "Générez le prompt" },
  { id: 6, label: "Génération", description: "Créez votre deck" },
  { id: 7, label: "Contrôle qualité", description: "Vérifiez votre travail" },
  { id: 8, label: "Score & Badge", description: "Consultez vos résultats" },
];

export function WorkflowWizard() {
  const [state, setState] = useState<WorkflowState>(() => {
    const loaded = loadWorkflowState();
    return loaded || initializeWorkflowState();
  });

  useEffect(() => {
    saveWorkflowState(state);
  }, [state]);

  const updateState = (updates: Partial<WorkflowState>) => {
    setState((prev) => ({ ...prev, ...updates }));
  };

  const goToStep = (step: number) => {
    updateState({ currentStep: step });
  };

  const nextStep = () => {
    if (state.currentStep < STEPS.length - 1) {
      goToStep(state.currentStep + 1);
    }
  };

  const prevStep = () => {
    if (state.currentStep > 0) {
      goToStep(state.currentStep - 1);
    }
  };

  const completedSteps = STEPS.filter(
    (step) => step.id < state.currentStep
  ).map((step) => step.id);

  const renderStep = () => {
    switch (state.currentStep) {
      case 0:
        return <StepIntro onNext={nextStep} />;
      case 1:
        return (
          <StepBrief
            state={state}
            onUpdate={updateState}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 2:
        return (
          <StepObjective
            state={state}
            onUpdate={updateState}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 3:
        return (
          <StepStorytelling
            state={state}
            onUpdate={updateState}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 4:
        return (
          <StepBrainstorm
            state={state}
            onUpdate={updateState}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 5:
        return (
          <StepPrompt
            state={state}
            onUpdate={updateState}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 6:
        return (
          <StepGeneration
            state={state}
            onUpdate={updateState}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 7:
        return (
          <StepQuality
            state={state}
            onUpdate={updateState}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 8:
        return (
          <StepScore
            state={state}
            onUpdate={updateState}
            onPrev={prevStep}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="h-screen w-screen overflow-hidden flex">
      <div className="w-80 flex-shrink-0 bg-white border-r border-gray-200 p-6 overflow-y-auto">
        <h2 className="text-2xl font-bold text-secondary mb-6">
          Workflow
        </h2>
        <VerticalStepper
          steps={STEPS}
          currentStep={state.currentStep}
          completedSteps={completedSteps}
        />
      </div>
      <div className="flex-1 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-6">
          <div className="bg-white border border-gray-200 rounded-lg p-6 lg:p-8 max-w-5xl mx-auto">
            {renderStep()}
          </div>
        </div>
      </div>
    </div>
  );
}

