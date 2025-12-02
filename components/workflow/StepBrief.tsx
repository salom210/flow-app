"use client";

import { useState } from "react";
import { WorkflowState, Sector, Domain } from "@/types/workflow";
import { FloAvatar } from "@/components/FloAvatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Select } from "@/components/ui/select";
import { SECTORS, DOMAINS } from "@/lib/constants";
import briefsData from "@/lib/data/briefs.json";
import { Brief } from "@/types/workflow";
import { AlertTriangle } from "lucide-react";

interface StepBriefProps {
  state: WorkflowState;
  onUpdate: (updates: Partial<WorkflowState>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function StepBrief({ state, onUpdate, onNext, onPrev }: StepBriefProps) {
  const [sector, setSector] = useState<Sector | "">(
    (state.brief?.sector as Sector) || ""
  );
  const [domain, setDomain] = useState<Domain | "">(
    (state.brief?.domain as Domain) || ""
  );

  const selectedBrief = (briefsData as Brief[]).find(
    (b) => b.sector === sector && b.domain === domain
  );

  const handleNext = () => {
    if (selectedBrief) {
      onUpdate({
        brief: {
          sector: sector as Sector,
          domain: domain as Domain,
          briefId: selectedBrief.id,
        },
      });
      onNext();
    }
  };

  return (
    <div className="h-full flex flex-col space-y-5 overflow-y-auto">
      <div>
        <h2 className="text-3xl font-bold text-primary mb-2">
          Sélection du brief
        </h2>
        <p className="text-secondary font-medium">
          Choisissez le contexte de votre pitch deck
        </p>
      </div>

      <FloAvatar
        message="Pour commencer, sélectionne le secteur et le domaine qui correspondent à ton projet. Cela va générer un brief adapté que tu pourras ajuster si besoin."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-primary">Secteur</CardTitle>
            <CardDescription className="text-secondary">Dans quel secteur travaillez-vous ?</CardDescription>
          </CardHeader>
          <CardContent>
            <Select
              value={sector}
              onChange={(e) => setSector(e.target.value as Sector)}
              className="border border-gray-200"
            >
              <option value="">Sélectionnez un secteur</option>
              {SECTORS.map((s) => (
                <option key={s} value={s}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </option>
              ))}
            </Select>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-primary">Domaine</CardTitle>
            <CardDescription className="text-secondary">Quel est votre marché cible ?</CardDescription>
          </CardHeader>
          <CardContent>
            <Select
              value={domain}
              onChange={(e) => setDomain(e.target.value as Domain)}
              className="border border-gray-200"
            >
              <option value="">Sélectionnez un domaine</option>
              {DOMAINS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </Select>
          </CardContent>
        </Card>
      </div>

      {selectedBrief && (
        <Card className="border-primary-light">
          <CardHeader>
            <CardTitle className="text-primary">{selectedBrief.title}</CardTitle>
            <CardDescription className="text-secondary">{selectedBrief.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2 text-secondary">Contexte :</h4>
              <p className="text-sm text-secondary">
                {selectedBrief.context}
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-secondary">Objectifs :</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-secondary">
                {selectedBrief.objectives.map((obj, i) => (
                  <li key={i}>{obj}</li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      )}

      <Alert variant="warning" className="border border-gray-200">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>IA Checkpoint : Vérification des sources</AlertTitle>
        <AlertDescription className="text-secondary">
          Les briefs sont des exemples génériques. Assure-toi de vérifier et
          adapter les informations selon ton contexte réel. L'IA peut générer
          des hallucinations - toujours valider les faits avec des sources
          fiables.
        </AlertDescription>
      </Alert>

      <div className="flex justify-between pt-2 mt-auto">
        <Button variant="outline" onClick={onPrev} className="shadow-md">
          Précédent
        </Button>
        <Button onClick={handleNext} disabled={!selectedBrief} className="shadow-xl">
          Suivant
        </Button>
      </div>
    </div>
  );
}

