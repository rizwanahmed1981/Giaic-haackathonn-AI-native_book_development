# Master Book Generation Prompt for Claude CLI + Spec-Kit Plus

## Project Context
Generate a complete digital textbook on **"Physical AI & Humanoid Robotics"** for final year undergraduate students. This book will be built using Docusaurus with Spec-Kit Plus and deployed as an interactive learning platform with RAG chatbot integration.

---

## Book Requirements & Architecture

### Target Audience
- Final year undergraduate students (mixed programming experience)
- Basic knowledge: Python, calculus, basic physics
- Hardware constraints: provide both Local (RTX GPU) and Cloud (Ether) tracks
- Goal: Build autonomous humanoid robot as capstone project

### Technical Stack
- **Platform**: Docusaurus + Spec-Kit Plus
- **Content Format**: Markdown with frontmatter
- **Code Components**: ROS2, Gazebo, Isaac Sim, Unity ML-Agents
- **RAG System**: FastAPI + Qdrant + Neon Postgres + OpenAI/Claude
- **Auth**: Better-Auth for personalization
- **Deployment**: GitHub Pages / Vercel

---

## Book Structure Requirements

### Overall Organization
- **Total Chapters**: Minimum 22 chapters
- **Parts**: 8 thematic parts (Foundations → Capstone)
- **Each Chapter Must Include**:
  1. Frontmatter (title, description, tags, difficulty, part)
  2. Overview (1 paragraph motivation)
  3. Learning Objectives (3-5 bullets)
  4. Conceptual Background (theory with diagrams)
  5. Practical Lab (step-by-step, Local + Cloud options)
  6. Implementation (2-3 code snippets with explanations)
  7. Simulated Walkthrough (Gazebo/Isaac/Unity)
  8. Exercises & Mini Projects (3 exercises, scaling difficulty)
  9. Key Takeaways (bullet summary)
  10. Further Reading & Resources (links, papers, repos)
  11. Reflection Questions (2-3 thought-provoking questions)

---

## Table of Contents (22 Chapters)

### Preface & Introduction
**Chapter 1**: Preface and How to Use This Book
- Navigation guide, track selection (Local vs Cloud), personalization features

### Part I — Foundations of Physical AI
**Chapter 2**: Foundations of Physical AI
- Embodied intelligence, why physical context matters, history

**Chapter 3**: Sensors and Perception Basics
- Cameras, LiDAR, IMUs, depth sensors, sensor fusion fundamentals

**Chapter 4**: Robot Kinematics and Dynamics
- Rigid body mechanics, forward/inverse kinematics, stability principles

**Chapter 5**: Control Theory Essentials
- PID control, state estimation, model predictive control basics

### Part II — ROS 2 Nervous System
**Chapter 6**: ROS 2 Architecture and Concepts
- Nodes, topics, services, actions, launch systems, packages

**Chapter 7**: Building ROS 2 Packages with Python
- rclpy fundamentals, custom nodes, launch files, parameters

**Chapter 8**: URDF and Robot Description Formats
- URDF syntax, xacro macros, SDF, visualization debugging

### Part III — Simulation & Digital Twin
**Chapter 9**: Gazebo: Physics and Sensors
- World building, physics engines, sensor plugins, collision handling

**Chapter 10**: Unity & High Fidelity Visualization
- Unity ML-Agents, human-robot interaction scenes, visual realism

**Chapter 11**: NVIDIA Isaac Sim & Synthetic Data
- USD workflows, photorealistic rendering, synthetic dataset generation

### Part IV — Perception & Navigation
**Chapter 12**: Visual SLAM and Sensor Fusion
- VSLAM pipelines, RealSense integration, mapping algorithms

**Chapter 13**: Path Planning and Nav2
- Global/local planning, costmaps, bipedal navigation constraints

### Part V — Intelligence & VLA
**Chapter 14**: Reinforcement Learning for Motion
- Sim-based training, reward shaping, policy networks, PPO/SAC

**Chapter 15**: Vision Language Action (VLA) Systems
- Multimodal models, LLM-based planning, vision-to-action pipelines

**Chapter 16**: Speech, Whisper, and Multimodal Interfaces
- Speech recognition, Whisper integration, natural language to robot commands

