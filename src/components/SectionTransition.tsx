/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface SectionTransitionProps {
  src: string;
}

export default function SectionTransition({ src }: SectionTransitionProps) {
  return (
    <div className="relative w-full flex items-center justify-center overflow-hidden pointer-events-none select-none">
      <img
        src={src}
        alt=""
        width={src === "/Transition-3-No-bg.webp" ? 2048 : 1024}
        height={src === "/Transition-3-No-bg.webp" ? 2048 : 1024}
        loading="lazy"
        decoding="async"
        data-reveal='{"scale": 0.95}'
        data-reveal-margin="-50px"
        data-reveal-options={JSON.stringify({ duration: 0.8, ease: "easeOut" })}
        className="w-full max-w-8xl  h-auto sm:max-h-[38.5rem] object-contain"
        draggable={false}
      />
    </div>
  );
}
