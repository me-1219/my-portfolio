import { useCallback, useRef, useState } from "react";

function readSaved(): boolean {
  try {
    return localStorage.getItem("sound") !== "off";
  } catch {
    return true;
  }
}

export function useSound() {
  const [enabled, setEnabled] = useState(readSaved);
  const ctxRef = useRef<AudioContext | null>(null);
  const noiseRef = useRef<AudioBuffer | null>(null);

  const getCtx = () => {
    const AC = window.AudioContext ?? (window as any).webkitAudioContext;
    const ctx = (ctxRef.current ??= new AC());
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  };

  // One second of white noise, reused with a random start point.
  const getNoise = (ctx: AudioContext) => {
    if (!noiseRef.current) {
      const len = ctx.sampleRate;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      noiseRef.current = buf;
    }
    return noiseRef.current;
  };

  // A short filtered burst of noise: the building block for clicks and crackle.
  const burst = (
    ctx: AudioContext, t: number, type: BiquadFilterType,
    freq: number, q: number, gain: number, dur: number
  ) => {
    const src = ctx.createBufferSource();
    src.buffer = getNoise(ctx);
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.001);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(ctx.destination);
    src.start(t, Math.random() * 0.8);
    src.stop(t + dur + 0.02);
  };

  // A damped ring: the "body" of a plastic switch or a small metal tick.
  const ring = (ctx: AudioContext, t: number, freq: number, gain: number, dur: number) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.85, t + dur);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  };

  // One contact of a switch: sharp transient + plastic body + low thump.
  const clack = (ctx: AudioContext, t: number, strength: number, pitch: number) => {
    burst(ctx, t, "highpass", 3500 * pitch, 0.7, 0.55 * strength, 0.012);
    burst(ctx, t, "bandpass", 1800 * pitch, 1.4, 0.35 * strength, 0.03);
    ring(ctx, t, 1250 * pitch, 0.1 * strength, 0.045);
    ring(ctx, t, 140 * pitch, 0.18 * strength, 0.06);
  };

  // Bulb on/off: a real two-stage switch "ka-chk", plus a faint filament tick.
  const click = useCallback(
    (on: boolean, force = false) => {
      if (!enabled && !force) return;
      try {
        const ctx = getCtx();
        const t = ctx.currentTime + 0.005;
        const p = on ? 1.06 : 0.94; // slightly higher when turning on, lower when off
        clack(ctx, t, 1, p);
        clack(ctx, t + 0.024, 0.5, p * 1.1);
        if (on) {
          burst(ctx, t + 0.11, "bandpass", 6800, 8, 0.035, 0.012); // filament warming
        } else {
          ring(ctx, t + 0.32, 4300, 0.012, 0.06); // filament cooling
          burst(ctx, t + 0.55, "bandpass", 6200, 8, 0.02, 0.01);
        }
      } catch {
        /* audio not available */
      }
    },
    [enabled]
  );

  // CV preview opening/closing: paper sliding with fibre crackle.
  const paper = useCallback(
    (open: boolean, force = false) => {
      if (!enabled && !force) return;
      try {
        const ctx = getCtx();
        const t = ctx.currentTime + 0.005;
        const dur = open ? 0.38 : 0.26;

        // the slide: noise with a moving band
        const src = ctx.createBufferSource();
        src.buffer = getNoise(ctx);
        const hp = ctx.createBiquadFilter();
        hp.type = "highpass";
        hp.frequency.value = 900;
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.Q.value = 0.7;
        bp.frequency.setValueAtTime(open ? 1600 : 3800, t);
        bp.frequency.exponentialRampToValueAtTime(open ? 4200 : 1500, t + dur);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(open ? 0.16 : 0.11, t + dur * 0.35);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        src.connect(hp).connect(bp).connect(g).connect(ctx.destination);
        src.start(t, Math.random() * 0.5);
        src.stop(t + dur + 0.02);

        // paper fibres crackling
        const n = open ? 16 : 10;
        for (let i = 0; i < n; i++) {
          burst(
            ctx, t + Math.random() * dur * 0.9, "bandpass",
            2500 + Math.random() * 4500, 1.5,
            0.03 + Math.random() * 0.05, 0.004 + Math.random() * 0.008
          );
        }

        // the paper settling (open) or landing (close)
        burst(ctx, t + (open ? dur * 0.9 : dur - 0.03), "bandpass", open ? 1100 : 900, 1, open ? 0.12 : 0.1, 0.05);
      } catch {
        /* audio not available */
      }
    },
    [enabled]
  );

  // Soft UI blip for the speaker button: rising = on, falling = off.
  const blip = (up: boolean) => {
    try {
      const ctx = getCtx();
      const t = ctx.currentTime + 0.005;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(up ? 520 : 760, t);
      osc.frequency.exponentialRampToValueAtTime(up ? 880 : 420, t + 0.09);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.09, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.16);
    } catch {
      /* audio not available */
    }
  };

  const toggle = useCallback(() => {
    const next = !enabled;
    blip(next);
    setEnabled(next);
    try {
      localStorage.setItem("sound", next ? "on" : "off");
    } catch {
      /* ignore */
    }
  }, [enabled]);

  return { enabled, click, paper, toggle };
}