### Part VI — Humanoids & Manipulation
**Chapter 17**: Humanoid Kinematics and Bipedal Locomotion
- Balance control, gait cycles, zero moment point (ZMP), stability

**Chapter 18**: Manipulation and Dexterous Hands
- Grasp planning, hand kinematics, force control, tactile feedback

### Part VII — Deployment & Edge Computing
**Chapter 19**: Edge Inference with Jetson Orin
- Model optimization (TensorRT), resource constraints, cross-compilation

**Chapter 20**: Sim-to-Real Transfer and Safety
- Domain randomization, system identification, safety protocols, latency handling

### Part VIII — Capstone & Future
**Chapter 21**: Capstone Project: Autonomous Humanoid
- Full project specification, milestones, grading rubric, demo requirements

**Chapter 22**: Future Directions and Research Frontiers
- Ethics, workforce impact, emerging hardware, research opportunities

---

## Chapter Template (Apply to ALL Chapters)

```markdown
---
title: "<Chapter Title>"
description: "<One-line chapter summary>"
tags: [<relevant-tags>]
difficulty: "<Beginner|Intermediate|Advanced>"
part: "<Part Name>"
estimated_time: "<X hours>"
prerequisites: ["<Chapter Y>", "<Topic Z>"]
---

# <Chapter Title>

## 1. Overview
**Why This Matters**: [1 compelling paragraph explaining real-world relevance]

## 2. Learning Objectives
By the end of this chapter, you will:
- [Objective 1]
- [Objective 2]
- [Objective 3]

## 3. Conceptual Background
### 3.1 [Subtopic A]
[Clear explanation with diagrams]

### 3.2 [Subtopic B]
[Theory with examples]

**Key Concept**: [Highlight box for critical ideas]

## 4. Practical Lab
### Lab Prerequisites
- Software: [list]
- Hardware: [Local vs Cloud options]
- Estimated Time: [X minutes]

### Lab Steps
**Track Selection**: 
- 🖥️ **Local Track** (RTX 3060+): [commands]
- ☁️ **Cloud Track** (Ether.ai): [alternative commands]

**Step 1**: [Task description]
```bash
# Command with explanation
[commands]
```

**Expected Output**: [describe what success looks like]

**Troubleshooting**:
- Issue: [problem] → Solution: [fix]

## 5. Implementation (Code)
### 5.1 [Component Name]
```python
# Code Snippet 1 with inline comments
[well-commented code]
```

**Code Explanation**: [paragraph explaining the code]

### 5.2 [Another Component]
```python
# Code Snippet 2
[code]
```

## 6. Simulated Walkthrough
### Running in Gazebo
[step-by-step visualization instructions]

### Isaac Sim Alternative
[alternative simulation approach for cloud users]

## 7. Exercises & Mini Projects
### Exercise 1 (Easy): [Title]
**Task**: [description]
**Hints**: [2-3 hints]

### Exercise 2 (Medium): [Title]
**Task**: [description]
**Starter Code**: [optional code skeleton]

### Exercise 3 (Hard): [Title]
**Task**: [open-ended challenge]
**Bonus**: [extension idea]

## 8. Key Takeaways
- ✅ [Takeaway 1]
- ✅ [Takeaway 2]
- ✅ [Takeaway 3]

## 9. Further Reading & Resources
### Papers
- [[Author, Year] Paper Title](link)

### Documentation
- [ROS2 Docs: Topic](link)

### Open Source Projects
- [GitHub: project-name](link)

### Video Tutorials
- [YouTube: Tutorial Name](link)

## 10. Reflection Questions
1. [Thought-provoking question connecting to real applications]
2. [Question encouraging deeper exploration]
3. [Question about ethical/practical implications]

**Interactive Prompt**: [Ask reader to share their thoughts or design choice]

---

**Navigation**:  
← Previous: [Chapter X] | Next: [Chapter Y] →
```

---

## Writing Style Guidelines

### Tone & Voice
- **Friendly Mentor**: Write like you're explaining to a curious friend
- **Conversational**: Use contractions, ask rhetorical questions
- **Encouraging**: Celebrate small wins, normalize struggle
- **Technical but Accessible**: Explain jargon on first use
- **Opinion-Aware**: Share your perspective when helpful (e.g., "I recommend starting with Gazebo because...")

