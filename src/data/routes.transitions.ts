/**
 * Gemsitions docs routes under `/transitions/...`.
 * Keep page imports here so system routes stay in `routes.ts`.
 */
import { lazy, type ComponentType } from "react";

const GettingStartedPage = lazy(() =>
  import("../pages/transitions/GettingStartedPage.tsx").then((m) => ({ default: m.GettingStartedPage })),
);
const AnimatedNumberApiPage = lazy(() =>
  import("../pages/transitions/content/AnimatedNumber/AnimatedNumberApiPage.tsx").then((m) => ({ default: m.AnimatedNumberApiPage })),
);
const AnimatedNumberPage = lazy(() =>
  import("../pages/transitions/content/AnimatedNumber/AnimatedNumberPage.tsx").then((m) => ({ default: m.AnimatedNumberPage })),
);
const TextMorphApiPage = lazy(() =>
  import("../pages/transitions/content/TextMorph/TextMorphApiPage.tsx").then((m) => ({ default: m.TextMorphApiPage })),
);
const TextMorphPage = lazy(() =>
  import("../pages/transitions/content/TextMorph/TextMorphPage.tsx").then((m) => ({ default: m.TextMorphPage })),
);
const AutoAnimateContainerApiPage = lazy(() =>
  import("../pages/transitions/morphing-layout/AutoAnimateContainer/AutoAnimateContainerApiPage.tsx").then((m) => ({ default: m.AutoAnimateContainerApiPage })),
);
const AutoAnimateContainerPage = lazy(() =>
  import("../pages/transitions/morphing-layout/AutoAnimateContainer/AutoAnimateContainerPage.tsx").then((m) => ({ default: m.AutoAnimateContainerPage })),
);
const SharedLayoutApiPage = lazy(() =>
  import("../pages/transitions/morphing-layout/SharedLayout/SharedLayoutApiPage.tsx").then((m) => ({ default: m.SharedLayoutApiPage })),
);
const SharedLayoutPage = lazy(() =>
  import("../pages/transitions/morphing-layout/SharedLayout/SharedLayoutPage.tsx").then((m) => ({ default: m.SharedLayoutPage })),
);
const CollapseTransitionApiPage = lazy(() =>
  import("../pages/transitions/mount-unmount/CollapseTransition/CollapseTransitionApiPage.tsx").then((m) => ({ default: m.CollapseTransitionApiPage })),
);
const CollapseTransitionPage = lazy(() =>
  import("../pages/transitions/mount-unmount/CollapseTransition/CollapseTransitionPage.tsx").then((m) => ({ default: m.CollapseTransitionPage })),
);
const FadeTransitionApiPage = lazy(() =>
  import("../pages/transitions/mount-unmount/FadeTransition/FadeTransitionApiPage.tsx").then((m) => ({ default: m.FadeTransitionApiPage })),
);
const FadeTransitionPage = lazy(() =>
  import("../pages/transitions/mount-unmount/FadeTransition/FadeTransitionPage.tsx").then((m) => ({ default: m.FadeTransitionPage })),
);
const ScaleTransitionApiPage = lazy(() =>
  import("../pages/transitions/mount-unmount/ScaleTransition/ScaleTransitionApiPage.tsx").then((m) => ({ default: m.ScaleTransitionApiPage })),
);
const ScaleTransitionPage = lazy(() =>
  import("../pages/transitions/mount-unmount/ScaleTransition/ScaleTransitionPage.tsx").then((m) => ({ default: m.ScaleTransitionPage })),
);
const SlideTransitionApiPage = lazy(() =>
  import("../pages/transitions/mount-unmount/SlideTransition/SlideTransitionApiPage.tsx").then((m) => ({ default: m.SlideTransitionApiPage })),
);
const SlideTransitionPage = lazy(() =>
  import("../pages/transitions/mount-unmount/SlideTransition/SlideTransitionPage.tsx").then((m) => ({ default: m.SlideTransitionPage })),
);
const CrossFadeViewApiPage = lazy(() =>
  import("../pages/transitions/views-layouts/CrossFadeView/CrossFadeViewApiPage.tsx").then((m) => ({ default: m.CrossFadeViewApiPage })),
);
const CrossFadeViewPage = lazy(() =>
  import("../pages/transitions/views-layouts/CrossFadeView/CrossFadeViewPage.tsx").then((m) => ({ default: m.CrossFadeViewPage })),
);
const PushStackApiPage = lazy(() =>
  import("../pages/transitions/views-layouts/PushStack/PushStackApiPage.tsx").then((m) => ({ default: m.PushStackApiPage })),
);
const PushStackPage = lazy(() =>
  import("../pages/transitions/views-layouts/PushStack/PushStackPage.tsx").then((m) => ({ default: m.PushStackPage })),
);
const ViewTransitionApiPage = lazy(() =>
  import("../pages/transitions/views-layouts/ViewTransition/ViewTransitionApiPage.tsx").then((m) => ({ default: m.ViewTransitionApiPage })),
);
const ViewTransitionPage = lazy(() =>
  import("../pages/transitions/views-layouts/ViewTransition/ViewTransitionPage.tsx").then((m) => ({ default: m.ViewTransitionPage })),
);
const FlipListApiPage = lazy(() =>
  import("../pages/transitions/lists-sequences/FlipList/FlipListApiPage.tsx").then((m) => ({ default: m.FlipListApiPage })),
);
const FlipListPage = lazy(() =>
  import("../pages/transitions/lists-sequences/FlipList/FlipListPage.tsx").then((m) => ({ default: m.FlipListPage })),
);
const StaggerGroupApiPage = lazy(() =>
  import("../pages/transitions/lists-sequences/StaggerGroup/StaggerGroupApiPage.tsx").then((m) => ({ default: m.StaggerGroupApiPage })),
);
const StaggerGroupPage = lazy(() =>
  import("../pages/transitions/lists-sequences/StaggerGroup/StaggerGroupPage.tsx").then((m) => ({ default: m.StaggerGroupPage })),
);
const SwipeToDismissApiPage = lazy(() =>
  import("../pages/transitions/lists-sequences/SwipeToDismiss/SwipeToDismissApiPage.tsx").then((m) => ({ default: m.SwipeToDismissApiPage })),
);
const SwipeToDismissPage = lazy(() =>
  import("../pages/transitions/lists-sequences/SwipeToDismiss/SwipeToDismissPage.tsx").then((m) => ({ default: m.SwipeToDismissPage })),
);

