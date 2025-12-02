"use client";

import { useState } from "react";
import { WorkflowState, LLMOption } from "@/types/workflow";
import { FloAvatar } from "@/components/FloAvatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import llmsData from "@/lib/data/llms.json";
import briefsData from "@/lib/data/briefs.json";
import storytellingData from "@/lib/data/storytelling.json";
import { LLMData, Brief, StorytellingTechniqueData } from "@/types/workflow";
import { AlertTriangle, Copy, Leaf } from "lucide-react";

interface StepBrainstormProps {
  state: WorkflowState;
  onUpdate: (updates: Partial<WorkflowState>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function StepBrainstorm({
  state,
  onUpdate,
  onNext,
  onPrev,
}: StepBrainstormProps) {
  const [selectedLLM, setSelectedLLM] = useState<LLMOption | "">(
    state.brainstorm?.llm || ""
  );
  const [output, setOutput] = useState(state.brainstorm?.output || "");

  const llms = llmsData as LLMData[];
  const selectedLLMData = llms.find((l) => l.id === selectedLLM);
  const brief = (briefsData as Brief[]).find(
    (b) => b.id === state.brief?.briefId
  );
  const storytelling = (storytellingData as StorytellingTechniqueData[]).find(
    (s) => s.id === state.storytelling?.technique
  );

  const [promptToCopy, setPromptToCopy] = useState("");
  const [copied, setCopied] = useState(false);

  const generatePrompt = (llm: LLMOption) => {
    const llmData = llms.find((l) => l.id === llm);
    if (!llmData || !brief || !storytelling || !state.objective) return "";

    return llmData.prompt
      .replace("{context}", brief.context)
      .replace(
        "{objective}",
        `${state.objective.description}\nImpact: ${state.objective.impactType}\nCTA: ${state.objective.cta}`
      )
      .replace("{storytelling}", `${storytelling.name}: ${storytelling.description}`);
  };

  const handleLLMSelect = (llm: LLMOption) => {
    setSelectedLLM(llm);
    const prompt = generatePrompt(llm);
    setPromptToCopy(prompt);
  };

  const copyToClipboard = () => {
    if (promptToCopy) {
      navigator.clipboard.writeText(promptToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNext = () => {
    if (selectedLLM && output) {
      onUpdate({
        brainstorm: {
          llm: selectedLLM,
          output,
        },
      });
      onNext();
    }
  };

  return (
    <div className="h-full flex flex-col space-y-5 overflow-y-auto">
      <div>
        <h2 className="text-3xl font-bold text-primary mb-2">
          Brainstorm avec LLM
        </h2>
        <p className="text-secondary font-medium">
          Choisissez un LLM et générez votre storyline
        </p>
      </div>

      <FloAvatar
        message="C'est le moment de brainstormer ! Choisis un LLM, copie le prompt que je te génère, colle-le dans ton outil préféré, puis reviens coller le résultat ici."
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Sélectionner un LLM</CardTitle>
          <CardDescription className="text-secondary">
            Choisissez le modèle de langage que vous souhaitez utiliser
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Select
            value={selectedLLM}
            onChange={(e) => handleLLMSelect(e.target.value as LLMOption)}
          >
            <option value="">Sélectionnez un LLM</option>
            {llms.map((llm) => (
              <option key={llm.id} value={llm.id}>
                {llm.name}
                {llm.carbonFootprint && ` (${llm.carbonFootprint})`}
              </option>
            ))}
          </Select>
        </CardContent>
      </Card>

      {selectedLLMData && promptToCopy && (
        <Card className="border-primary">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Prompt à copier
              <Button
                variant="outline"
                size="sm"
                onClick={copyToClipboard}
                className="gap-2"
              >
                <Copy className="h-4 w-4" />
                {copied ? "Copié !" : "Copier"}
              </Button>
            </CardTitle>
            <CardDescription className="text-secondary">
              Copiez ce prompt et collez-le dans {selectedLLMData.name}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              value={promptToCopy}
              readOnly
              rows={8}
              className="font-mono text-sm"
            />
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Résultat du brainstorm</CardTitle>
          <CardDescription className="text-secondary">
            Collez ici la storyline générée par le LLM
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            value={output}
            onChange={(e) => setOutput(e.target.value)}
            placeholder="Collez ici le résultat de votre brainstorm avec le LLM..."
            rows={10}
          />
        </CardContent>
      </Card>

      <div className="space-y-3">
        <Alert variant="info" className="border border-gray-200">
          <Leaf className="h-4 w-4" />
          <AlertTitle>IA Checkpoint : Empreinte carbone</AlertTitle>
          <AlertDescription className="text-secondary">
            {selectedLLMData?.carbonFootprint
              ? `Cette requête génère environ ${selectedLLMData.carbonFootprint}.`
              : "Les requêtes LLM consomment de l'énergie."}{" "}
            Utilise-les de manière responsable et évite les requêtes
            répétitives inutiles.
          </AlertDescription>
        </Alert>

        <Alert variant="warning" className="border border-gray-200">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>IA Checkpoint : Vérification humaine requise</AlertTitle>
          <AlertDescription className="text-secondary">
            Le contenu généré par l'IA peut contenir des erreurs, des biais ou
            des informations inventées. Toujours vérifier et valider le contenu
            avant de l'utiliser dans un pitch professionnel. L'IA est un
            assistant, pas une source de vérité absolue.
          </AlertDescription>
        </Alert>
      </div>

      <div className="flex justify-between pt-2 mt-auto">
        <Button variant="outline" onClick={onPrev}>
          Précédent
        </Button>
        <Button onClick={handleNext} disabled={!selectedLLM || !output}>
          Suivant
        </Button>
      </div>
    </div>
  );
}

