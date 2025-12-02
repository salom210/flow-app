"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="h-screen w-screen overflow-hidden flex items-center justify-center p-6 bg-light-grey">
      <div className="max-w-2xl w-full space-y-6">
        <div className="text-center space-y-4">
          <h1 className="text-6xl font-bold text-primary">Flo</h1>
          <p className="text-xl text-secondary font-medium">
            Votre guide intelligent pour créer des pitch decks impactants
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-5">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center border-2 border-primary-light">
                <span className="text-white text-xl font-bold">F</span>
              </div>
            </div>
            <div className="flex-1 pt-1">
              <p className="text-sm text-secondary leading-relaxed font-medium">
                Bienvenue ! Je suis Flo, ton assistant pour créer des pitch decks professionnels en utilisant l'IA de manière responsable. Prêt à commencer ton workflow ?
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-primary">À propos de ce workflow</h3>
          <p className="text-sm text-secondary mb-4">
            Apprenez à utiliser l'IA pour créer des pitch decks de qualité
          </p>
          <div>
            <h4 className="font-semibold mb-2 text-secondary">Ce que vous allez apprendre :</h4>
            <ul className="list-disc list-inside space-y-1 text-sm text-secondary">
              <li>Choisir un brief adapté à votre secteur et domaine</li>
              <li>Sélectionner une technique de storytelling efficace</li>
              <li>Brainstormer avec différents LLMs</li>
              <li>Générer des prompts optimisés pour Gamma ou SlidesAI</li>
              <li>Vérifier la qualité de votre travail</li>
              <li>Obtenir une évaluation et un badge</li>
            </ul>
          </div>
        </div>

        <div className="flex justify-center">
          <button
            onClick={() => router.push("/workflow")}
            className="px-8 py-3 bg-primary text-white rounded-md hover:bg-primary/90 font-medium text-lg"
          >
            Commencer le workflow
          </button>
        </div>
      </div>
    </div>
  );
}