type PageRoute = { path: string; Page: ComponentType };
type ComponentPageRoute = PageRoute & { ApiPage: ComponentType };

const P = "transitions" as const;

export const transitionsDocsPages: PageRoute[] = [
  { path: `${P}/getting-started`, Page: GettingStartedPage },
];

export const transitionsComponentPages: ComponentPageRoute[] = [
  {
    path: `${P}/content/animated-number`,
    Page: AnimatedNumberPage,
    ApiPage: AnimatedNumberApiPage,
  },
  { path: `${P}/content/text-morph`, Page: TextMorphPage, ApiPage: TextMorphApiPage },
  {
    path: `${P}/morphing-layout/auto-animate-container`,
    Page: AutoAnimateContainerPage,
    ApiPage: AutoAnimateContainerApiPage,
  },
  {
    path: `${P}/morphing-layout/shared-layout`,
    Page: SharedLayoutPage,
    ApiPage: SharedLayoutApiPage,
  },
  {
    path: `${P}/mount-unmount/collapse-transition`,
    Page: CollapseTransitionPage,
    ApiPage: CollapseTransitionApiPage,
  },
  {
    path: `${P}/mount-unmount/fade-transition`,
    Page: FadeTransitionPage,
    ApiPage: FadeTransitionApiPage,
  },
  {
    path: `${P}/mount-unmount/scale-transition`,
    Page: ScaleTransitionPage,
    ApiPage: ScaleTransitionApiPage,
  },
  {
    path: `${P}/mount-unmount/slide-transition`,
    Page: SlideTransitionPage,
    ApiPage: SlideTransitionApiPage,
  },
  {
    path: `${P}/views-layouts/cross-fade-view`,
    Page: CrossFadeViewPage,
    ApiPage: CrossFadeViewApiPage,
  },
  {
    path: `${P}/views-layouts/push-stack`,
    Page: PushStackPage,
    ApiPage: PushStackApiPage,
  },
  {
    path: `${P}/views-layouts/view-transition`,
    Page: ViewTransitionPage,
    ApiPage: ViewTransitionApiPage,
  },
  {
    path: `${P}/lists-sequences/flip-list`,
    Page: FlipListPage,
    ApiPage: FlipListApiPage,
  },
  {
    path: `${P}/lists-sequences/stagger-group`,
    Page: StaggerGroupPage,
    ApiPage: StaggerGroupApiPage,
  },
  {
    path: `${P}/lists-sequences/swipe-to-dismiss`,
    Page: SwipeToDismissPage,
    ApiPage: SwipeToDismissApiPage,
  },
];
