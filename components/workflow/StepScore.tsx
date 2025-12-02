"use client";

import { useState, useEffect } from "react";
import { WorkflowState } from "@/types/workflow";
import { FloAvatar } from "@/components/FloAvatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { calculateScore, getStars, hasBadge, ScoreBreakdown } from "@/lib/utils/scoring";
import { Star, Trophy } from "lucide-react";
import { clearWorkflowState } from "@/lib/utils/workflow-state";

interface StepScoreProps {
  state: WorkflowState;
  onUpdate: (updates: Partial<WorkflowState>) => void;
  onPrev: () => void;
}

export function StepScore({ state, onUpdate, onPrev }: StepScoreProps) {
  const [scoreBreakdown, setScoreBreakdown] = useState<ScoreBreakdown | null>(null);

  useEffect(() => {
    const breakdown = calculateScore(state);
    setScoreBreakdown(breakdown);
    
    const stars = getStars(breakdown.average);
    const badge = hasBadge(breakdown.average) ? "Pitch Master" : undefined;
    
    onUpdate({
      score: {
        stars,
        criteria: breakdown,
        badge,
      },
    });
  }, [state, onUpdate]);

  const handleRestart = () => {
    clearWorkflowState();
    if (typeof window !== "undefined") {
      window.location.href = "/";
    }
  };

  if (!scoreBreakdown) {
    return <div>Calcul du score...</div>;
  }

  const stars = getStars(scoreBreakdown.average);
  const earnedBadge = hasBadge(scoreBreakdown.average);

  return (
    <div className="h-full flex flex-col space-y-5 overflow-y-auto">
      <div>
        <h2 className="text-3xl font-bold text-primary mb-2">
          Score final & Badge
        </h2>
        <p className="text-secondary font-medium">
          Consultez votre évaluation et vos résultats
        </p>
      </div>

      <FloAvatar
        message={`Félicitations ! Tu as terminé le workflow. Tu as obtenu ${stars} étoiles sur 5. ${earnedBadge ? "Et tu as débloqué le badge Pitch Master ! 🎉" : "Continue à t'améliorer pour débloquer le badge Pitch Master (4 étoiles minimum) !"}`}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5 text-primary" />
              Score global
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className={`h-8 w-8 ${
                      i <= stars
                        ? "fill-primary text-primary"
                        : "fill-muted text-muted"
                    }`}
                  />
                ))}
              </div>
              <span className="text-2xl font-bold text-primary">
                {scoreBreakdown.average.toFixed(1)}/5
              </span>
            </div>
          </CardContent>
        </Card>

        {earnedBadge && (
          <Card className="border-primary bg-primary-lighter">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-primary" />
                Badge débloqué
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant="default" className="text-lg px-4 py-2">
                🏆 Pitch Master
              </Badge>
              <p className="text-sm text-secondary font-medium mt-2">
                Félicitations ! Vous maîtrisez l'art du pitch deck avec l'IA.
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Détail du score</CardTitle>
          <CardDescription className="text-secondary">
            Répartition par critère
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">Structure</span>
                <span className="text-sm text-secondary font-medium">
                  {scoreBreakdown.structure.toFixed(1)}/5
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full"
                  style={{
                    width: `${(scoreBreakdown.structure / 5) * 100}%`,
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">Clarté</span>
                <span className="text-sm text-secondary font-medium">
                  {scoreBreakdown.clarity.toFixed(1)}/5
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full"
                  style={{
                    width: `${(scoreBreakdown.clarity / 5) * 100}%`,
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">Prompt</span>
                <span className="text-sm text-secondary font-medium">
                  {scoreBreakdown.prompt.toFixed(1)}/5
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full"
                  style={{
                    width: `${(scoreBreakdown.prompt / 5) * 100}%`,
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">Validation</span>
                <span className="text-sm text-secondary font-medium">
                  {scoreBreakdown.validation.toFixed(1)}/5
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full"
                  style={{
                    width: `${(scoreBreakdown.validation / 5) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between pt-2 mt-auto">
        <Button variant="outline" onClick={onPrev}>
          Précédent
        </Button>
        <Button onClick={handleRestart} variant="default">
          Recommencer
        </Button>
      </div>
    </div>
  );
}

