"use client";

import { useState } from "react";
import { WorkflowState, StorytellingTechnique } from "@/types/workflow";
import { FloAvatar } from "@/components/FloAvatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import storytellingData from "@/lib/data/storytelling.json";
import { StorytellingTechniqueData } from "@/types/workflow";
import { AlertTriangle } from "lucide-react";

interface StepStorytellingProps {
  state: WorkflowState;
  onUpdate: (updates: Partial<WorkflowState>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function StepStorytelling({
  state,
  onUpdate,
  onNext,
  onPrev,
}: StepStorytellingProps) {
  const [selected, setSelected] = useState<StorytellingTechnique | "">(
    state.storytelling?.technique || ""
  );

  const techniques = storytellingData as StorytellingTechniqueData[];
  const selectedTechnique = techniques.find((t) => t.id === selected) as StorytellingTechniqueData | undefined;

  const handleNext = () => {
    if (selected) {
      onUpdate({
        storytelling: {
          technique: selected as StorytellingTechnique,
        },
      });
      onNext();
    }
  };

  return (
    <div className="h-full flex flex-col space-y-5 overflow-y-auto">
      <div>
        <h2 className="text-3xl font-bold text-primary mb-2">
          Technique de storytelling
        </h2>
        <p className="text-secondary font-medium">
          Choisissez la structure narrative qui convient à votre pitch
        </p>
      </div>

      <FloAvatar
        message="Chaque histoire a besoin d'une structure. Choisis la technique de storytelling qui correspond le mieux à ton contexte. Je te donnerai une recommandation basée sur ton brief !"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {techniques.map((technique) => {
          const isSelected = selected === technique.id;
          return (
            <Card
              key={technique.id}
              className={`cursor-pointer transition-all ${
                isSelected
                  ? "border-2 border-primary"
                  : "hover:border-primary-light"
              }`}
              onClick={() => setSelected(technique.id as StorytellingTechnique)}
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-primary">
                  {technique.name}
                  {isSelected && (
                    <span className="text-primary">✓ Sélectionné</span>
                  )}
                </CardTitle>
                <CardDescription className="text-secondary">{technique.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-secondary">Structure :</p>
                  <ul className="text-xs text-secondary space-y-1">
                    {technique.structure.slice(0, 4).map((step, i) => (
                      <li key={i}>• {step}</li>
                    ))}
                    {technique.structure.length > 4 && (
                      <li className="italic">... et {technique.structure.length - 4} autres étapes</li>
                    )}
                  </ul>
                  {technique.recommendation && (
                    <p className="text-xs text-primary">
                      💡 {technique.recommendation}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {selectedTechnique && (
        <Card className="border-primary">
          <CardHeader>
            <CardTitle className="text-primary">Structure complète : {selectedTechnique.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-2 text-sm">
              {selectedTechnique.structure.map((step, i) => (
                <li key={i} className="text-secondary">
                  {step}
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      )}

      <Alert variant="warning">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>IA Checkpoint : Biais narratifs</AlertTitle>
        <AlertDescription className="text-secondary">
          Chaque structure narrative peut introduire des biais. Par exemple, le
          Hero's Journey peut créer une vision trop optimiste, tandis que
          Problème→Tension→Résolution peut exagérer les problèmes. Reste
          conscient de ces biais et équilibre ton récit avec des faits
          objectifs.
        </AlertDescription>
      </Alert>

      <div className="flex justify-between pt-2 mt-auto">
        <Button variant="outline" onClick={onPrev} className="shadow-md">
          Précédent
        </Button>
        <Button onClick={handleNext} disabled={!selected} className="shadow-xl">
          Suivant
        </Button>
      </div>
    </div>
  );
}

