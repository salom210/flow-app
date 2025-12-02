"use client";

import { useState } from "react";
import { WorkflowState } from "@/types/workflow";
import { FloAvatar } from "@/components/FloAvatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import scoringData from "@/lib/data/scoring.json";
import { QualityChecklistItem } from "@/types/workflow";

interface StepQualityProps {
  state: WorkflowState;
  onUpdate: (updates: Partial<WorkflowState>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function StepQuality({
  state,
  onUpdate,
  onNext,
  onPrev,
}: StepQualityProps) {
  const checklistItems = scoringData.qualityChecklist.items as QualityChecklistItem[];
  
  const [checklist, setChecklist] = useState<Record<string, boolean>>(
    state.quality?.checklist ||
      checklistItems.reduce((acc, item) => {
        acc[item.id] = false;
        return acc;
      }, {} as Record<string, boolean>)
  );

  const handleToggle = (id: string) => {
    setChecklist((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const allChecked = Object.values(checklist).every(Boolean);
  const checkedCount = Object.values(checklist).filter(Boolean).length;

  const handleNext = () => {
    onUpdate({
      quality: {
        checklist,
      },
    });
    onNext();
  };

  return (
    <div className="h-full flex flex-col space-y-5 overflow-y-auto">
      <div>
        <h2 className="text-3xl font-bold text-primary mb-2">
          Contrôle qualité
        </h2>
        <p className="text-secondary font-medium">
          Vérifiez la qualité de votre pitch deck avant la notation finale
        </p>
      </div>

      <FloAvatar
        message="Dernière étape avant la notation ! Vérifie chaque point de cette checklist pour t'assurer que ton pitch deck est de qualité professionnelle."
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-primary">
            Checklist qualité ({checkedCount}/{checklistItems.length})
          </CardTitle>
          <CardDescription className="text-secondary">
            Cochez tous les points vérifiés dans votre pitch deck
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {checklistItems.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors"
            >
              <Checkbox
                id={item.id}
                checked={checklist[item.id]}
                onCheckedChange={() => handleToggle(item.id)}
                className="mt-1"
              />
              <label
                htmlFor={item.id}
                className="flex-1 cursor-pointer"
              >
                <div className="font-medium">{item.label}</div>
                {item.description && (
                  <div className="text-sm text-secondary font-medium mt-1">
                    {item.description}
                  </div>
                )}
              </label>
            </div>
          ))}
        </CardContent>
      </Card>

      {allChecked && (
        <Card className="border-primary bg-primary-lighter">
          <CardContent className="pt-6">
            <p className="text-center font-semibold text-primary">
              ✓ Tous les points de contrôle sont validés ! Excellent travail.
            </p>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-between pt-2 mt-auto">
        <Button variant="outline" onClick={onPrev}>
          Précédent
        </Button>
        <Button onClick={handleNext}>
          Voir mon score
        </Button>
      </div>
    </div>
  );
}

