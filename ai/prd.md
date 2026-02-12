# Combat — Product Requirements Document

## Summary
Faithful clone of Atari 2600 Combat (1977) as a multiplayer web game. All 27 original game variations playable. NIP-07 Nostr authentication. Go WebSocket backend for real-time matchmaking.

## Success Criteria
1. All 27 game variations playable (Tank 1-9, Invisible Tank 10-14, Biplane 15-20, Jet 21-27)
2. Colors, sounds, and gameplay faithful to original TIA hardware
3. NIP-07 sign-in functional
4. WebSocket multiplayer with lobby, game creation, and waiting overlay
5. Go backend deployed and reachable
6. Tests pass, lint clean, builds succeed

## Core Mechanics
- **Timer**: 2:16 countdown (8160 frames at 60fps)
- **Scoring**: +1 per hit, max 99
- **Tank**: Forward only, rotate in place, blocked by walls
- **Aircraft**: Continuous flight, screen wraps all edges
- **Guided missiles**: Joystick steers missile while vehicle continues
- **Tank-Pong**: Missiles bounce off walls
- **Invisible tanks**: Invisible until firing or colliding
- **Clouds**: Hide aircraft when overlapping
- **Formations**: 2v2 and 1v3/Bomber modes

## Visual Spec
- Native: 160x192, CSS scaled with `image-rendering: pixelated` to 4:3
- TIA NTSC palette (128 colors)
- Tank: P0=$86 blue, P1=$48 orange, PF=$C6 green, BK=$00 black
- Aircraft: P0=$0E white, P1=$48 orange, PF=$0E white clouds, BK=$86 blue sky

## Audio Spec
- AudioWorklet TIA synthesis (Poly4, Poly5, Poly9, Div31 LFSRs at 31,440 Hz)
- Tank engine: AUDC=$02, Biplane: AUDC=$03, Jet: AUDC=$08
- Shot, explosion, hit sounds with appropriate AUDC/AUDF/AUDV values

## Network
- NIP-07 challenge-response authentication (kind 22242)
- Go WebSocket server (coder/websocket)
- Hub-Room-Client architecture
- Authoritative server model, 20 Hz tick rate
- 60-second reconnection window
