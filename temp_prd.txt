PRD – Flo (PoC)
Guided Workflow App for AI-augmented Design Delivery Version : PoC v1

1. Vision
Flo est une application web simple, ludique et pédagogique qui guide les consultants en Design Digital dans l’utilisation de l’IA à travers un workflow clair et structuré.
Le PoC vise à démontrer : - la valeur d’une IA Academy interne, - l’adoption rapide par les consultants, - l’impact concret sur la productivité (temps de production d’un pitch deck), - la capacité à structurer des workflows IA sûrs, responsables et pédagogiques.

2. Objectifs & KPIs
Objectifs
	•	Accélérer l’apprentissage de l’IA par les consultants.
	•	Faciliter la génération de livrables via un workflow guidé.
	•	Réduire le temps de production d’un pitch deck.
	•	Structurer une première brique de formation IA interne.
KPIs
	•	Taux d’adoption.
	•	Temps moyen de complétion du workflow.
	•	Score moyen utilisateur (étoiles).
	•	% d’utilisateurs obtenant le badge « Pitch Master ».
	•	Feedback qualitatif.

3. Audience
Consultants en Design Digital : - Product Designers - UX Designers - UI Designers - UX Researchers Tous niveaux de séniorité, mais workflow spécialement adapté aux débutants IA.

4. Scope Fonctionnel du PoC
Inclus
	•	Workflow unique : « Construire un pitch deck impactant ».
	•	Génération de briefs automatiques (secteur × domaine).
	•	Choix d’une technique de storytelling.
	•	Choix du LLM pour brainstormer.
	•	Génération d’un prompt final pour Gamma / SlidesAI.
	•	Étapes successives type timeline verticale (wizard).
	•	Avertissements IA (biais / risques / green impact).
	•	Contrôle qualité final (checklist).
	•	Système de scoring + badge Pitch Master.
	•	Avatar Flo guidant le workflow.
	•	Stockage minimal : JSON local ou Google Sheets.
	•	Redirections simples vers outils externes.
Exclus
	•	Aucune intégration API Gamma, Google Slides ou LLMs.
	•	Pas d’historisation des workflows.
	•	Pas de login.
	•	Pas de génération automatique du pitch deck.

5. User Stories
Story principale
En tant que consultant en Design, je veux suivre un workflow guidé pour créer un pitch deck impactant, afin d’apprendre à utiliser l’IA efficacement tout en produisant un livrable de qualité.
Stories détaillées
	•	Choisir un brief adapté à mon secteur et mon domaine.
	•	Comprendre le contexte et l’objectif du pitch.
	•	Sélectionner une technique de storytelling.
	•	Brainstormer avec le LLM de mon choix.
	•	Générer un prompt à coller dans Gamma ou SlidesAI.
	•	Être alerté des biais, risques, impacts environnementaux.
	•	Vérifier la qualité du travail généré.
	•	Obtenir une évaluation finale (étoiles + badge).
	•	Recommencer librement le workflow.

6. Détail du Workflow
Step 0 — Introduction
	•	Présentation de Flo (avatar abstrait minimaliste).
	•	Objectif du workflow.
	•	Bouton « Commencer ».
Step 1 — Sélection du brief
	•	Sélection secteur (banque, assurance, retail, luxe, santé, énergie…).
	•	Sélection domaine (B2B / B2C / B2E).
	•	Briefs prédéfinis ajustables.
	•	IA Checkpoint : hallucinations, sources.
Step 2 — Définir l’objectif du pitch
	•	Impact attendu (business / UX / ops).
	•	Call-to-action final.
	•	Exemples guidés.
	•	Alerte IA : surpromesses.
Step 3 — Technique de storytelling
	•	Hero’s Journey.
	•	Problème → Tension → Résolution.
	•	Before/After/Bridge.
	•	JTBD narratif.
	•	Recommandation automatique.
	•	Alerte IA : biais narratifs.
Step 4 — Brainstorm LLM
	•	Choix du modèle : GPT, Gemini, Claude, Llama, Perplexity.
	•	Message à copier pour générer une storyline.
	•	L’utilisateur colle le résultat dans l’app.
	•	Alerte IA : empreinte carbone, biais, vérification humaine.
Step 5 — Prompt Gamma / SlidesAI
	•	Prompt structuré auto-généré.
	•	Contexte, objectif, structure, tonalité, contraintes.
	•	Adaptation selon l’outil choisi.
Step 6 — Génération du deck
	•	Redirection vers Gamma / SlidesAI / Google Slides.
	•	Instructions pour importer / adapter le style.
Step 7 — Contrôle qualité
Checklist : - cohérence des chiffres - alignement avec le brief - absence d’éléments inventés - clarté narrative - CTA clair - neutralité des exemples - correction des approximations
Step 8 — Score final & Badge
	•	Système étoiles (1 à 5).
	•	Score basé sur critères : structure, clarté, prompt, validation.
	•	Badge Pitch Master si score ≥ 4.

7. Design System (shadcn + charte)
Couleurs principales
	•	Rouge Poppy : #f8485e
	•	Gris foncé : #3c3c3a
	•	Blanc : #ffffff
Couleurs secondaires
	•	Poppy Light : #fca2ae
	•	Poppy Lighter : #fddade
	•	Aqua : #d7ebe7
	•	Beige : #efeadc
	•	Light Grey : #efeeee
Composants shadcn utilisés
	•	Button
	•	Card
	•	Tabs
	•	Alert
	•	Stepper (timeline verticale)
	•	Textarea
	•	Badge
	•	Separator

8. Architecture & Stockage
Front
	•	Next.js ou Vite
	•	shadcn/ui
	•	JSON local pour workflow et prompts
Stockage
	•	JSON local ou Google Sheets (briefs, frameworks, prompts, scoring rules)

9. Roadmap PoC
Phase 1 – Semaine 1
	•	Structure workflow
	•	UI basse fidélité
	•	Intégration shadcn
	•	Avatar Flo
Phase 2 – Semaine 2
	•	Implémentation des étapes
	•	Prompts auto-générés
	•	Avertissements IA
	•	Score + badges
Phase 3 – Semaine 3
	•	Tests internes
	•	Ajustements
	•	Démo direction

10. Critères d’acceptation
	•	Le workflow est complété sans aide externe.
	•	Le pitch deck est générable dans Gamma/SlidesAI via les prompts fournis.
	•	Chaque étape contient un IA Checkpoint.
	•	Le système d’étoiles fonctionne.
	•	Le badge Pitch Master se débloque.
	•	L’app est intégrable en iframe Google Sites.
	•	Aucun login requis.
