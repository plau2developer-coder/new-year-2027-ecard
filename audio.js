/**
 * Lightweight Web Audio API Synthesizer for 2027 New Year E-Card
 * Zero external audio asset dependencies; instant playback on mobile browsers.
 */
window.FestiveAudio = (function () {
  let ctx = null;
  let enabled = true;

  function ensureContext() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function createNoiseBuffer(audioCtx, durationSec) {
    const sampleRate = audioCtx.sampleRate;
    const length = Math.floor(sampleRate * durationSec);
    const buffer = audioCtx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  function playTone(freq, startOffset, duration, type = 'sine', peakGain = 0.14) {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    const now = audioCtx.currentTime + startOffset;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playButton() {
    playTone(587.33, 0, 0.09, 'triangle', 0.1);
    playTone(880, 0.04, 0.11, 'sine', 0.08);
  }

  function playUnbox() {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    // Playful magical pentatonic arpeggio + pop
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((n, idx) => {
      playTone(n, idx * 0.065, 0.28, 'triangle', 0.14);
    });
    playPopper();
  }

  function playPopper() {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;

    // Cork pop thump
    const osc = audioCtx.createOscillator();
    const oscGain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.06);
    oscGain.gain.setValueAtTime(0.24, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(oscGain);
    oscGain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.09);

    // Confetti burst fizz
    const noise = audioCtx.createBufferSource();
    noise.buffer = createNoiseBuffer(audioCtx, 0.24);
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1400, now);
    const nGain = audioCtx.createGain();
    nGain.gain.setValueAtTime(0.16, now + 0.03);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(audioCtx.destination);
    noise.start(now + 0.02);
  }

  function playSparkler() {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    // Shimmering chimes
    [1318.5, 1567.98, 2093.0, 1760.0].forEach((freq, i) => {
      playTone(freq, i * 0.045, 0.16, 'sine', 0.07);
    });
    // Light crackle
    const noise = audioCtx.createBufferSource();
    noise.buffer = createNoiseBuffer(audioCtx, 0.22);
    const band = audioCtx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.setValueAtTime(4200, now);
    band.Q.setValueAtTime(1.5, now);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.1, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    noise.connect(band);
    band.connect(g);
    g.connect(audioCtx.destination);
    noise.start(now);
  }

  function playFirework() {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;

    // Low boom
    const boom = audioCtx.createOscillator();
    const boomGain = audioCtx.createGain();
    boom.type = 'sine';
    boom.frequency.setValueAtTime(135, now);
    boom.frequency.exponentialRampToValueAtTime(38, now + 0.28);
    boomGain.gain.setValueAtTime(0.22, now);
    boomGain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
    boom.connect(boomGain);
    boomGain.connect(audioCtx.destination);
    boom.start(now);
    boom.stop(now + 0.34);

    // Sparkling burst crackle
    const noise = audioCtx.createBufferSource();
    noise.buffer = createNoiseBuffer(audioCtx, 0.45);
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2400, now);
    const nGain = audioCtx.createGain();
    nGain.gain.setValueAtTime(0.18, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(audioCtx.destination);
    noise.start(now);

    // Twinkle accent
    playTone(1174.66, 0.08, 0.22, 'sine', 0.05);
    playTone(1567.98, 0.14, 0.24, 'sine', 0.045);
  }

  function playBarcodeScan() {
    // Crisp barcode scanner double-beep + lucky coin ding
    playTone(1760, 0, 0.07, 'square', 0.06);
    playTone(2349.32, 0.09, 0.09, 'square', 0.06);
    playTone(1046.5, 0.2, 0.32, 'triangle', 0.12);
    playTone(1567.98, 0.26, 0.38, 'sine', 0.11);
  }

  function playFanfare() {
    // Celebratory pentatonic 2027 New Year fanfare
    const melody = [
      { f: 523.25, t: 0.0, d: 0.16 },
      { f: 659.25, t: 0.12, d: 0.16 },
      { f: 783.99, t: 0.24, d: 0.18 },
      { f: 1046.5, t: 0.38, d: 0.45 },
      { f: 880.0, t: 0.56, d: 0.18 },
      { f: 1046.5, t: 0.72, d: 0.58 }
    ];
    melody.forEach((m) => playTone(m.f, m.t, m.d, 'triangle', 0.13));
    setTimeout(() => playFirework(), 180);
    setTimeout(() => playFirework(), 520);
  }

  function setEnabled(val) {
    enabled = Boolean(val);
    if (enabled) ensureContext();
  }

  function isEnabled() {
    return enabled;
  }

  return {
    isEnabled,
    setEnabled,
    toggle: function () {
      setEnabled(!enabled);
      if (enabled) playButton();
      return enabled;
    },
    playButton,
    playUnbox,
    playPopper,
    playSparkler,
    playFirework,
    playBarcodeScan,
    playFanfare
  };
})();
