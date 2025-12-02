"use client";

import { useState, useEffect } from "react";
import { WorkflowState, Tool } from "@/types/workflow";
import { FloAvatar } from "@/components/FloAvatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { TOOLS } from "@/lib/constants";
import { generatePrompt } from "@/lib/utils/prompt-generator";
import { Copy } from "lucide-react";

interface StepPromptProps {
  state: WorkflowState;
  onUpdate: (updates: Partial<WorkflowState>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function StepPrompt({
  state,
  onUpdate,
  onNext,
  onPrev,
}: StepPromptProps) {
  const [selectedTool, setSelectedTool] = useState<Tool | "">(
    state.prompt?.tool || ""
  );
  const [generatedPrompt, setGeneratedPrompt] = useState("");

  useEffect(() => {
    if (selectedTool && state.brief && state.objective && state.storytelling && state.brainstorm) {
      const prompt = generatePrompt(state, selectedTool as Tool);
      setGeneratedPrompt(prompt);
    }
  }, [selectedTool, state]);

  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    if (generatedPrompt) {
      navigator.clipboard.writeText(generatedPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNext = () => {
    if (selectedTool && generatedPrompt) {
      onUpdate({
        prompt: {
          tool: selectedTool as Tool,
          generatedPrompt,
        },
      });
      onNext();
    }
  };

  return (
    <div className="h-full flex flex-col space-y-5 overflow-y-auto">
      <div>
        <h2 className="text-3xl font-bold text-primary mb-2">
          Prompt final
        </h2>
        <p className="text-secondary font-medium">
          Génération du prompt pour votre outil de création de slides
        </p>
      </div>

      <FloAvatar
        message="Parfait ! Maintenant je vais générer un prompt structuré que tu pourras utiliser directement dans Gamma, SlidesAI ou Google Slides. Choisis ton outil et le prompt sera adapté automatiquement."
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Sélectionner l'outil</CardTitle>
          <CardDescription className="text-secondary">
            Quel outil allez-vous utiliser pour créer votre pitch deck ?
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Select
            value={selectedTool}
            onChange={(e) => setSelectedTool(e.target.value as Tool)}
          >
            <option value="">Sélectionnez un outil</option>
            {TOOLS.map((tool) => (
              <option key={tool} value={tool}>
                {tool}
              </option>
            ))}
          </Select>
        </CardContent>
      </Card>

      {generatedPrompt && (
        <Card className="border-primary">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Prompt généré pour {selectedTool}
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
              Copiez ce prompt et utilisez-le dans {selectedTool}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              value={generatedPrompt}
              readOnly
              rows={15}
              className="font-mono text-sm"
            />
          </CardContent>
        </Card>
      )}

      <div className="flex justify-between pt-2 mt-auto">
        <Button variant="outline" onClick={onPrev}>
          Précédent
        </Button>
        <Button onClick={handleNext} disabled={!selectedTool || !generatedPrompt}>
          Suivant
        </Button>
      </div>
    </div>
  );
}

