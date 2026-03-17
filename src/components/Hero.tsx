import { DottedGlowBackground } from "./ui/dotted-glow-background";

export const Hero = () => {
  return (
    <div className="relative h-[60vh] border border-neutral-700 flex items-center justify-center flex-col">
      <h1 className="text-6xl z-10">GigHarbor</h1>
      <div className="text-2xl z-10">Bumble for Gigs</div>
      <DottedGlowBackground
        className="absolute inset-0 pointer-events-none mask-radial-to-90% mask-radial-at-center"
        opacity={1}
        gap={10}
        radius={1.6}
        colorLightVar="--color-neutral-500"
        glowColorLightVar="--color-neutral-600"
        colorDarkVar="--color-neutral-500"
        glowColorDarkVar="--color-sky-800"
        backgroundOpacity={0}
        speedMin={0.3}
        speedMax={1.6}
        speedScale={1}
      />
    </div>
  );
}