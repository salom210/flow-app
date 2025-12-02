"use client";

import { FloAvatar } from "@/components/FloAvatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface StepIntroProps {
  onNext: () => void;
}

export function StepIntro({ onNext }: StepIntroProps) {
  return (
    <div className="h-full flex flex-col space-y-5 overflow-y-auto">
      <div className="text-center space-y-3">
        <h1 className="text-4xl font-bold text-primary">
          Bienvenue dans Flo
        </h1>
        <p className="text-lg text-secondary max-w-2xl mx-auto font-medium">
          Votre guide intelligent pour créer des pitch decks impactants avec l'IA
        </p>
      </div>

      <FloAvatar
        message="Salut ! Je suis Flo, ton assistant pour ce workflow. Je vais te guider étape par étape pour créer un pitch deck professionnel en utilisant l'IA de manière responsable et efficace. Prêt à commencer ?"
        className="max-w-2xl mx-auto"
      />

      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="text-primary">Objectif de ce workflow</CardTitle>
          <CardDescription className="text-secondary">
            Apprenez à utiliser l'IA pour créer des pitch decks de qualité
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <h3 className="font-semibold text-secondary">Ce que vous allez faire :</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-secondary">
              <li>Choisir un brief adapté à votre secteur et domaine</li>
              <li>Sélectionner une technique de storytelling</li>
              <li>Brainstormer avec un LLM de votre choix</li>
              <li>Générer un prompt pour Gamma ou SlidesAI</li>
              <li>Vérifier la qualité de votre travail</li>
              <li>Obtenir une évaluation et un badge</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-center pt-2">
        <Button onClick={onNext} size="lg" className="px-8 shadow-xl">
          Commencer
        </Button>
      </div>
    </div>
  );
}

