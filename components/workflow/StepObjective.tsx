"use client";

import { useState } from "react";
import { WorkflowState, ImpactType } from "@/types/workflow";
import { FloAvatar } from "@/components/FloAvatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { IMPACT_TYPES } from "@/lib/constants";
import { AlertTriangle } from "lucide-react";

interface StepObjectiveProps {
  state: WorkflowState;
  onUpdate: (updates: Partial<WorkflowState>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function StepObjective({
  state,
  onUpdate,
  onNext,
  onPrev,
}: StepObjectiveProps) {
  const [impactType, setImpactType] = useState<ImpactType | "">(
    state.objective?.impactType || ""
  );
  const [description, setDescription] = useState(
    state.objective?.description || ""
  );
  const [cta, setCta] = useState(state.objective?.cta || "");

  const handleNext = () => {
    if (impactType && description && cta) {
      onUpdate({
        objective: {
          impactType: impactType as ImpactType,
          description,
          cta,
        },
      });
      onNext();
    }
  };

  return (
    <div className="h-full flex flex-col space-y-5 overflow-y-auto">
      <div>
        <h2 className="text-3xl font-bold text-primary mb-2">
          Définir l'objectif du pitch
        </h2>
        <p className="text-secondary font-medium">
          Précisez l'impact attendu et votre call-to-action
        </p>
      </div>

      <FloAvatar
        message="Maintenant, définis clairement l'objectif de ton pitch. Quel impact veux-tu avoir ? Et quelle action veux-tu que ton audience prenne ?"
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Type d'impact attendu</CardTitle>
          <CardDescription className="text-secondary">
            Quel type d'impact visez-vous avec ce pitch ?
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Select
            value={impactType}
            onChange={(e) => setImpactType(e.target.value as ImpactType)}
          >
            <option value="">Sélectionnez un type d'impact</option>
            {IMPACT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type === "business"
                  ? "Business (ROI, revenus, croissance)"
                  : type === "UX"
                  ? "UX (expérience utilisateur, satisfaction)"
                  : "Ops (efficacité, processus, opérations)"}
              </option>
            ))}
          </Select>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Description de l'objectif</CardTitle>
          <CardDescription className="text-secondary">
            Décrivez en quelques phrases l'objectif principal de votre pitch
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Exemple : Convaincre les décideurs d'investir dans une solution digitale qui réduit les coûts opérationnels de 30% tout en améliorant l'expérience client..."
            rows={4}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Call-to-action (CTA)</CardTitle>
          <CardDescription className="text-secondary">
            Quelle action concrète voulez-vous que votre audience prenne ?
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            value={cta}
            onChange={(e) => setCta(e.target.value)}
            placeholder="Exemple : Planifier une démo, Signer un contrat pilote, Participer à un atelier..."
            rows={2}
          />
        </CardContent>
      </Card>

      <Alert variant="warning" className="border border-gray-200">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>IA Checkpoint : Attention aux surpromesses</AlertTitle>
        <AlertDescription className="text-secondary">
          Assure-toi que tes objectifs sont réalistes et mesurables. L'IA peut
          t'aider à formuler, mais évite les promesses exagérées qui pourraient
          nuire à ta crédibilité. Reste factuel et basé sur des données
          vérifiables.
        </AlertDescription>
      </Alert>

      <div className="flex justify-between pt-2 mt-auto">
        <Button variant="outline" onClick={onPrev} className="shadow-md">
          Précédent
        </Button>
        <Button onClick={handleNext} disabled={!impactType || !description || !cta} className="shadow-xl">
          Suivant
        </Button>
      </div>
    </div>
  );
}

