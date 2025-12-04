# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/sp.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: [e.g., Python 3.11, Swift 5.9, Rust 1.75 or NEEDS CLARIFICATION]  
**Primary Dependencies**: [e.g., FastAPI, UIKit, LLVM or NEEDS CLARIFICATION]  
**Storage**: [if applicable, e.g., PostgreSQL, CoreData, files or N/A]  
**Testing**: [e.g., pytest, XCTest, cargo test or NEEDS CLARIFICATION]  
**Target Platform**: [e.g., Linux server, iOS 15+, WASM or NEEDS CLARIFICATION]
**Project Type**: [single/web/mobile - determines source structure]  
**Performance Goals**: [domain-specific, e.g., 1000 req/s, 10k lines/sec, 60 fps or NEEDS CLARIFICATION]  
**Constraints**: [domain-specific, e.g., <200ms p95, <100MB memory, offline-capable or NEEDS CLARIFICATION]  
**Scale/Scope**: [domain-specific, e.g., 10k users, 1M LOC, 50 screens or NEEDS CLARIFICATION]

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **I. Content Quality & Pedagogy**: All chapters MUST adhere to the defined structure (11 required sections including frontmatter, overview, objectives, conceptual background, practical lab, implementation, simulated walkthrough, exercises, key takeaways, further reading, and reflection questions). Content MUST be technically accurate, progressively built, and promote active learning through diverse modalities.
- **II. Technical Accuracy & Executability**: All code examples and lab instructions MUST be runnable and error-free, tested on both Local (RTX GPU) and Cloud (Ether.ai) tracks. ROS2, Gazebo, Isaac Sim, and Unity ML-Agents versions MUST be specified and compatible. Hardware requirements and safety warnings MUST be clearly stated.
- **III. Maintainability & Modularity (Code Quality)**: Code MUST be minimal, complete, well-commented (explaining WHY), and include appropriate error handling. File paths MUST be exact, and all dependencies and installation commands MUST be listed. Avoid over-engineering; keep solutions simple and focused on explicit requirements.
- **IV. User Experience & Accessibility**: The book MUST be written in a friendly, conversational, and encouraging mentor-like tone, explaining jargon on first use. Sentences MUST be short (avg. <25 words). Visual breaks, active voice, and concrete examples MUST be used. All images MUST have alt text, code blocks MUST have language labels, and UI components MUST meet WCAG standards for color contrast and keyboard navigation.
- **V. RAG & Personalization Integration**: Content MUST be chunked semantically and tagged with metadata for the RAG system. Embeddings MUST be generated for conceptual explanations, code, exercises, and reflection questions. The RAG chatbot MUST provide context-aware Q&A, code search, selected text queries, prerequisite checks, and exercise hints. Personalization MUST adapt content based on user profiles (e.g., skill, hardware, goals).
- **VI. Localization & Translation**: Urdu versions of all chapters MUST be pre-generated during the build process, preserving code blocks, transliterating technical terms, and adapting examples culturally. Translations MUST be stored with language metadata, and a client-side toggle MUST allow switching between English and Urdu.

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
# [REMOVE IF UNUSED] Option 1: Single project (DEFAULT)
src/
├── models/
├── services/
├── cli/
└── lib/

tests/
├── contract/
├── integration/
└── unit/

# [REMOVE IF UNUSED] Option 2: Web application (when "frontend" + "backend" detected)
backend/
├── src/
│   ├── models/
│   ├── services/
│   └── api/
└── tests/

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   └── services/
└── tests/

# [REMOVE IF UNUSED] Option 3: Mobile + API (when "iOS/Android" detected)
api/
└── [same as backend above]

ios/ or android/
└── [platform-specific structure: feature modules, UI flows, platform tests]
```

**Structure Decision**: [Document the selected structure and reference the real
directories captured above]

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
