import type { Tone } from "@/lib/types";

const TONE_CLASS: Record<Tone, string> = {
  pine: "tone-pine",
  ink: "tone-ink",
  sand: "tone-sand",
  ember: "tone-ember",
};

export function Cover({
  tone,
  index,
  top,
  bottom,
  ratio = "aspect-[16/9]",
}: {
  tone: Tone;
  index: string;
  top: string;
  bottom?: string;
  ratio?: string;
}) {
  return (
    <div className={`relative flex ${ratio} flex-col justify-between overflow-hidden p-5 ${TONE_CLASS[tone]}`}>
      <svg
        viewBox="0 0 120 120"
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-6 h-36 w-36 opacity-20"
      >
        <circle cx="52" cy="60" r="34" fill="none" stroke="currentColor" strokeWidth="6" />
        <circle cx="80" cy="60" r="34" fill="none" stroke="currentColor" strokeWidth="6" />
      </svg>
      <div className="relative flex items-center justify-between font-mono text-[12px] opacity-80">
        <span>{top}</span>
        <span>{index}</span>
      </div>
      {bottom ? <div className="relative font-serif text-[30px] leading-none">{bottom}</div> : null}
    </div>
  );
}
