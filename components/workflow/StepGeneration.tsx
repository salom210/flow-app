"use client";

import { WorkflowState } from "@/types/workflow";
import { FloAvatar } from "@/components/FloAvatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";

interface StepGenerationProps {
  state: WorkflowState;
  onUpdate: (updates: Partial<WorkflowState>) => void;
  onNext: () => void;
  onPrev: () => void;
}

const TOOL_LINKS: Record<string, string> = {
  Gamma: "https://gamma.app",
  SlidesAI: "https://slidesai.io",
  "Google Slides": "https://slides.google.com",
};

export function StepGeneration({
  state,
  onUpdate,
  onNext,
  onPrev,
}: StepGenerationProps) {
  const tool = state.prompt?.tool || "";
  const toolLink = TOOL_LINKS[tool] || "#";

  return (
    <div className="h-full flex flex-col space-y-5 overflow-y-auto">
      <div>
        <h2 className="text-3xl font-bold text-primary mb-2">
          Génération du deck
        </h2>
        <p className="text-secondary font-medium">
          Créez votre pitch deck dans l'outil de votre choix
        </p>
      </div>

      <FloAvatar
        message="Excellent ! Tu as maintenant tout ce qu'il faut. Va créer ton pitch deck dans l'outil que tu as choisi. Une fois terminé, reviens ici pour vérifier la qualité de ton travail."
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Étapes suivantes</CardTitle>
          <CardDescription className="text-secondary">
            Suivez ces instructions pour créer votre pitch deck
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <h3 className="font-semibold">1. Ouvrir l'outil</h3>
            <p className="text-sm text-secondary font-medium">
              Cliquez sur le lien ci-dessous pour accéder à {tool}
            </p>
            <Button asChild variant="default" className="gap-2">
              <a href={toolLink} target="_blank" rel="noopener noreferrer">
                Ouvrir {tool} <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold">2. Coller le prompt</h3>
            <p className="text-sm text-secondary font-medium">
              Utilisez le prompt que vous avez copié à l'étape précédente pour
              générer votre pitch deck.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold">3. Adapter le style</h3>
            <p className="text-sm text-secondary font-medium">
              Une fois le deck généré, prenez le temps d'adapter :
            </p>
            <ul className="list-disc list-inside text-sm text-secondary font-medium space-y-1 ml-4">
              <li>Les couleurs et la charte graphique</li>
              <li>Les visuels et images</li>
              <li>La typographie</li>
              <li>Les transitions entre slides</li>
              <li>La cohérence visuelle globale</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold">4. Vérifier le contenu</h3>
            <p className="text-sm text-secondary font-medium">
              Assurez-vous que le contenu généré correspond bien à vos attentes
              et ajustez si nécessaire.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-aqua border-primary">
        <CardHeader>
          <CardTitle className="text-primary">💡 Astuce</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-secondary font-medium">
            Prenez votre temps pour personnaliser le deck. Un pitch deck
            généré par IA est un excellent point de départ, mais la touche
            humaine fait toute la différence !
          </p>
        </CardContent>
      </Card>

      <div className="flex justify-between pt-2 mt-auto">
        <Button variant="outline" onClick={onPrev}>
          Précédent
        </Button>
        <Button onClick={onNext}>
          J'ai créé mon deck, continuer
        </Button>
      </div>
    </div>
  );
}

