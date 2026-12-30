# MINDVERSE

**Atlas & Laboratory of the Human Mind**

MINDVERSE is an Android-first scientific exploration platform dedicated to understanding human brain anatomy, neuroscience, neurobiology, memory, consciousness, perception, emotion, and human behaviour.

## Direct Downloads from GitHub

- **Android APK (`v1.0.0` Debug)**: [Download `mindverse-v1.0.0-debug.apk`](https://github.com/Umang-prog/mindverse/raw/main/releases/mindverse-v1.0.0-debug.apk)
- **Full Source ZIP**: [Download Source Archive](https://github.com/Umang-prog/mindverse/archive/refs/heads/main.zip)
- **Clone via Git**:
  ```bash
  git clone https://github.com/Umang-prog/mindverse.git
  ```

## Key Capabilities

- **20 Independent Knowledge Domains** organized across four epistemological pillars:
  - **I. Neural & Biological Substrate**: Brain Anatomy (`01`), Neuroscience (`02`), Neurobiology (`12`), Neuroplasticity (`18`)
  - **II. Cognitive & Computational Architecture**: Cognitive Psychology (`03`), Memory & Learning (`05`), Intelligence (`08`), Neural Networks (`13`), Mental Processing (`14`), Language & Communication (`15`), Decision Making (`16`)
  - **III. Consciousness, Perception & Affect**: Consciousness (`04`), Subconscious Processes (`06`), Dreams & Sleep (`07`), Emotions (`09`), Perception & Senses (`10`), Attention & Awareness (`17`)
  - **IV. Behaviour, Lifespan & Evolution**: Human Behaviour (`11`), Developmental Psychology (`19`), Evolutionary Psychology (`20`)
- **Progressive Depth Architecture**: Expandable recursive hierarchies from introductory foundations to synaptic, molecular, and current research levels, with explicit epistemic status badges (`Established Consensus`, `Supported Hypothesis`, `Actively Debated Theory`).
- **5 Interactive Scientific Laboratories**:
  1. **3D Brain Explorer** — Cortical lobes, subcortical nuclei (hippocampus, amygdala, thalamus, corpus callosum), whole/sagittal/translucent views, and camera presets.
  2. **Neuron & Action Potential Explorer** — Multipolar neuron morphology with live Hodgkin–Huxley saltatory propagation and synaptic vesicle diffusion.
  3. **Memory & Plasticity Laboratory** — Interactive 3D NMDA/AMPA LTP simulator, live Working Memory Span & Chunking experiment, and Systems Consolidation timeline.
  4. **Consciousness Explorer** — 3D comparative network models of GNWT, IIT 4.0, Predictive Processing, and Higher-Order Thought with Cogitate adversarial evidence.
  5. **Cognitive Psychology Laboratory** — Live millisecond-timed Stroop Interference (English & Hindi), Feature vs. Conjunction Visual Search, and Kahneman–Tversky Framing & Bayesian calibration.
- **Complete Bilingual System**: Instant switching between **English** and **Hindi (`हिन्दी`)** with offline-bundled typography.
- **Android Hardware Optimization**: Adaptive DPR/quality tiering, off-screen WebGL pausing, hardware back-button support via Capacitor, and 2D SVG anatomical fallbacks.

## Local Development & Build

```bash
npm install
npm test
npm run build
```

### Android Build (Capacitor)

```bash
npx cap sync android
cd android
./gradlew assembleDebug
```
