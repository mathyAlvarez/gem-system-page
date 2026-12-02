/**
 * Gemffects docs routes under `/effects/...`.
 * Keep page imports here so system routes stay in `routes.ts`.
 */
import { lazy, type ComponentType } from "react";

const GettingStartedPage = lazy(() =>
  import("../pages/effects/GettingStartedPage.tsx").then((m) => ({ default: m.GettingStartedPage })),
);
const DurationPage = lazy(() =>
  import("../pages/effects/foundations/duration/DurationPage.tsx").then((m) => ({ default: m.DurationPage })),
);
const EasingPage = lazy(() =>
  import("../pages/effects/foundations/easing/EasingPage.tsx").then((m) => ({ default: m.EasingPage })),
);
const IntensityPage = lazy(() =>
  import("../pages/effects/foundations/intensity/IntensityPage.tsx").then((m) => ({ default: m.IntensityPage })),
);
const ParticlesApiPage = lazy(() =>
  import("../pages/effects/foundations/particles/ParticlesApiPage.tsx").then((m) => ({ default: m.ParticlesApiPage })),
);
const ParticlesPage = lazy(() =>
  import("../pages/effects/foundations/particles/ParticlesPage.tsx").then((m) => ({ default: m.ParticlesPage })),
);
const BorderBeamApiPage = lazy(() =>
  import("../pages/effects/light/BorderBeam/BorderBeamApiPage.tsx").then((m) => ({ default: m.BorderBeamApiPage })),
);
const BorderBeamPage = lazy(() =>
  import("../pages/effects/light/BorderBeam/BorderBeamPage.tsx").then((m) => ({ default: m.BorderBeamPage })),
);
const FlashApiPage = lazy(() =>
  import("../pages/effects/light/Flash/FlashApiPage.tsx").then((m) => ({ default: m.FlashApiPage })),
);
const FlashPage = lazy(() =>
  import("../pages/effects/light/Flash/FlashPage.tsx").then((m) => ({ default: m.FlashPage })),
);
const GlowApiPage = lazy(() =>
  import("../pages/effects/light/Glow/GlowApiPage.tsx").then((m) => ({ default: m.GlowApiPage })),
);
const GlowPage = lazy(() =>
  import("../pages/effects/light/Glow/GlowPage.tsx").then((m) => ({ default: m.GlowPage })),
);
const SpotlightApiPage = lazy(() =>
  import("../pages/effects/light/Spotlight/SpotlightApiPage.tsx").then((m) => ({ default: m.SpotlightApiPage })),
);
const SpotlightPage = lazy(() =>
  import("../pages/effects/light/Spotlight/SpotlightPage.tsx").then((m) => ({ default: m.SpotlightPage })),
);
const FloatApiPage = lazy(() =>
  import("../pages/effects/motion/Float/FloatApiPage.tsx").then((m) => ({ default: m.FloatApiPage })),
);
const FloatPage = lazy(() =>
  import("../pages/effects/motion/Float/FloatPage.tsx").then((m) => ({ default: m.FloatPage })),
);
const MagneticApiPage = lazy(() =>
  import("../pages/effects/motion/Magnetic/MagneticApiPage.tsx").then((m) => ({ default: m.MagneticApiPage })),
);
const MagneticPage = lazy(() =>
  import("../pages/effects/motion/Magnetic/MagneticPage.tsx").then((m) => ({ default: m.MagneticPage })),
);
const PulseScaleApiPage = lazy(() =>
  import("../pages/effects/motion/PulseScale/PulseScaleApiPage.tsx").then((m) => ({ default: m.PulseScaleApiPage })),
);
const PulseScalePage = lazy(() =>
  import("../pages/effects/motion/PulseScale/PulseScalePage.tsx").then((m) => ({ default: m.PulseScalePage })),
);
const Tilt3DApiPage = lazy(() =>
  import("../pages/effects/motion/Tilt3D/Tilt3DApiPage.tsx").then((m) => ({ default: m.Tilt3DApiPage })),
);
const Tilt3DPage = lazy(() =>
  import("../pages/effects/motion/Tilt3D/Tilt3DPage.tsx").then((m) => ({ default: m.Tilt3DPage })),
);
const VortexApiPage = lazy(() =>
  import("../pages/effects/motion/Vortex/VortexApiPage.tsx").then((m) => ({ default: m.VortexApiPage })),
);
const VortexPage = lazy(() =>
  import("../pages/effects/motion/Vortex/VortexPage.tsx").then((m) => ({ default: m.VortexPage })),
);
const ZoomApiPage = lazy(() =>
  import("../pages/effects/motion/Zoom/ZoomApiPage.tsx").then((m) => ({ default: m.ZoomApiPage })),
);
const ZoomPage = lazy(() =>
  import("../pages/effects/motion/Zoom/ZoomPage.tsx").then((m) => ({ default: m.ZoomPage })),
);
const BlurUnveilApiPage = lazy(() =>
  import("../pages/effects/style/BlurUnveil/BlurUnveilApiPage.tsx").then((m) => ({ default: m.BlurUnveilApiPage })),
);
const BlurUnveilPage = lazy(() =>
  import("../pages/effects/style/BlurUnveil/BlurUnveilPage.tsx").then((m) => ({ default: m.BlurUnveilPage })),
);
const FlickerApiPage = lazy(() =>
  import("../pages/effects/style/Flicker/FlickerApiPage.tsx").then((m) => ({ default: m.FlickerApiPage })),
);
const FlickerPage = lazy(() =>
  import("../pages/effects/style/Flicker/FlickerPage.tsx").then((m) => ({ default: m.FlickerPage })),
);
const GlassmorphismApiPage = lazy(() =>
  import("../pages/effects/style/Glassmorphism/GlassmorphismApiPage.tsx").then((m) => ({ default: m.GlassmorphismApiPage })),
);
const GlassmorphismPage = lazy(() =>
  import("../pages/effects/style/Glassmorphism/GlassmorphismPage.tsx").then((m) => ({ default: m.GlassmorphismPage })),
);
const GlitchApiPage = lazy(() =>
  import("../pages/effects/style/Glitch/GlitchApiPage.tsx").then((m) => ({ default: m.GlitchApiPage })),
);
const GlitchPage = lazy(() =>
  import("../pages/effects/style/Glitch/GlitchPage.tsx").then((m) => ({ default: m.GlitchPage })),
);
const HoloFoilApiPage = lazy(() =>
  import("../pages/effects/style/HoloFoil/HoloFoilApiPage.tsx").then((m) => ({ default: m.HoloFoilApiPage })),
);
const HoloFoilPage = lazy(() =>
  import("../pages/effects/style/HoloFoil/HoloFoilPage.tsx").then((m) => ({ default: m.HoloFoilPage })),
);
const MarqueeApiPage = lazy(() =>
  import("../pages/effects/style/Marquee/MarqueeApiPage.tsx").then((m) => ({ default: m.MarqueeApiPage })),
);
const MarqueePage = lazy(() =>
  import("../pages/effects/style/Marquee/MarqueePage.tsx").then((m) => ({ default: m.MarqueePage })),
);
const NoiseApiPage = lazy(() =>
  import("../pages/effects/style/Noise/NoiseApiPage.tsx").then((m) => ({ default: m.NoiseApiPage })),
);
const NoisePage = lazy(() =>
  import("../pages/effects/style/Noise/NoisePage.tsx").then((m) => ({ default: m.NoisePage })),
);
const ScrambleTextApiPage = lazy(() =>
  import("../pages/effects/style/ScrambleText/ScrambleTextApiPage.tsx").then((m) => ({ default: m.ScrambleTextApiPage })),
);
const ScrambleTextPage = lazy(() =>
  import("../pages/effects/style/ScrambleText/ScrambleTextPage.tsx").then((m) => ({ default: m.ScrambleTextPage })),
);
const GradientBorderApiPage = lazy(() =>
  import("../pages/effects/gradients/GradientBorder/GradientBorderApiPage.tsx").then((m) => ({ default: m.GradientBorderApiPage })),
);
const GradientBorderPage = lazy(() =>
  import("../pages/effects/gradients/GradientBorder/GradientBorderPage.tsx").then((m) => ({ default: m.GradientBorderPage })),
);
const GradientGlossyApiPage = lazy(() =>
  import("../pages/effects/gradients/GradientGlossy/GradientGlossyApiPage.tsx").then((m) => ({ default: m.GradientGlossyApiPage })),
);
const GradientGlossyPage = lazy(() =>
  import("../pages/effects/gradients/GradientGlossy/GradientGlossyPage.tsx").then((m) => ({ default: m.GradientGlossyPage })),
);
const GradientMeshApiPage = lazy(() =>
  import("../pages/effects/gradients/GradientMesh/GradientMeshApiPage.tsx").then((m) => ({ default: m.GradientMeshApiPage })),
);
const GradientMeshPage = lazy(() =>
  import("../pages/effects/gradients/GradientMesh/GradientMeshPage.tsx").then((m) => ({ default: m.GradientMeshPage })),
);
const GradientTextApiPage = lazy(() =>
  import("../pages/effects/gradients/GradientText/GradientTextApiPage.tsx").then((m) => ({ default: m.GradientTextApiPage })),
);
const GradientTextPage = lazy(() =>
  import("../pages/effects/gradients/GradientText/GradientTextPage.tsx").then((m) => ({ default: m.GradientTextPage })),
);
const MeteorsApiPage = lazy(() =>
  import("../pages/effects/particles/Meteors/MeteorsApiPage.tsx").then((m) => ({ default: m.MeteorsApiPage })),
);
const MeteorsPage = lazy(() =>
  import("../pages/effects/particles/Meteors/MeteorsPage.tsx").then((m) => ({ default: m.MeteorsPage })),
);
const ParticleBurstApiPage = lazy(() =>
  import("../pages/effects/particles/ParticleBurst/ParticleBurstApiPage.tsx").then((m) => ({ default: m.ParticleBurstApiPage })),
);
const ParticleBurstPage = lazy(() =>
  import("../pages/effects/particles/ParticleBurst/ParticleBurstPage.tsx").then((m) => ({ default: m.ParticleBurstPage })),
);
const ParticleRainApiPage = lazy(() =>
  import("../pages/effects/particles/ParticleRain/ParticleRainApiPage.tsx").then((m) => ({ default: m.ParticleRainApiPage })),
);
const ParticleRainPage = lazy(() =>
  import("../pages/effects/particles/ParticleRain/ParticleRainPage.tsx").then((m) => ({ default: m.ParticleRainPage })),
);
const RipApiPage = lazy(() =>
  import("../pages/effects/particles/Rip/RipApiPage.tsx").then((m) => ({ default: m.RipApiPage })),
);
const RipPage = lazy(() =>
  import("../pages/effects/particles/Rip/RipPage.tsx").then((m) => ({ default: m.RipPage })),
);
const RipZoneApiPage = lazy(() =>
  import("../pages/effects/particles/RipZone/RipZoneApiPage.tsx").then((m) => ({ default: m.RipZoneApiPage })),
);
const RipZonePage = lazy(() =>
  import("../pages/effects/particles/RipZone/RipZonePage.tsx").then((m) => ({ default: m.RipZonePage })),
);
const RippleApiPage = lazy(() =>
  import("../pages/effects/particles/Ripple/RippleApiPage.tsx").then((m) => ({ default: m.RippleApiPage })),
);
const RipplePage = lazy(() =>
  import("../pages/effects/particles/Ripple/RipplePage.tsx").then((m) => ({ default: m.RipplePage })),
);
const UnlockApiPage = lazy(() =>
  import("../pages/effects/particles/Unlock/UnlockApiPage.tsx").then((m) => ({ default: m.UnlockApiPage })),
);
const UnlockPage = lazy(() =>
  import("../pages/effects/particles/Unlock/UnlockPage.tsx").then((m) => ({ default: m.UnlockPage })),
);

