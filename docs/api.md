# API Reference

This document covers local functions and parameters for the Anti-Gravity game.

---

## 1. Web Audio Engine

### `beep(freq, type, dur)`
Generates custom sound effects.
- **Parameters**:
  - `freq` (number): Tone frequency in Hz (e.g. `300`).
  - `type` (str): Oscillator wave type (`'square'`, `'sine'`, `'triangle'`, `'sawtooth'`).
  - `dur` (number): Duration in seconds (e.g. `0.2`).

---

## 2. Interactive Prompts

### `showPopup(msg)`
Spawns annoying text popups at randomized percentage coordinates.
- **Parameters**:
  - `msg` (str): Text string (e.g. `'GRAVITY SHIFT! MUAHAHA'`).
