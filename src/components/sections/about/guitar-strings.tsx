"use client";

import { Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const strings = [
  { note: "E", label: "low E", hz: 82.41 },
  { note: "A", hz: 110 },
  { note: "D", hz: 146.83 },
  { note: "G", hz: 196 },
  { note: "B", hz: 246.94 },
  { note: "E", label: "high E", hz: 329.63 },
];

// Karplus–Strong synthesis. Each round trip through the string softens
// the higher harmonics. Averaging adds half a sample to the delay.
function pluck(context: AudioContext, hz: number) {
  const rate = context.sampleRate;
  const period = Math.round(rate / hz - 0.5);
  const buffer = context.createBuffer(1, Math.round(rate * 1.8), rate);
  const samples = buffer.getChannelData(0);

  for (let i = 0; i < period; i++) {
    const phase = i / period;
    const displacement = Math.min(phase / 0.22, (1 - phase) / 0.78);
    samples[i] = 0.32 * (displacement - 0.5) + 0.08 * (Math.random() - 0.5);
  }
  for (let i = period; i < samples.length; i++) {
    const j = i - period;
    samples[i] = (samples[j] + samples[j ? j - 1 : period - 1]) / 2;
  }
  for (let i = 0; i < samples.length; i++) {
    samples[i] *= Math.min(1, i / 64) * (1 - i / samples.length) ** 4;
  }
  return buffer;
}

export function GuitarStrings() {
  const audio = useRef<AudioContext | null>(null);
  const voices = useRef(new Map<number, AudioBufferSourceNode>());
  const [unavailable, setUnavailable] = useState(false);

  useEffect(
    () => () => {
      void audio.current?.close();
    },
    [],
  );

  async function play(hz: number, button: HTMLButtonElement) {
    try {
      const context = (audio.current ??= new AudioContext());
      if (context.state !== "running") await context.resume();

      const active = voices.current;
      active.get(hz)?.stop();
      const source = context.createBufferSource();
      source.buffer = pluck(context, hz);
      source.connect(context.destination);
      active.set(hz, source);
      source.onended = () => {
        if (active.get(hz) === source) active.delete(hz);
        if (!active.size && context.state === "running") void context.suspend();
      };
      source.start();
    } catch {
      setUnavailable(true);
      return;
    }

    button.animate({ backgroundColor: ["#6ee7b755", "transparent"] }, 500);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      button.firstElementChild?.animate(
        [0, -5, 4, -3, 2, -1, 0].map((x) => ({
          transform: `translateX(${x}px)`,
        })),
        330,
      );
    }
  }

  return (
    <div className="mt-6 max-w-sm [@media(scripting:none)]:hidden">
      <p
        className="mb-2 flex items-center gap-2 text-sm font-medium text-emerald-100"
        role="status"
      >
        <Volume2 className="size-4" aria-hidden="true" />
        {unavailable
          ? "Audio is unavailable in this browser."
          : "Pluck a string"}
      </p>
      <div
        role="group"
        aria-label="Guitar in standard tuning"
        className="grid grid-cols-6 overflow-hidden rounded-xl border border-emerald-200/20 bg-black/20"
      >
        {strings.map(({ note, label, hz }, index) => (
          <button
            key={hz}
            type="button"
            disabled={unavailable}
            aria-label={`Play ${label ?? note} string`}
            onClick={(event) => play(hz, event.currentTarget)}
            className="group relative grid h-16 place-items-center rounded-lg text-sm font-semibold text-emerald-50 transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-200"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 bg-emerald-200/60"
              style={{ width: index < 3 ? 2 : 1 }}
            />
            <span className="relative grid size-7 place-items-center rounded-full border border-emerald-200/45 bg-[#09312b] transition-colors group-hover:bg-emerald-200 group-hover:text-emerald-950 group-active:bg-emerald-200 group-active:text-emerald-950">
              {note}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
