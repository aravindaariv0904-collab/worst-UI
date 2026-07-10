# System Architecture & Comedy Mechanics

This document details the intentional physics glitches, input scrambling, and audio synth loops inside the Anti-Gravity Disaster.

## Game Engine Design

The engine uses a 60fps HTML5 Canvas requestAnimationFrame loop:

```mermaid
graph TD
    User[Keyboard Input] -->|Arrow Keys / Space| Physics[Physics Solver]
    Physics -->|Gravity Force Vector| Gravity{Gravity Dir}
    Physics -->|Collisions| Platform[Platforms Reroute]
    Physics -->|Smear Smudge| Render[Canvas Draw Loop]
```

### 1. Physics & Screen Wrap
The player moves under sliding velocity vectors (`vx`, `vy`) mapped to screen wrap boundaries. Bouncing off platforms applies basic offset pushes depending on the active gravity orientation (Down, Up, Left, Right).

### 2. Synthesizer Tone Generation (Web Audio API)
Sound effects are built in client code using the Web Audio API:
- **`beep(frequency, oscillatorType, duration)`**: Creates an `OscillatorNode` dynamically connected to the output destination, generating square and sawtooth frequencies.
- **Auto-Activation**: Suspends and resumes audio contexts dynamically based on user focus to satisfy browser security requirements.
