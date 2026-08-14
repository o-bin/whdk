# Sounds — GM 8.1 Reference for WHDK

## Description in GM 8.1

Sounds are audio resources used for sound effects and background music. GM 8.1 supported WAV files for effects and MIDI/MP3 for music. Sounds are loaded as resources and played via actions or GML functions.

## Detailed Features

### Sound Properties
- **Name**: Resource identifier (e.g., `snd_explosion`)
- **Kind**: Normal sound (effect) or Background music
- **File Format**: WAV (uncompressed), MIDI, MP3
- **Preload**: Whether to load into memory at game start

### Playback Controls
- `sound_play(sound)` — Play a sound once
- `sound_loop(sound)` — Play a sound on repeat
- `sound_stop(sound)` — Stop a playing sound
- `sound_stop_all()` — Stop all sounds
- `sound_isplaying(sound)` — Check if sound is currently playing
- `sound_volume(sound, volume)` — Set volume (0 to 1)
- `sound_pan(sound, pan)` — Set stereo panning (-1 left to +1 right)
- `sound_frequency(sound, freq)` — Change playback frequency

### DnD Actions (relevant behavior, not the visual blocks)
- **Play Sound**: Play a sound resource with optional loop flag
- **Stop Sound**: Stop a specific sound or all sounds
- **If Sound Playing**: Conditional check

---

## WHDK Current Status

❌ No audio subsystem exists.

---

## What WHDK Needs to Implement

### AudioManager (`src/audio/AudioManager.js`)
- Singleton wrapping the Web Audio API (`AudioContext`)
- Must handle browser autoplay policy (resume on user gesture)
- Synthesizer mode: generate tones procedurally (sine, square, sawtooth, triangle waves)
- No external audio file dependencies (zero-asset philosophy matching DT1 for sprites)
- Methods:
  - `playTone(frequency, waveType, duration, volume)` — One-shot synthesized tone
  - `playLoop(id, frequency, waveType, volume)` — Looping tone with ID
  - `stop(id)` — Stop a specific sound by ID
  - `stopAll()` — Stop all sounds
  - `setVolume(id, volume)` — Adjust volume
  - `isPlaying(id)` — Check if a sound is active
- Pause/resume integration with Engine states

### AudioSourceComponent (`src/components/AudioSourceComponent.js`)
- Per-entity audio emitter
- Properties configurable from Inspector:
  - `frequency` — Base frequency in Hz (default: 440)
  - `waveType` — "sine", "square", "sawtooth", "triangle"
  - `duration` — Tone length in seconds
  - `volume` — 0 to 1
  - `playOnEvent` — Which event triggers playback (collision, create, destroy, alarm, etc.)
  - `loop` — Boolean for continuous playback
- Integration with the event system (once implemented)

### Future: External Audio Support
- Optional: load audio files via URL or base64 data URIs
- This is lower priority than the synthesizer approach

---

## Adaptation Notes

| GM 8.1 | WHDK |
|--------|------|
| External WAV/MIDI/MP3 files | WebAudio synthesizer (procedural tones) |
| Sound resources in IDE | AudioSourceComponent per entity |
| `sound_play()` / `sound_stop()` | AudioManager.playTone() / .stop() |
| Volume/pan per sound | Per-component volume, future panning |
| MIDI music | Not applicable (synthesized tones instead) |
