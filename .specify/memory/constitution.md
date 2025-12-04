<!--
Sync Impact Report (2025-12-04)
Version change: 0.0.0 → 1.0.0 (MAJOR: Initial creation)
Modified principles: All principles are new.
Added sections: All sections are new from template.
Removed sections: None.
Templates requiring updates:
- .specify/templates/plan-template.md: ✅ updated
- .specify/templates/spec-template.md: ✅ updated
- .specify/templates/tasks-template.md: ✅ updated
- .specify/templates/commands/sp.constitution.md: ✅ updated
Follow-up TODOs: TODO(RATIFICATION_DATE): Original adoption date unknown.
-->
# Physical AI & Humanoid Robotics Textbook Constitution

## Core Principles

### I. Content Quality & Pedagogy
All chapters MUST adhere to the defined structure (11 required sections including frontmatter, overview, objectives, conceptual background, practical lab, implementation, simulated walkthrough, exercises, key takeaways, further reading, and reflection questions). Content MUST be technically accurate, progressively built, and promote active learning through diverse modalities.

### II. Technical Accuracy & Executability
All code examples and lab instructions MUST be runnable and error-free, tested on both Local (RTX GPU) and Cloud (Ether.ai) tracks. ROS2, Gazebo, Isaac Sim, and Unity ML-Agents versions MUST be specified and compatible. Hardware requirements and safety warnings MUST be clearly stated.

### III. Maintainability & Modularity (Code Quality)
Code MUST be minimal, complete, well-commented (explaining WHY), and include appropriate error handling. File paths MUST be exact, and all dependencies and installation commands MUST be listed. Avoid over-engineering; keep solutions simple and focused on explicit requirements.

### IV. User Experience & Accessibility
The book MUST be written in a friendly, conversational, and encouraging mentor-like tone, explaining jargon on first use. Sentences MUST be short (avg. <25 words). Visual breaks, active voice, and concrete examples MUST be used. All images MUST have alt text, code blocks MUST have language labels, and UI components MUST meet WCAG standards for color contrast and keyboard navigation.

### V. RAG & Personalization Integration
Content MUST be chunked semantically and tagged with metadata for the RAG system. Embeddings MUST be generated for conceptual explanations, code, exercises, and reflection questions. The RAG chatbot MUST provide context-aware Q&A, code search, selected text queries, prerequisite checks, and exercise hints. Personalization MUST adapt content based on user profiles (e.g., skill, hardware, goals).

### VI. Localization & Translation
Urdu versions of all chapters MUST be pre-generated during the build process, preserving code blocks, transliterating technical terms, and adapting examples culturally. Translations MUST be stored with language metadata, and a client-side toggle MUST allow switching between English and Urdu.

## Technical Stack Requirements

All development MUST adhere to the following technical stack:
- **Platform**: Docusaurus + Spec-Kit Plus
- **Content Format**: Markdown with frontmatter
- **Code Components**: ROS2, Gazebo, Isaac Sim, Unity ML-Agents
- **RAG System**: FastAPI + Qdrant + Neon Postgres + OpenAI/Claude
- **Auth**: Better-Auth for personalization
- **Deployment**: GitHub Pages / Vercel

## Development Workflow

The development workflow MUST follow the phases outlined in the project prompt:
1. **Phase 1: Generate Skeleton**: Create directory structure, chapter markdown files with frontmatter, sidebars.js, spec-kit-config.json, and metadata.json.
2. **Phase 2: Content Generation**: Generate full content for each chapter, following the template (lab, code snippets, exercises).
3. **Phase 3: Lab Files**: Create runnable lab files for each chapter (ROS2 package.xml, Python source, launch files, README).
4. **Phase 4: RAG Pipeline**: Build FastAPI server with RAG endpoints, embedding generation script, Qdrant schema, and user profile database schema.
5. **Phase 5: Personalization**: Implement Better-Auth integration, profile capture UI, content adaptation, and caching.
6. **Phase 6: Translation**: Translate all chapters to Urdu, store in `docs/ur/`, and add a language toggle component.

## Governance
This Constitution supersedes all other project practices. Amendments require documentation, approval, and a migration plan. All Pull Requests and reviews MUST verify compliance with these principles. Use existing project documentation and guidance files for runtime development guidance.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE) | **Last Amended**: 2025-12-04