type PageRoute = { path: string; Page: ComponentType };
type ComponentPageRoute = PageRoute & { ApiPage: ComponentType };

const P = "effects" as const;

export const effectsDocsPages: PageRoute[] = [
  { path: `${P}/getting-started`, Page: GettingStartedPage },
  { path: `${P}/foundations/particles`, Page: ParticlesPage },
  { path: `${P}/foundations/particles/api`, Page: ParticlesApiPage },
  { path: `${P}/foundations/duration`, Page: DurationPage },
  { path: `${P}/foundations/easing`, Page: EasingPage },
  { path: `${P}/foundations/intensity`, Page: IntensityPage },
];

export const effectsComponentPages: ComponentPageRoute[] = [
  { path: `${P}/light/glow`, Page: GlowPage, ApiPage: GlowApiPage },
  { path: `${P}/light/spotlight`, Page: SpotlightPage, ApiPage: SpotlightApiPage },
  { path: `${P}/light/border-beam`, Page: BorderBeamPage, ApiPage: BorderBeamApiPage },
  { path: `${P}/light/flash`, Page: FlashPage, ApiPage: FlashApiPage },
  { path: `${P}/motion/tilt-3d`, Page: Tilt3DPage, ApiPage: Tilt3DApiPage },
  { path: `${P}/motion/float`, Page: FloatPage, ApiPage: FloatApiPage },
  { path: `${P}/motion/magnetic`, Page: MagneticPage, ApiPage: MagneticApiPage },
  { path: `${P}/motion/zoom`, Page: ZoomPage, ApiPage: ZoomApiPage },
  { path: `${P}/motion/pulse-scale`, Page: PulseScalePage, ApiPage: PulseScaleApiPage },
  { path: `${P}/motion/vortex`, Page: VortexPage, ApiPage: VortexApiPage },
  { path: `${P}/style/blur-unveil`, Page: BlurUnveilPage, ApiPage: BlurUnveilApiPage },
  { path: `${P}/style/flicker`, Page: FlickerPage, ApiPage: FlickerApiPage },
  { path: `${P}/style/glassmorphism`, Page: GlassmorphismPage, ApiPage: GlassmorphismApiPage },
  { path: `${P}/style/glitch`, Page: GlitchPage, ApiPage: GlitchApiPage },
  { path: `${P}/style/holo-foil`, Page: HoloFoilPage, ApiPage: HoloFoilApiPage },
  { path: `${P}/style/marquee`, Page: MarqueePage, ApiPage: MarqueeApiPage },
  { path: `${P}/style/noise`, Page: NoisePage, ApiPage: NoiseApiPage },
  { path: `${P}/style/scramble-text`, Page: ScrambleTextPage, ApiPage: ScrambleTextApiPage },
  {
    path: `${P}/gradients/gradient-border`,
    Page: GradientBorderPage,
    ApiPage: GradientBorderApiPage,
  },
  {
    path: `${P}/gradients/gradient-glossy`,
    Page: GradientGlossyPage,
    ApiPage: GradientGlossyApiPage,
  },
  { path: `${P}/gradients/gradient-mesh`, Page: GradientMeshPage, ApiPage: GradientMeshApiPage },
  { path: `${P}/gradients/gradient-text`, Page: GradientTextPage, ApiPage: GradientTextApiPage },
  { path: `${P}/particles/meteors`, Page: MeteorsPage, ApiPage: MeteorsApiPage },
  { path: `${P}/particles/particle-burst`, Page: ParticleBurstPage, ApiPage: ParticleBurstApiPage },
  { path: `${P}/particles/particle-rain`, Page: ParticleRainPage, ApiPage: ParticleRainApiPage },
  { path: `${P}/particles/rip`, Page: RipPage, ApiPage: RipApiPage },
  { path: `${P}/particles/rip-zone`, Page: RipZonePage, ApiPage: RipZoneApiPage },
  { path: `${P}/particles/ripple`, Page: RipplePage, ApiPage: RippleApiPage },
  { path: `${P}/particles/unlock`, Page: UnlockPage, ApiPage: UnlockApiPage },
];
