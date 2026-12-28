# FISCO LABS

### An AI-Powered Virtual Science Laboratory

FISCO LABS is an interactive virtual science laboratory designed to help secondary school students explore physics concepts through accessible, visual, and engaging digital experiments.

The long-term vision is to allow students to get an immerse understanding of science topics and practicals through ultra high and dynamic stimulations that explains science concepts. But we are starting with a few concepts in Physics, then expand futher.

**Current development stage:** Day 2 — Interactive Ohm's Law Experiment

---

## 🚀 Project Overview

Learning physics can be challenging when students cannot easily visualize the concepts being taught.

FISCO LABS aims to bridge this gap by providing a digital environment where students can explore physics concepts through virtual experiments.

FISCO LABS is being developed through focused milestones, progressing from its application foundation to interactive physics simulations and future AI-powered experiment generation.

## Current Features (Day 2)

The application foundation now includes a live Ohm's Law circuit simulation.

- **Home Page:** A landing page introducing the FISCO LABS physics experiment platform.
- **Physics Question Input:** A text area labelled "Ask a physics question" where students can enter physics-related questions.
- **Generate Experiment Interface:** An input-validation placeholder; AI-powered experiment generation is not connected yet.
- **Ohm's Law Experiment Page:** A dedicated interactive circuit demonstrating the relationship between voltage, resistance, and current.
- **Experiment Controls:** Live voltage (0–12V) and resistance (1–100 ohms) sliders.
- **Live Calculation:** Current is calculated as `I = V / R` and shown to two decimal places in both the results and a digital ammeter.
- **Pixel-Style Circuit:** Battery, resistor, bulb, and ammeter are connected in a responsive SVG diagram. Illustrative bulb brightness increases with normalized current; it does not represent actual bulb power or measured light output.
- **Basic Navigation:** Navigation between the home page and the Ohm's Law experiment page.
- **Responsive Interface:** A mobile-friendly foundation for different screen sizes.
- **Retro-Inspired Design:** A clean interface influenced by classic 8-bit and pixel-style aesthetics.

*Note: The circuit simulation and real-time Ohm's Law calculations are implemented. AI-powered experiment generation remains planned and is not currently connected to a backend.*

## 🧪 Planned Experiments

The initial roadmap includes:

| Experiment | Physics Concept | Planned Stage |
|---|---|---|
| Ohm's Law | Electricity and resistance | Day 2 |
| Projectile Motion | Motion and mechanics | Day 4 |
| Simple Pendulum / Free Fall | Oscillations or motion | Day 5 |

## 🛠️ Technology Stack

The initial application is built around:

- **React** — Frontend application framework.
- **TypeScript** — Type-safe application development.
- **Tailwind CSS** — User interface styling.
- **Node.js and npm** — Development environment and package management.
- **Git and GitHub** — Version control and source code hosting.

The technology stack may expand as additional functionality is introduced.

## 💻 Running Locally

### Prerequisites

Ensure you have the following installed:

- Node.js (LTS version recommended).
- npm.
- Git.
- Visual Studio Code or another code editor.

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/olaoluwaowaniyi-sudo/FISCO-LABS.git
```

**2. Navigate into the project directory**

```bash
cd FISCO LABS
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

Check the scripts in `package.json` and run the appropriate command.

For a project configured with a `start` script:

```bash
npm start
```

For a Vite project:

```bash
npm run dev
```

Open the local URL displayed in your terminal to access FISCO LABS.

## 🗺️ Development Roadmap

PixelLab is being developed through a seven-day execution plan.

- [x] Day 1: Foundation and React application shell.
- [x] Day 2: Interactive Ohm's Law simulation.
- [ ] Day 3: AI-powered physics question understanding.
- [ ] Day 4: Projectile Motion experiment.
- [ ] Day 5: Third experiment and educational explanations.
- [ ] Day 6: Interface refinement and live deployment.
- [ ] Day 7: Documentation, testing, and hackathon submission.

## 🎯 Target Audience

FISCO LABS is primarily designed for secondary school science students learning science subjects.

Its goal is to make abstract science concepts easier to understand through interactive experimentation and visual learning.

## 🌱 Project Vision

The long-term goal is to transform FISCO LABS into an AI-powered virtual science laboratory where students can explore science by asking questions, generating experiments, adjusting experimental variables, and observing how physical systems behave.

Instead of learning science through theory alone, students will be able to experiment, observe, and understand.

---

**PixelLab** — Making Science Interactive.

*An experimental learning project developed for Syntax Hacks 2026.*
