# Troubleshooting Guide

Common issues and resolutions for the Anti-Gravity game.

---

## 1. Browser Performance

### Issue: The game lag causes high CPU usage
- **Symptom**: The screen updates slowly or browser freezes.
- **Cause**: The constant background color flashes and smear effects consume high resources.
- **Resolution**:
  - The game loop relies on hardware acceleration. Confirm it is active in browser configuration.
  - Close other active tabs to free up processor threads.

---

## 2. Audio Muting

### Issue: Sound effects do not play
- **Symptom**: Triggering jumps makes no sounds.
- **Cause**: Modern browsers block programmatic AudioContext generation until a user gesture (such as click/keypress) occurs on the active window.
- **Resolution**:
  - Click inside the game window once to activate the audio system.
