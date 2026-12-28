# FISCO LABS

### Making scientific ideas visible, interactive, and explorable.

FISCO LABS is being built as an AI-powered science learning and experimentation platform. Its long-term purpose is to help students understand scientific concepts through clear explanations, visual models, and interactive simulations—not text alone.

**Current development status:** Day 2 complete — the first functional experiment, an interactive Ohm's Law circuit.

## Product Overview

Scientific ideas can be difficult to understand when learners encounter them only as equations, text, or static diagrams. FISCO LABS aims to connect those explanations to visual and experimental experiences students can actively explore.

The platform's long-term scope is science broadly. Physics is the initial development and validation focus, not the limit of the product. The current application is an early prototype: its Ohm's Law experiment works, but AI-powered question understanding and experiment generation are not implemented.

## The Problem FISCO LABS Addresses

Students often need to reason about systems that are invisible, abstract, or changing: forces acting on an object, particles rearranging in a reaction, or biological processes interacting over time. A formula or static picture may describe a result without making the underlying behavior intuitive.

FISCO LABS is intended to help learners connect scientific explanations with models they can inspect, adjust, and learn from. Interactive experiences should support understanding, rather than prioritize visual effects for their own sake.

## Core Vision and Mission

**Vision:** Make scientific concepts tangible and explorable through scientifically grounded, interactive learning.

**Mission:** Develop a platform where students can ask questions, learn the principles behind an answer, and explore those principles through appropriate visual explanations, models, and virtual experiments.

In the future, AI may help interpret questions and shape learning experiences. Scientific accuracy, educational value, and clear explanations remain central to that vision. FISCO LABS is not yet a fully operational AI science laboratory.

## Scientific Disciplines in the Long-Term Vision

The platform is designed to grow beyond its initial physics experiments. The following are examples of intended subject areas, not a list of implemented features.

- **Physics:** Mechanics and motion; electricity and magnetism; waves and optics; energy and thermodynamics; modern physics.
- **Chemistry:** Atomic and molecular structures; chemical bonding; reactions and equations; reaction dynamics.
- **Biology:** Cell biology; anatomy and physiology; genetics; ecology; biological systems and processes.
- **Further sciences:** The product vision remains open to additional disciplines and concepts as the platform develops.

## Intended Learning Experience

The intended end-to-end experience is:

1. A student asks a question about a scientific concept.
2. AI interprets the question and identifies relevant scientific principles.
3. The platform develops an appropriate explanation and visual learning experience.
4. Where useful and technically appropriate, it presents an interactive 2D or 3D model.
5. The student changes variables or conditions and observes how the modeled system responds.
6. The experience explains the principles behind those observations.

This is a product direction, not a description of current functionality. The goal is educationally meaningful, scientifically grounded exploration—not simply attractive 3D graphics.

## Current Development Status

FISCO LABS is validating its technical and educational approach through selected physics concepts. The first experiment is intended to establish a foundation for accurate calculations, adjustable variables, clear visual feedback, and explanations that can accompany experimentation.

The only functional experiment currently implemented is Ohm's Law. The home page accepts a question, but its Generate Experiment button provides input validation and a placeholder message; it does not invoke AI or generate an experiment.

### Implemented Features

**Day 1 — Application foundation**

- React and TypeScript application shell built with Vite.
- Home page with a physics question input.
- Generate Experiment interface with input validation and an honest placeholder response.
- Ohm's Law experiment page with voltage and resistance controls.
- Navigation between the home page and experiment.
- Responsive interface foundation.

**Day 2 — Interactive Ohm's Law experiment**

- Voltage slider from 0 to 12 V and resistance slider from 1 to 100 Ω.
- Real-time current calculation using `I = V / R`, displayed to two decimal places.
- Pixel-inspired circuit visualization with a battery, resistor, light bulb, and digital ammeter.
- Ammeter reading synchronized with the calculated current.
- Bulb brightness that varies with normalized current as an illustration only; it does not represent actual bulb power or measured light output.
- Experiment explanation, formula, and live voltage, resistance, and current results.

### Planned Capabilities

These are areas for future development; they are not currently operational:

- AI-assisted understanding of scientific questions and generation of learning experiences.
- Additional physics simulations to validate the approach across different concepts.
- Chemistry visualizations and experiments.
- Biology visualizations and simulations.
- Interactive 2D and, where educationally and technically appropriate, 3D scientific models.
- More advanced simulation environments, guided experimentation, and educational explanations.

Future physics work will help evaluate the approach before expanding into chemistry, biology, and other disciplines. No delivery dates are implied.

## Technology Stack

- **React** for the user interface.
- **TypeScript** for typed application development.
- **Vite** for development and production builds.
- **Tailwind CSS** for utility-based styling, with CSS for the visual design.
- **SVG** for the current circuit illustration.
- **Node.js and npm** for local development and package management.

## Installation and Local Development

### Prerequisites

- Node.js (an LTS release is recommended).
- npm.
- Git.

### Setup

```bash
git clone https://github.com/olaoluwaowaniyi-sudo/FISCO-LABS.git
cd FISCO-LABS
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

### Available Project Commands

```bash
npm run dev        # Start the local development server
npm run typecheck  # Run the TypeScript check
npm run build      # Type-check and create a production build
npm run preview    # Preview the production build locally
```

## Project Structure

```text
FISCO-LABS/
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── README.md
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx                 # Home page and hash-based navigation
    ├── index.css               # Global styles and visual design
    ├── main.tsx                # React application entry point
    ├── OhmsLawExperiment.tsx   # Ohm's Law controls, calculation, and circuit
    └── vite-env.d.ts           # Vite client type declarations
```

## Contribution and Development

Contributions should preserve the distinction between implemented behavior and future plans. When adding an experiment, keep its scientific calculations explicit, make adjustable inputs and resulting values clear, and explain what visual indicators do—and do not—represent.

Before submitting a change, run:

```bash
npm run typecheck
npm run build
```

The project currently has no automated test script. Please describe any new behavior and validation performed with a contribution.

## Closing Vision

FISCO LABS is starting with physics to validate how interactive models can make scientific ideas easier to explore and understand. Over time, the ambition is to extend that approach across science—connecting thoughtful explanations with accurate, hands-on virtual experimentation.
