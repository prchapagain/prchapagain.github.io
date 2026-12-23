/* ==========================================================================
   PR Chapagain Labs — Pro Web Audio Nepali Madal Workstation Engine v2
   8 authentic strokes, 16-step sequencer, Folk Swing, Studio Hall Reverb,
   dual Oscilloscope + Harmonic Spectrum, and Himalayan Tanpura Ambience
   ========================================================================== */

(function () {
  "use strict";

  let ctx = null, master = null, analyser = null, freqBuf = null, timeBuf = null;
  let dryGain = null, reverbSend = null, reverbDelayL = null, reverbDelayR = null, reverbFeedback = null, reverbLPF = null;
  let pitchFactor = 1.0;
  let swingAmount = 0.0; // 0..0.35
  let droneNodes = null, isDroneOn = false;
  let seqTimer = null, isPlaying = false, seqStep = 0, bpm = 118;

  function ensureAudio() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.85;

      // Clean Dry + Warm Wooden Studio Reverb/Delay Bus
      dryGain = ctx.createGain();
      dryGain.gain.value = 1.0;

      reverbSend = ctx.createGain();
      reverbSend.gain.value = 0.24;

      reverbDelayL = ctx.createDelay(1.0);
      reverbDelayL.delayTime.value = 0.11;
      reverbDelayR = ctx.createDelay(1.0);
      reverbDelayR.delayTime.value = 0.17;

      reverbFeedback = ctx.createGain();
      reverbFeedback.gain.value = 0.38;

      reverbLPF = ctx.createBiquadFilter();
      reverbLPF.type = "lowpass";
      reverbLPF.frequency.value = 2100;

      reverbSend.connect(reverbDelayL);
      reverbDelayL.connect(reverbLPF);
      reverbLPF.connect(reverbDelayR);
      reverbDelayR.connect(reverbFeedback);
      reverbFeedback.connect(reverbDelayL);
      reverbLPF.connect(master);

      dryGain.connect(master);

      analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.78;
      freqBuf = new Uint8Array(analyser.frequencyBinCount);
      timeBuf = new Uint8Array(analyser.fftSize);
      master.connect(analyser);
      analyser.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  }

  function noise(c, dur) {
    const buf = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  function playStroke(name) {
    const c = ensureAudio();
    if (!c) return;
    const now = c.currentTime;
    const p = pitchFactor;

    const routeOut = (node) => {
      node.connect(dryGain);
      node.connect(reverbSend);
    };

    const addMembrane = (f1, f2, dur, vol, type = "sine") => {
      const o = c.createOscillator(), g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f1 * p, now);
      o.frequency.exponentialRampToValueAtTime(f2 * p, now + dur * 0.35);
      o.frequency.exponentialRampToValueAtTime(f2 * 0.92 * p, now + dur);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(vol, now + 0.007);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      o.connect(g); routeOut(g); o.start(now); o.stop(now + dur + 0.02);
    };

    const addSlap = (freq, q, dur, vol) => {
      const s = c.createBufferSource(); s.buffer = noise(c, dur);
      const bp = c.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = freq * p; bp.Q.value = q;
      const g = c.createGain();
      g.gain.setValueAtTime(vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      s.connect(bp); bp.connect(g); routeOut(g); s.start(now);
    };

    if (name === "ghin") { addMembrane(155, 76, 0.52, 0.92); addMembrane(290, 128, 0.16, 0.22, "triangle"); addSlap(680, 1.5, 0.07, 0.24); }
    else if (name === "dhin") { addMembrane(185, 96, 0.44, 0.85); addSlap(1200, 1.7, 0.06, 0.28); }
    else if (name === "dha") { addMembrane(170, 82, 0.46, 0.88); addMembrane(340, 260, 0.14, 0.3, "triangle"); addSlap(1950, 2.0, 0.055, 0.42); }
    else if (name === "ta") { addMembrane(380, 295, 0.16, 0.58, "triangle"); addSlap(2250, 2.1, 0.05, 0.48); }
    else if (name === "na") { addMembrane(300, 250, 0.15, 0.5, "triangle"); addSlap(1650, 1.9, 0.055, 0.38); }
    else if (name === "kha") { addSlap(1120, 3.2, 0.055, 0.58); }
    else if (name === "tin") { addMembrane(520, 445, 0.24, 0.44, "sine"); addSlap(2800, 2.6, 0.04, 0.22); }
    else if (name === "tun") { addMembrane(420, 385, 0.38, 0.48, "sine"); addMembrane(790, 760, 0.22, 0.15, "sine"); }
  }

  function toggleAmbient() {
    const c = ensureAudio();
    if (!c) return false;
    if (isDroneOn && droneNodes) {
      droneNodes.gain.gain.cancelScheduledValues(c.currentTime);
      droneNodes.gain.gain.linearRampToValueAtTime(0.0001, c.currentTime + 0.55);
      setTimeout(() => {
        if (droneNodes) { droneNodes.oscs.forEach((o) => { try { o.stop(); } catch {} }); droneNodes = null; }
      }, 600);
      isDroneOn = false;
      return false;
    }
    const dg = c.createGain();
    dg.gain.setValueAtTime(0.0001, c.currentTime);
    dg.gain.linearRampToValueAtTime(0.085, c.currentTime + 1.3);
    const lpf = c.createBiquadFilter(); lpf.type = "lowpass"; lpf.frequency.value = 520;
    const oscs = [73.42, 110.0, 146.83, 220.0].map((f, i) => {
      const o = c.createOscillator();
      o.type = i % 2 === 0 ? "sawtooth" : "triangle";
      o.frequency.value = f;
      o.detune.value = (i - 1.5) * 4;
      o.connect(lpf); o.start();
      return o;
    });
    const lfo = c.createOscillator(), lg = c.createGain();
    lfo.frequency.value = 0.14; lg.gain.value = 135;
    lfo.connect(lg); lg.connect(lpf.frequency); lfo.start();
    oscs.push(lfo);
    lpf.connect(dg); dg.connect(master);
    droneNodes = { oscs, gain: dg };
    isDroneOn = true;
    return true;
  }

  function attachScope(canvas) {
    if (!canvas) return;
    const g = canvas.getContext("2d");
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(r.width * dpr));
      canvas.height = Math.max(1, Math.floor(r.height * dpr));
    };
    resize(); window.addEventListener("resize", resize);
    const draw = () => {
      requestAnimationFrame(draw);
      const w = canvas.width, h = canvas.height;
      g.clearRect(0, 0, w, h);
      g.strokeStyle = "rgba(255,255,255,0.07)";
      g.lineWidth = 1; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
      g.strokeStyle = "#e8ae48"; g.lineWidth = 2.2; g.beginPath();
      if (analyser && timeBuf) {
        analyser.getByteTimeDomainData(timeBuf);
        const step = w / timeBuf.length;
        for (let i = 0; i < timeBuf.length; i++) {
          const y = h / 2 + ((timeBuf[i] - 128) / 128) * (h * 0.44);
          if (i === 0) g.moveTo(0, y); else g.lineTo(i * step, y);
        }
      } else {
        const t = performance.now() * 0.002;
        for (let x = 0; x <= w; x += 6) {
          const y = h / 2 + Math.sin(x * 0.015 + t) * 5 * Math.sin((x / w) * Math.PI);
          if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
        }
      }
      g.stroke();
    };
    draw();
  }

  function attachSpectrum(canvas) {
    if (!canvas) return;
    const g = canvas.getContext("2d");
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(r.width * dpr));
      canvas.height = Math.max(1, Math.floor(r.height * dpr));
    };
    resize(); window.addEventListener("resize", resize);
    const draw = () => {
      requestAnimationFrame(draw);
      const w = canvas.width, h = canvas.height;
      g.clearRect(0, 0, w, h);
      const bars = 40;
      const gap = 4;
      const bw = Math.max(2, (w - gap * (bars - 1)) / bars);
      if (analyser && freqBuf) analyser.getByteFrequencyData(freqBuf);
      for (let i = 0; i < bars; i++) {
        const raw = analyser && freqBuf ? freqBuf[i * 2] / 255 : 0.06 + Math.abs(Math.sin(performance.now() * 0.0012 + i * 0.35)) * 0.06;
        const bh = Math.max(4, raw * (h * 0.85));
        const x = i * (bw + gap);
        const gr = g.createLinearGradient(0, h, 0, h - bh);
        gr.addColorStop(0, "#e8ae48");
        gr.addColorStop(1, "#3cc5b6");
        g.fillStyle = gr;
        g.fillRect(x, h - bh, bw, bh);
      }
    };
    draw();
  }

  const PRESETS = {
    jhyaure: { bpm: 118, steps: 12, tracks: { dhin: [1,0,0,0,0,0,1,0,0,0,0,0], na: [0,0,0,0,1,0,0,0,0,0,1,0], ta: [0,0,1,0,0,0,0,0,1,0,0,0], ghin: [1,0,0,0,0,0,0,0,1,0,0,0] } },
    keherwa: { bpm: 108, steps: 16, tracks: { dhin: [1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0], na: [0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0], ta: [0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0], kha: [0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0] } },
    dadra: { bpm: 96, steps: 12, tracks: { dhin: [1,0,0,0,0,0,0,0,0,0,0,0], kha: [0,0,0,0,0,0,1,0,0,0,0,0], na: [0,0,1,0,1,0,0,0,1,0,1,0], tun: [0,0,0,0,0,0,0,0,0,0,1,0] } },
    selo: { bpm: 124, steps: 16, tracks: { ghin: [1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0], ta: [0,0,1,0,1,0,0,0,0,0,1,0,1,0,0,0], tin: [0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1], dha: [1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0] } },
    maruni: { bpm: 92, steps: 12, tracks: { ghin: [1,0,0,1,0,0,1,0,0,0,0,0], dhin: [0,0,0,0,0,0,0,0,1,0,0,0], ta: [0,0,1,0,0,1,0,0,0,0,1,0], tun: [0,0,0,0,1,0,0,0,0,0,0,1] } }
  };

  function scheduleNext(getPattern, getStepsCount, onStep) {
    if (!isPlaying) return;
    const baseMs = (60000 / bpm) / 2;
    const n = getStepsCount();
    const idx = seqStep % n;
    const isOffbeat = idx % 2 === 1;
    const delayMs = Math.max(45, Math.round(isOffbeat ? baseMs * (1 - swingAmount) : baseMs * (1 + swingAmount)));

    const mat = getPattern();
    Object.keys(mat).forEach((stroke) => {
      if (mat[stroke][idx]) playStroke(stroke);
    });
    onStep(idx);
    seqStep++;
    seqTimer = setTimeout(() => scheduleNext(getPattern, getStepsCount, onStep), delayMs);
  }

  function startSeq(getPattern, getStepsCount, onStep) {
    stopSeq();
    ensureAudio();
    isPlaying = true;
    scheduleNext(getPattern, getStepsCount, onStep);
  }

  function stopSeq() {
    if (seqTimer) clearTimeout(seqTimer);
    seqTimer = null; isPlaying = false; seqStep = 0;
  }

  window.PR_AUDIO = {
    playStroke, toggleAmbient, attachScope, attachSpectrum, startSeq, stopSeq,
    setPitch: (v) => { pitchFactor = Math.max(0.75, Math.min(1.35, Number(v) || 1)); },
    setGain: (v) => { ensureAudio(); if (master) master.gain.value = Math.max(0, Math.min(1, Number(v))); },
    setReverb: (v) => { ensureAudio(); if (reverbSend) reverbSend.gain.value = Math.max(0, Math.min(0.85, Number(v))); },
    setSwing: (v) => { swingAmount = Math.max(0, Math.min(0.35, Number(v) || 0)); },
    setBpm: (v) => { bpm = Math.max(60, Math.min(170, Number(v) || 118)); },
    isPlaying: () => isPlaying,
    isAmbientOn: () => isDroneOn,
    PRESETS
  };
})();
