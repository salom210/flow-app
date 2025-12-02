import { WorkflowState, Brief, StorytellingTechniqueData } from "@/types/workflow";
import briefsData from "@/lib/data/briefs.json";
import storytellingData from "@/lib/data/storytelling.json";

export function generatePrompt(
  state: WorkflowState,
  tool: "Gamma" | "SlidesAI" | "Google Slides"
): string {
  if (!state.brief || !state.objective || !state.storytelling || !state.brainstorm) {
    return "";
  }

  const brief = (briefsData as Brief[]).find(
    (b) => b.id === state.brief!.briefId
  );
  const storytelling = (storytellingData as StorytellingTechniqueData[]).find(
    (s) => s.id === state.storytelling!.technique
  );

  if (!brief || !storytelling) {
    return "";
  }

  const sections = storytelling.structure || [];

  let prompt = "";

  if (tool === "Gamma") {
    prompt = `Crée un pitch deck sur Gamma avec les spécifications suivantes :

**Contexte :**
${brief.context}

**Objectif :**
${state.objective.description}
Impact attendu : ${state.objective.impactType}
Call-to-action : ${state.objective.cta}

**Structure narrative (${storytelling.name}) :**
${sections.map((s, i) => `${i + 1}. ${s}`).join("\n")}

**Storyline générée :**
${state.brainstorm.output}

**Instructions spécifiques :**
- Utilise un design moderne et professionnel
- Inclus des visuels pertinents pour chaque section
- Assure une progression narrative claire
- Maintiens une cohérence visuelle tout au long du deck
- Le CTA doit être visible et actionnable

**Ton :** Professionnel, engageant, adapté au secteur ${brief.sector} et au domaine ${brief.domain}

**Contraintes :**
- Maximum 15 slides
- Chaque slide doit avoir un message clair
- Éviter la surcharge d'information
- Privilégier la clarté et l'impact visuel`;
  } else if (tool === "SlidesAI") {
    prompt = `Génère un pitch deck avec SlidesAI selon ces spécifications :

**Titre du pitch :** ${brief.title}

**Contexte et brief :**
${brief.context}

**Objectifs :**
${state.objective.description}
Type d'impact : ${state.objective.impactType}
Appel à l'action : ${state.objective.cta}

**Approche narrative :** ${storytelling.name}
${storytelling.description}

**Structure détaillée :**
${sections.map((s, i) => `Slide ${i + 1}: ${s}`).join("\n")}

**Contenu développé :**
${state.brainstorm.output}

**Style et format :**
- Design épuré et professionnel
- Palette de couleurs adaptée au secteur ${brief.sector}
- Typographie claire et lisible
- Utilisation d'icônes et visuels pertinents
- Transitions fluides entre les sections

**Ton :** ${brief.domain === "B2B" ? "Professionnel et factuel" : "Engageant et accessible"}

**Nombre de slides :** 12-15 maximum`;
  } else {
    // Google Slides
    prompt = `Crée un pitch deck dans Google Slides avec cette structure :

**Thème :** ${brief.title}

**Contexte :**
${brief.context}

**Objectif principal :**
${state.objective.description}
Impact cible : ${state.objective.impactType}
Call-to-action : ${state.objective.cta}

**Technique de storytelling :** ${storytelling.name}
${storytelling.description}

**Plan du deck :**
${sections.map((s, i) => `${i + 1}. ${s}`).join("\n")}

**Contenu pour chaque section :**
${state.brainstorm.output}

**Recommandations de design :**
- Template professionnel adapté au secteur ${brief.sector}
- Cohérence visuelle (couleurs, polices, espacements)
- Équilibre texte/visuels (règle 30-70)
- Hiérarchie visuelle claire
- Slides de transition entre sections majeures

**Ton et style :**
- ${brief.domain === "B2B" ? "Formel et data-driven" : "Conversationnel et humain"}
- Adapté au public ${brief.domain}
- Éviter le jargon excessif

**Nombre de slides recommandé :** 10-14`;
  }

  return prompt;
}