### Structural Rules
- **Short Sentences**: Maximum 25 words per sentence on average
- **Progressive Disclosure**: Simple → Complex within each section
- **Visual Breaks**: Use headings, code blocks, callouts every 3-4 paragraphs
- **Active Voice**: Prefer "You will build..." over "The system will be built..."
- **Concrete Examples**: Every theory section needs at least one real example

### Code Quality
- **Minimal but Complete**: Code should run as-is
- **Comments**: Explain WHY, not just WHAT
- **Error Handling**: Always include try/except where appropriate
- **File Paths**: Provide exact locations (e.g., `~/ros2_ws/src/my_package/`)
- **Dependencies**: List all imports and installation commands

### Pedagogical Patterns
1. **Hook**: Start each chapter with a compelling question or scenario
2. **Scaffold**: Build from known concepts to new ideas
3. **Apply**: Immediate practice after theory
4. **Reflect**: Force active learning through questions
5. **Connect**: Link to previous chapters and real-world applications

---

## RAG Chatbot Integration Specifications

### Content Chunking Strategy
- Split each chapter into semantic chunks (~500-1000 tokens)
- Preserve code blocks intact (don't split mid-code)
- Tag chunks with: chapter_id, section_id, difficulty, topics
- Store in Qdrant with metadata in Neon Postgres

### Embedding Generation
- Use `text-embedding-3-small` (OpenAI) or Claude embeddings
- Generate embeddings for:
  - Conceptual explanations
  - Code snippets with descriptions
  - Exercise descriptions
  - Reflection questions

### RAG Features to Enable
1. **Context-Aware Q&A**: "Explain sensor fusion from Chapter 3"
2. **Code Search**: "Show me ROS2 publisher examples"
3. **Selected Text Query**: Highlight text → Ask specific question
4. **Prerequisite Checker**: "Am I ready for Chapter 15?"
5. **Exercise Hints**: Request hints without full solutions

### API Endpoints Required
```
POST /api/ask
  - Body: {query, user_profile, selected_chunk_ids}
  - Returns: {answer, source_citations, related_chapters}

GET /api/search
  - Params: {query, filters}
  - Returns: {chunks, relevance_scores}

POST /api/personalize
  - Body: {chapter_id, user_profile}
  - Returns: {personalized_content, recommended_path}
```

---

## Personalization System

### User Profile Schema
```json
{
  "user_id": "uuid",
  "programming_experience": "beginner|intermediate|advanced",
  "hardware_access": "none|laptop|rtx_gpu",
  "time_commitment": "hours_per_week",
  "learning_goals": ["simulation", "real_hardware", "research"],
  "completed_chapters": [1, 2, 3],
  "preferred_track": "local|cloud"
}
```

### Personalization Triggers
1. **Chapter Entry**: Adjust prerequisites based on skill level
2. **Lab Selection**: Auto-select Local vs Cloud track
3. **Exercise Difficulty**: Scale based on performance
4. **Content Density**: Compress or expand explanations
5. **Code Verbosity**: More/fewer comments based on experience

### Implementation Pattern
```python
# When "Personalize" button clicked:
1. Fetch user_profile from Neon
2. Send to Claude Code:
   "Given this chapter and user profile, generate:
    - Adjusted prerequisites
    - Recommended lab track
    - Custom exercise set
    - Pacing suggestions"
3. Cache personalized version in DB
4. Render in-page with toggle to view original
```

---

## Urdu Translation Strategy

### Translation Workflow
1. **Pre-generate** Urdu versions of all chapters during build
2. Use Claude/GPT with prompt:
   ```
   Translate this technical robotics chapter to Urdu.
   Preserve:
   - Code blocks (untranslated)
   - Technical terms (transliterate: ROS2 → آر او ایس 2)
   - Math equations
   - URLs and citations
   Adapt:
   - Examples to local context where culturally relevant
   - Idiomatic expressions
   ```
3. Store translations in Neon with `{chapter_id, lang: 'ur', content}`
4. Client-side toggle switches between `en` and `ur` versions

### UI Components
- Language selector in navbar
- Chapter-level toggle (preserves position on switch)
- Code blocks always in English (with Urdu comments where helpful)
- Footnotes explaining technical terms

---

## File Structure (Docusaurus + Spec-Kit Plus)

```
/physical-ai-book
├── docs/
│   ├── part-01-foundations/
│   │   ├── 01-preface.md
│   │   ├── 02-foundations-physical-ai.md
│   │   ├── 03-sensors-perception.md
│   │   └── ...
│   ├── part-02-ros2/
│   ├── part-03-simulation/
│   └── ...
├── labs/
│   ├── chapter-06-ros2-hello/
│   │   ├── README.md
│   │   ├── package.xml
│   │   ├── setup.py
│   │   └── src/
│   └── ...
├── assets/
│   ├── images/
│   ├── diagrams/
│   └── videos/
├── api/
│   ├── rag_server.py (FastAPI)
│   ├── embeddings.py
│   └── personalization.py
├── scripts/
│   ├── build_index.py (generate embeddings)
│   ├── translate.py (batch Urdu translation)
│   └── deploy.sh
├── spec-kit-config.json
├── docusaurus.config.js
├── sidebars.js
├── package.json
└── README.md
```

---

## Generation Instructions for Claude CLI

### Phase 1: Generate Skeleton
```bash
# Ask Claude CLI to:
1. Create directory structure
2. Generate all 22 chapter markdown files with frontmatter
3. Populate sidebars.js
4. Create spec-kit-config.json
```

### Phase 2: Content Generation (Chapter by Chapter)
```bash
# For each chapter:
claude code "Generate full content for Chapter X following the template.
Include:
- 1 main lab with Local + Cloud tracks
- 3 code snippets with explanations
- 3 exercises
- All required sections"
```

### Phase 3: Lab Files
```bash
# Generate runnable lab code:
claude code "Create lab files for Chapter X in /labs/chapter-X/.
Include:
- package.xml (ROS2)
- Python source files
- Launch files
- README with setup instructions"
```

### Phase 4: RAG Pipeline
```bash
# Build RAG infrastructure:
claude code "Create:
1. FastAPI server with /ask and /search endpoints
2. Embedding generation script
3. Qdrant schema setup
4. User profile database schema (Neon)"
```

### Phase 5: Personalization
```bash
# Implement personalization:
claude code "Build personalization system:
1. Better-Auth integration
2. Profile capture UI
3. Content adaptation prompts
4. Caching strategy"
```

### Phase 6: Translation
```bash
# Generate Urdu content:
claude code "Translate all chapters to Urdu.
Store in docs/ur/ directory.
Add language toggle component."
```

---

## Quality Checklist

### Content Quality
- [ ] Every chapter has all 11 required sections
- [ ] All code examples run without errors
- [ ] Labs tested on both Local and Cloud tracks
- [ ] Exercises have clear success criteria
- [ ] Reflection questions are thought-provoking

### Technical Accuracy
- [ ] ROS2 commands match Humble/Ion versions
- [ ] Gazebo/Isaac Sim versions specified
- [ ] Hardware requirements clearly stated
- [ ] Safety warnings included where needed

### Pedagogy
- [ ] Concepts build progressively
- [ ] Prerequisites listed and linked
- [ ] Multiple learning modalities (text, code, visual)
- [ ] Active learning through exercises

### Accessibility
- [ ] Alt text for all images
- [ ] Code blocks have language labels
- [ ] Color contrast meets WCAG standards
- [ ] Keyboard navigation works

### RAG System
- [ ] Embeddings generated for all content
- [ ] Citations trace back to correct chapters
- [ ] Selected text queries work
- [ ] Personalization applies correctly

### Deployment
- [ ] Docusaurus builds without warnings
- [ ] GitHub Pages deployment succeeds
- [ ] Demo video uploaded (<90s)
- [ ] README includes setup instructions

---

## Example: Chapter 2 Opening (Reference Style)

```markdown
---
title: "Foundations of Physical AI"
description: "Why robots need to understand physics, not just algorithms"
tags: [physical-ai, embodied-intelligence, foundations]
difficulty: Beginner
part: "Part I — Foundations"
estimated_time: "2 hours"
prerequisites: ["Chapter 1"]
---

# Foundations of Physical AI

## 1. Overview
**Why This Matters**: Imagine asking ChatGPT to make you coffee. It can describe the process perfectly—grind beans, heat water, pour—but it can't *do* any of it. That's the gap Physical AI fills. In this chapter, we explore why intelligence needs a body, and why the laws of physics are just as important as neural network architectures.

By the end, you'll understand the core difference between software AI (GPT, DALL-E) and Physical AI (humanoid robots, autonomous drones), and why that difference changes everything about how we design, train, and deploy intelligent systems.

## 2. Learning Objectives
By the end of this chapter, you will:
- Define Physical AI and explain why embodiment matters
- Contrast disembodied AI (LLMs) with embodied AI (robots)
- Identify the core challenges of Physical AI (sensing, actuation, control)
- Trace the historical evolution from industrial arms to humanoid robots
- Run your first "hello world" physics simulation in Gazebo

## 3. Conceptual Background
### 3.1 What is Physical AI?
Physical AI refers to artificial intelligence systems that interact with the physical world through sensors and actuators. Unlike pure software AI that operates in digital spaces, Physical AI must:

1. **Perceive** the real world (via cameras, LiDAR, touch sensors)
2. **Reason** about physical constraints (gravity, friction, momentum)
3. **Act** through motors, servos, and manipulators
4. **Learn** from physical feedback (success/failure, reward signals)

**Key Insight**: The physical world is *continuous, noisy, and unforgiving*. A robot can't "undo" dropping a glass. This constraint fundamentally changes how we approach AI design.

[... continue with full chapter content ...]
```

---

## Success Metrics

### Quantitative
- 22+ chapters published
- 100% chapters have all required sections
- 100% labs executable in simulation
- <3s RAG query response time
- 90%+ user satisfaction (post-book survey)

### Qualitative
- Students can build capstone project using only this book
- Industry professionals reference specific chapters
- Community contributions to exercises/translations
- Research citations in academic papers

---

## Final Instructions for Claude CLI

**Primary Command**:
```bash
claude code "You are an expert robotics educator. Generate a complete Physical AI & Humanoid Robotics textbook following the specifications in this prompt. Start by:

1. Creating the full directory structure
2. Generating all 22 chapter markdown files with complete frontmatter
3. Writing Chapter 1 in full (all sections, lab, exercises)
4. Creating sidebars.js and spec-kit-config.json
5. Producing a metadata.json file listing all chapters with estimated completion time

Use the chapter template exactly. Include both Local (RTX) and Cloud (Ether) lab tracks. Write in a friendly, mentor-like tone. End each chapter with reflection questions.

After Chapter 1, await confirmation before proceeding to Chapter 2."
```

**Iteration Pattern**:
For each subsequent chapter:
```bash
claude code "Generate Chapter X: [Title] following the established template and style. Ensure smooth transitions from Chapter X-1. Include prerequisite checks."
```

**Quality Control**:
After every 5 chapters:
```bash
claude code "Review Chapters X-Y for:
- Consistency in difficulty progression
- Technical accuracy
- Lab executability
- Cross-references between chapters
Generate a QA report."
```

---

## Appendix: Spec-Kit Plus Integration Notes

### Custom Components to Use
```jsx
// Interactive code editor
<CodeEditor language="python" runnable>

// Expandable lab steps
<LabSteps track="local|cloud">

// Difficulty badge
<DifficultyBadge level="intermediate" />

// Prerequisite checker
<PrereqChecker chapters={[6, 7]} />

// Concept callout
<ConceptBox type="warning|info|tip">

// Interactive quiz (end of chapter)
<Quiz questions={[...]} />
```

### Frontmatter Extensions
```yaml
---
# Standard Docusaurus
title: "..."
description: "..."

# Spec-Kit Plus additions
difficulty: "Beginner"
estimated_time: "2 hours"
prerequisites: ["chapter-06"]
hardware_requirements:
  local: ["RTX 3060+", "16GB RAM"]
  cloud: ["Ether.ai account"]
learning_path: "simulation_track"
tags: [ros2, gazebo, sensors]
---
```

---

**End of Master Prompt**

This prompt should be provided to Claude CLI to generate the complete book structure and content. Start with Phase 1 (skeleton), validate, then proceed chapter-by-chapter through Phase 2-6.