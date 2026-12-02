/**
 * Gem System docs routes under `/system/...`.
 * Keep page imports here so effects/transitions stay in their own modules.
 */
import { lazy, type ComponentType } from "react";

const GettingStartedPage = lazy(() =>
  import("../pages/system/GettingStartedPage.tsx").then((m) => ({ default: m.GettingStartedPage })),
);
const OverrideStylesPage = lazy(() =>
  import("../pages/system/override-styles/OverrideStylesPage.tsx").then((m) => ({ default: m.OverrideStylesPage })),
);
const TailwindOverridesPage = lazy(() =>
  import("../pages/system/override-styles/tailwind/TailwindOverridesPage.tsx").then((m) => ({ default: m.TailwindOverridesPage })),
);
const CvaOverridesPage = lazy(() =>
  import("../pages/system/override-styles/cva/CvaOverridesPage.tsx").then((m) => ({ default: m.CvaOverridesPage })),
);
const CssVariablesPage = lazy(() =>
  import("../pages/system/override-styles/css-variables/CssVariablesPage.tsx").then((m) => ({ default: m.CssVariablesPage })),
);
const TypographyPage = lazy(() =>
  import("../pages/system/foundations/typography/TypographyPage.tsx").then((m) => ({ default: m.TypographyPage })),
);
const TokensPage = lazy(() =>
  import("../pages/system/foundations/tokens/TokensPage.tsx").then((m) => ({ default: m.TokensPage })),
);
const IconsPage = lazy(() =>
  import("../pages/system/foundations/icons/IconsPage.tsx").then((m) => ({ default: m.IconsPage })),
);
const RadiiPage = lazy(() =>
  import("../pages/system/foundations/radii/RadiiPage.tsx").then((m) => ({ default: m.RadiiPage })),
);
const ShadowsPage = lazy(() =>
  import("../pages/system/foundations/shadows/ShadowsPage.tsx").then((m) => ({ default: m.ShadowsPage })),
);
const SpacingPage = lazy(() =>
  import("../pages/system/foundations/spacing/SpacingPage.tsx").then((m) => ({ default: m.SpacingPage })),
);
const ButtonPage = lazy(() =>
  import("../pages/system/components/Button/ButtonPage.tsx").then((m) => ({ default: m.ButtonPage })),
);
const ButtonApiPage = lazy(() =>
  import("../pages/system/components/Button/ButtonApiPage.tsx").then((m) => ({ default: m.ButtonApiPage })),
);
const CheckboxPage = lazy(() =>
  import("../pages/system/components/Checkbox/CheckboxPage.tsx").then((m) => ({ default: m.CheckboxPage })),
);
const CheckboxApiPage = lazy(() =>
  import("../pages/system/components/Checkbox/CheckboxApiPage.tsx").then((m) => ({ default: m.CheckboxApiPage })),
);
const ComboboxPage = lazy(() =>
  import("../pages/system/components/Combobox/ComboboxPage.tsx").then((m) => ({ default: m.ComboboxPage })),
);
const ComboboxApiPage = lazy(() =>
  import("../pages/system/components/Combobox/ComboboxApiPage.tsx").then((m) => ({ default: m.ComboboxApiPage })),
);
const DatePickerPage = lazy(() =>
  import("../pages/system/components/DatePicker/DatePickerPage.tsx").then((m) => ({ default: m.DatePickerPage })),
);
const DatePickerApiPage = lazy(() =>
  import("../pages/system/components/DatePicker/DatePickerApiPage.tsx").then((m) => ({ default: m.DatePickerApiPage })),
);
const FileUploaderPage = lazy(() =>
  import("../pages/system/components/FileUploader/FileUploaderPage.tsx").then((m) => ({ default: m.FileUploaderPage })),
);
const FileUploaderApiPage = lazy(() =>
  import("../pages/system/components/FileUploader/FileUploaderApiPage.tsx").then((m) => ({ default: m.FileUploaderApiPage })),
);
const InputMaskPage = lazy(() =>
  import("../pages/system/components/InputMask/InputMaskPage.tsx").then((m) => ({ default: m.InputMaskPage })),
);
const InputMaskApiPage = lazy(() =>
  import("../pages/system/components/InputMask/InputMaskApiPage.tsx").then((m) => ({ default: m.InputMaskApiPage })),
);
const InputNumberPage = lazy(() =>
  import("../pages/system/components/InputNumber/InputNumberPage.tsx").then((m) => ({ default: m.InputNumberPage })),
);
const InputNumberApiPage = lazy(() =>
  import("../pages/system/components/InputNumber/InputNumberApiPage.tsx").then((m) => ({ default: m.InputNumberApiPage })),
);
const InputPasswordPage = lazy(() =>
  import("../pages/system/components/InputPassword/InputPasswordPage.tsx").then((m) => ({ default: m.InputPasswordPage })),
);
const InputPasswordApiPage = lazy(() =>
  import("../pages/system/components/InputPassword/InputPasswordApiPage.tsx").then((m) => ({ default: m.InputPasswordApiPage })),
);
const InputSearchPage = lazy(() =>
  import("../pages/system/components/InputSearch/InputSearchPage.tsx").then((m) => ({ default: m.InputSearchPage })),
);
const InputSearchApiPage = lazy(() =>
  import("../pages/system/components/InputSearch/InputSearchApiPage.tsx").then((m) => ({ default: m.InputSearchApiPage })),
);
const InputTextPage = lazy(() =>
  import("../pages/system/components/InputText/InputTextPage.tsx").then((m) => ({ default: m.InputTextPage })),
);
const InputTextApiPage = lazy(() =>
  import("../pages/system/components/InputText/InputTextApiPage.tsx").then((m) => ({ default: m.InputTextApiPage })),
);
const OtpInputPage = lazy(() =>
  import("../pages/system/components/OtpInput/OtpInputPage.tsx").then((m) => ({ default: m.OtpInputPage })),
);
const OtpInputApiPage = lazy(() =>
  import("../pages/system/components/OtpInput/OtpInputApiPage.tsx").then((m) => ({ default: m.OtpInputApiPage })),
);
const RadioPage = lazy(() =>
  import("../pages/system/components/Radio/RadioPage.tsx").then((m) => ({ default: m.RadioPage })),
);
const RadioApiPage = lazy(() =>
  import("../pages/system/components/Radio/RadioApiPage.tsx").then((m) => ({ default: m.RadioApiPage })),
);
const RadioGroupPage = lazy(() =>
  import("../pages/system/components/RadioGroup/RadioGroupPage.tsx").then((m) => ({ default: m.RadioGroupPage })),
);
const RadioGroupApiPage = lazy(() =>
  import("../pages/system/components/RadioGroup/RadioGroupApiPage.tsx").then((m) => ({ default: m.RadioGroupApiPage })),
);
const SelectPage = lazy(() =>
  import("../pages/system/components/Select/SelectPage.tsx").then((m) => ({ default: m.SelectPage })),
);
const SelectApiPage = lazy(() =>
  import("../pages/system/components/Select/SelectApiPage.tsx").then((m) => ({ default: m.SelectApiPage })),
);
const SliderPage = lazy(() =>
  import("../pages/system/components/Slider/SliderPage.tsx").then((m) => ({ default: m.SliderPage })),
);
const SliderApiPage = lazy(() =>
  import("../pages/system/components/Slider/SliderApiPage.tsx").then((m) => ({ default: m.SliderApiPage })),
);
const SwitchPage = lazy(() =>
  import("../pages/system/components/Switch/SwitchPage.tsx").then((m) => ({ default: m.SwitchPage })),
);
const SwitchApiPage = lazy(() =>
  import("../pages/system/components/Switch/SwitchApiPage.tsx").then((m) => ({ default: m.SwitchApiPage })),
);
const TextareaPage = lazy(() =>
  import("../pages/system/components/Textarea/TextareaPage.tsx").then((m) => ({ default: m.TextareaPage })),
);
const TextareaApiPage = lazy(() =>
  import("../pages/system/components/Textarea/TextareaApiPage.tsx").then((m) => ({ default: m.TextareaApiPage })),
);
const TooltipPage = lazy(() =>
  import("../pages/system/components/Tooltip/TooltipPage.tsx").then((m) => ({ default: m.TooltipPage })),
);
const TooltipApiPage = lazy(() =>
  import("../pages/system/components/Tooltip/TooltipApiPage.tsx").then((m) => ({ default: m.TooltipApiPage })),
);
const ContainerPage = lazy(() =>
  import("../pages/system/layout/Container/ContainerPage.tsx").then((m) => ({ default: m.ContainerPage })),
);
const ContainerApiPage = lazy(() =>
  import("../pages/system/layout/Container/ContainerApiPage.tsx").then((m) => ({ default: m.ContainerApiPage })),
);
const GridPage = lazy(() =>
  import("../pages/system/layout/Grid/GridPage.tsx").then((m) => ({ default: m.GridPage })),
);
const GridApiPage = lazy(() =>
  import("../pages/system/layout/Grid/GridApiPage.tsx").then((m) => ({ default: m.GridApiPage })),
);
const FlexPage = lazy(() =>
  import("../pages/system/layout/Flex/FlexPage.tsx").then((m) => ({ default: m.FlexPage })),
);
const FlexApiPage = lazy(() =>
  import("../pages/system/layout/Flex/FlexApiPage.tsx").then((m) => ({ default: m.FlexApiPage })),
);
const AspectRatioPage = lazy(() =>
  import("../pages/system/layout/AspectRatio/AspectRatioPage.tsx").then((m) => ({ default: m.AspectRatioPage })),
);
const AspectRatioApiPage = lazy(() =>
  import("../pages/system/layout/AspectRatio/AspectRatioApiPage.tsx").then((m) => ({ default: m.AspectRatioApiPage })),
);
const ResizablePanelsPage = lazy(() =>
  import("../pages/system/layout/ResizablePanels/ResizablePanelsPage.tsx").then((m) => ({ default: m.ResizablePanelsPage })),
);
const ResizablePanelsApiPage = lazy(() =>
  import("../pages/system/layout/ResizablePanels/ResizablePanelsApiPage.tsx").then((m) => ({ default: m.ResizablePanelsApiPage })),
);
const ScrollAreaPage = lazy(() =>
  import("../pages/system/layout/ScrollArea/ScrollAreaPage.tsx").then((m) => ({ default: m.ScrollAreaPage })),
);
const ScrollAreaApiPage = lazy(() =>
  import("../pages/system/layout/ScrollArea/ScrollAreaApiPage.tsx").then((m) => ({ default: m.ScrollAreaApiPage })),
);
const NavbarPage = lazy(() =>
  import("../pages/system/navigation/Navbar/NavbarPage.tsx").then((m) => ({ default: m.NavbarPage })),
);
const NavbarApiPage = lazy(() =>
  import("../pages/system/navigation/Navbar/NavbarApiPage.tsx").then((m) => ({ default: m.NavbarApiPage })),
);
const SidebarPage = lazy(() =>
  import("../pages/system/navigation/Sidebar/SidebarPage.tsx").then((m) => ({ default: m.SidebarPage })),
);
const SidebarApiPage = lazy(() =>
  import("../pages/system/navigation/Sidebar/SidebarApiPage.tsx").then((m) => ({ default: m.SidebarApiPage })),
);
const BreadcrumbsPage = lazy(() =>
  import("../pages/system/navigation/Breadcrumbs/BreadcrumbsPage.tsx").then((m) => ({ default: m.BreadcrumbsPage })),
);
const BreadcrumbsApiPage = lazy(() =>
  import("../pages/system/navigation/Breadcrumbs/BreadcrumbsApiPage.tsx").then((m) => ({ default: m.BreadcrumbsApiPage })),
);
const TabsPage = lazy(() =>
  import("../pages/system/navigation/Tabs/TabsPage.tsx").then((m) => ({ default: m.TabsPage })),
);
const TabsApiPage = lazy(() =>
  import("../pages/system/navigation/Tabs/TabsApiPage.tsx").then((m) => ({ default: m.TabsApiPage })),
);
const PaginationPage = lazy(() =>
  import("../pages/system/navigation/Pagination/PaginationPage.tsx").then((m) => ({ default: m.PaginationPage })),
);
const PaginationApiPage = lazy(() =>
  import("../pages/system/navigation/Pagination/PaginationApiPage.tsx").then((m) => ({ default: m.PaginationApiPage })),
);
const LinkPage = lazy(() =>
  import("../pages/system/navigation/Link/LinkPage.tsx").then((m) => ({ default: m.LinkPage })),
);
const LinkApiPage = lazy(() =>
  import("../pages/system/navigation/Link/LinkApiPage.tsx").then((m) => ({ default: m.LinkApiPage })),
);
const DropdownMenuPage = lazy(() =>
  import("../pages/system/navigation/DropdownMenu/DropdownMenuPage.tsx").then((m) => ({ default: m.DropdownMenuPage })),
);
const DropdownMenuApiPage = lazy(() =>
  import("../pages/system/navigation/DropdownMenu/DropdownMenuApiPage.tsx").then((m) => ({ default: m.DropdownMenuApiPage })),
);
const BlockUiPage = lazy(() =>
  import("../pages/system/navigation/BlockUi/BlockUiPage.tsx").then((m) => ({ default: m.BlockUiPage })),
);
const BlockUiApiPage = lazy(() =>
  import("../pages/system/navigation/BlockUi/BlockUiApiPage.tsx").then((m) => ({ default: m.BlockUiApiPage })),
);
const CommandPalettePage = lazy(() =>
  import("../pages/system/navigation/CommandPalette/CommandPalettePage.tsx").then((m) => ({ default: m.CommandPalettePage })),
);
const CommandPaletteApiPage = lazy(() =>
  import("../pages/system/navigation/CommandPalette/CommandPaletteApiPage.tsx").then((m) => ({ default: m.CommandPaletteApiPage })),
);
const ContextMenuPage = lazy(() =>
  import("../pages/system/navigation/ContextMenu/ContextMenuPage.tsx").then((m) => ({ default: m.ContextMenuPage })),
);
const ContextMenuApiPage = lazy(() =>
  import("../pages/system/navigation/ContextMenu/ContextMenuApiPage.tsx").then((m) => ({ default: m.ContextMenuApiPage })),
);
const FabPage = lazy(() =>
  import("../pages/system/navigation/Fab/FabPage.tsx").then((m) => ({ default: m.FabPage })),
);
const FabApiPage = lazy(() =>
  import("../pages/system/navigation/Fab/FabApiPage.tsx").then((m) => ({ default: m.FabApiPage })),
);
const StepperPage = lazy(() =>
  import("../pages/system/navigation/Stepper/StepperPage.tsx").then((m) => ({ default: m.StepperPage })),
);
const StepperApiPage = lazy(() =>
  import("../pages/system/navigation/Stepper/StepperApiPage.tsx").then((m) => ({ default: m.StepperApiPage })),
);
const ModalPage = lazy(() =>
  import("../pages/system/feedback/Modal/ModalPage.tsx").then((m) => ({ default: m.ModalPage })),
);
const ModalApiPage = lazy(() =>
  import("../pages/system/feedback/Modal/ModalApiPage.tsx").then((m) => ({ default: m.ModalApiPage })),
);
const DrawerPage = lazy(() =>
  import("../pages/system/feedback/Drawer/DrawerPage.tsx").then((m) => ({ default: m.DrawerPage })),
);
const DrawerApiPage = lazy(() =>
  import("../pages/system/feedback/Drawer/DrawerApiPage.tsx").then((m) => ({ default: m.DrawerApiPage })),
);
const AlertPage = lazy(() =>
  import("../pages/system/feedback/Alert/AlertPage.tsx").then((m) => ({ default: m.AlertPage })),
);
const AlertApiPage = lazy(() =>
  import("../pages/system/feedback/Alert/AlertApiPage.tsx").then((m) => ({ default: m.AlertApiPage })),
);
const BadgePage = lazy(() =>
  import("../pages/system/feedback/Badge/BadgePage.tsx").then((m) => ({ default: m.BadgePage })),
);
const BadgeApiPage = lazy(() =>
  import("../pages/system/feedback/Badge/BadgeApiPage.tsx").then((m) => ({ default: m.BadgeApiPage })),
);
const CopyToClipboardPage = lazy(() =>
  import("../pages/system/feedback/CopyToClipboard/CopyToClipboardPage.tsx").then((m) => ({ default: m.CopyToClipboardPage })),
);
const CopyToClipboardApiPage = lazy(() =>
  import("../pages/system/feedback/CopyToClipboard/CopyToClipboardApiPage.tsx").then((m) => ({ default: m.CopyToClipboardApiPage })),
);
const PopconfirmPage = lazy(() =>
  import("../pages/system/feedback/Popconfirm/PopconfirmPage.tsx").then((m) => ({ default: m.PopconfirmPage })),
);
const PopconfirmApiPage = lazy(() =>
  import("../pages/system/feedback/Popconfirm/PopconfirmApiPage.tsx").then((m) => ({ default: m.PopconfirmApiPage })),
);
const ProgressBarPage = lazy(() =>
  import("../pages/system/feedback/ProgressBar/ProgressBarPage.tsx").then((m) => ({ default: m.ProgressBarPage })),
);
const ProgressBarApiPage = lazy(() =>
  import("../pages/system/feedback/ProgressBar/ProgressBarApiPage.tsx").then((m) => ({ default: m.ProgressBarApiPage })),
);
const SkeletonPage = lazy(() =>
  import("../pages/system/feedback/Skeleton/SkeletonPage.tsx").then((m) => ({ default: m.SkeletonPage })),
);
const SkeletonApiPage = lazy(() =>
  import("../pages/system/feedback/Skeleton/SkeletonApiPage.tsx").then((m) => ({ default: m.SkeletonApiPage })),
);
const SpinnerPage = lazy(() =>
  import("../pages/system/feedback/Spinner/SpinnerPage.tsx").then((m) => ({ default: m.SpinnerPage })),
);
const SpinnerApiPage = lazy(() =>
  import("../pages/system/feedback/Spinner/SpinnerApiPage.tsx").then((m) => ({ default: m.SpinnerApiPage })),
);
const ToastPage = lazy(() =>
  import("../pages/system/feedback/Toast/ToastPage.tsx").then((m) => ({ default: m.ToastPage })),
);
const ToastApiPage = lazy(() =>
  import("../pages/system/feedback/Toast/ToastApiPage.tsx").then((m) => ({ default: m.ToastApiPage })),
);
const CardPage = lazy(() =>
  import("../pages/system/data-display/Card/CardPage.tsx").then((m) => ({ default: m.CardPage })),
);
const CardApiPage = lazy(() =>
  import("../pages/system/data-display/Card/CardApiPage.tsx").then((m) => ({ default: m.CardApiPage })),
);
const AccordionPage = lazy(() =>
  import("../pages/system/data-display/Accordion/AccordionPage.tsx").then((m) => ({ default: m.AccordionPage })),
);
const AccordionApiPage = lazy(() =>
  import("../pages/system/data-display/Accordion/AccordionApiPage.tsx").then((m) => ({ default: m.AccordionApiPage })),
);
const AvatarPage = lazy(() =>
  import("../pages/system/data-display/Avatar/AvatarPage.tsx").then((m) => ({ default: m.AvatarPage })),
);
const AvatarApiPage = lazy(() =>
  import("../pages/system/data-display/Avatar/AvatarApiPage.tsx").then((m) => ({ default: m.AvatarApiPage })),
);
const DividerPage = lazy(() =>
  import("../pages/system/data-display/Divider/DividerPage.tsx").then((m) => ({ default: m.DividerPage })),
);
const DividerApiPage = lazy(() =>
  import("../pages/system/data-display/Divider/DividerApiPage.tsx").then((m) => ({ default: m.DividerApiPage })),
);
const EmptyStatePage = lazy(() =>
  import("../pages/system/data-display/EmptyState/EmptyStatePage.tsx").then((m) => ({ default: m.EmptyStatePage })),
);
const EmptyStateApiPage = lazy(() =>
  import("../pages/system/data-display/EmptyState/EmptyStateApiPage.tsx").then((m) => ({ default: m.EmptyStateApiPage })),
);
const IndicatorPage = lazy(() =>
  import("../pages/system/data-display/Indicator/IndicatorPage.tsx").then((m) => ({ default: m.IndicatorPage })),
);
const IndicatorApiPage = lazy(() =>
  import("../pages/system/data-display/Indicator/IndicatorApiPage.tsx").then((m) => ({ default: m.IndicatorApiPage })),
);
const ListPage = lazy(() =>
  import("../pages/system/data-display/List/ListPage.tsx").then((m) => ({ default: m.ListPage })),
);
const ListApiPage = lazy(() =>
  import("../pages/system/data-display/List/ListApiPage.tsx").then((m) => ({ default: m.ListApiPage })),
);
const PropertyListPage = lazy(() =>
  import("../pages/system/data-display/PropertyList/PropertyListPage.tsx").then((m) => ({ default: m.PropertyListPage })),
);
const PropertyListApiPage = lazy(() =>
  import("../pages/system/data-display/PropertyList/PropertyListApiPage.tsx").then((m) => ({ default: m.PropertyListApiPage })),
);
const ShinePage = lazy(() =>
  import("../pages/system/data-display/Shine/ShinePage.tsx").then((m) => ({ default: m.ShinePage })),
);
const ShineApiPage = lazy(() =>
  import("../pages/system/data-display/Shine/ShineApiPage.tsx").then((m) => ({ default: m.ShineApiPage })),
);
const StatisticCardPage = lazy(() =>
  import("../pages/system/data-display/StatisticCard/StatisticCardPage.tsx").then((m) => ({ default: m.StatisticCardPage })),
);
const StatisticCardApiPage = lazy(() =>
  import("../pages/system/data-display/StatisticCard/StatisticCardApiPage.tsx").then((m) => ({ default: m.StatisticCardApiPage })),
);
const TablePage = lazy(() =>
  import("../pages/system/data-display/Table/TablePage.tsx").then((m) => ({ default: m.TablePage })),
);
const TableApiPage = lazy(() =>
  import("../pages/system/data-display/Table/TableApiPage.tsx").then((m) => ({ default: m.TableApiPage })),
);
const TimelinePage = lazy(() =>
  import("../pages/system/data-display/Timeline/TimelinePage.tsx").then((m) => ({ default: m.TimelinePage })),
);
const TimelineApiPage = lazy(() =>
  import("../pages/system/data-display/Timeline/TimelineApiPage.tsx").then((m) => ({ default: m.TimelineApiPage })),
);
const TransitionPage = lazy(() =>
  import("../pages/system/data-display/Transition/TransitionPage.tsx").then((m) => ({ default: m.TransitionPage })),
);
const TransitionApiPage = lazy(() =>
  import("../pages/system/data-display/Transition/TransitionApiPage.tsx").then((m) => ({ default: m.TransitionApiPage })),
);
const TreeViewPage = lazy(() =>
  import("../pages/system/data-display/TreeView/TreeViewPage.tsx").then((m) => ({ default: m.TreeViewPage })),
);
const TreeViewApiPage = lazy(() =>
  import("../pages/system/data-display/TreeView/TreeViewApiPage.tsx").then((m) => ({ default: m.TreeViewApiPage })),
);

type PageRoute = { path: string; Page: ComponentType };
type ComponentPageRoute = PageRoute & { ApiPage: ComponentType };

const P = "system" as const;

export const systemDocsPages: PageRoute[] = [
  { path: `${P}/getting-started`, Page: GettingStartedPage },
  { path: `${P}/override-styles`, Page: OverrideStylesPage },
  { path: `${P}/override-styles/tailwind`, Page: TailwindOverridesPage },
  { path: `${P}/override-styles/cva`, Page: CvaOverridesPage },
  { path: `${P}/override-styles/css-variables`, Page: CssVariablesPage },
  { path: `${P}/foundations/typography`, Page: TypographyPage },
  { path: `${P}/foundations/tokens`, Page: TokensPage },
  { path: `${P}/foundations/icons`, Page: IconsPage },
  { path: `${P}/foundations/radii`, Page: RadiiPage },
  { path: `${P}/foundations/shadows`, Page: ShadowsPage },
  { path: `${P}/foundations/spacing`, Page: SpacingPage },
];

export const systemComponentPages: ComponentPageRoute[] = [
  { path: "system/components/button", Page: ButtonPage, ApiPage: ButtonApiPage },
  { path: "system/components/checkbox", Page: CheckboxPage, ApiPage: CheckboxApiPage },
  { path: "system/components/combobox", Page: ComboboxPage, ApiPage: ComboboxApiPage },
  { path: "system/components/date-picker", Page: DatePickerPage, ApiPage: DatePickerApiPage },
  { path: "system/components/file-uploader", Page: FileUploaderPage, ApiPage: FileUploaderApiPage },
  { path: "system/components/input-mask", Page: InputMaskPage, ApiPage: InputMaskApiPage },
  { path: "system/components/input-number", Page: InputNumberPage, ApiPage: InputNumberApiPage },
  {
    path: "system/components/input-password",
    Page: InputPasswordPage,
    ApiPage: InputPasswordApiPage,
  },
  { path: "system/components/input-search", Page: InputSearchPage, ApiPage: InputSearchApiPage },
  { path: "system/components/input-text", Page: InputTextPage, ApiPage: InputTextApiPage },
  { path: "system/components/otp-input", Page: OtpInputPage, ApiPage: OtpInputApiPage },
  { path: "system/components/radio", Page: RadioPage, ApiPage: RadioApiPage },
  { path: "system/components/radio-group", Page: RadioGroupPage, ApiPage: RadioGroupApiPage },
  { path: "system/components/select", Page: SelectPage, ApiPage: SelectApiPage },
  { path: "system/components/slider", Page: SliderPage, ApiPage: SliderApiPage },
  { path: "system/components/switch", Page: SwitchPage, ApiPage: SwitchApiPage },
  { path: "system/components/textarea", Page: TextareaPage, ApiPage: TextareaApiPage },
  { path: "system/components/tooltip", Page: TooltipPage, ApiPage: TooltipApiPage },
  { path: "system/layout/container", Page: ContainerPage, ApiPage: ContainerApiPage },
  { path: "system/layout/grid", Page: GridPage, ApiPage: GridApiPage },
  { path: "system/layout/flex", Page: FlexPage, ApiPage: FlexApiPage },
  { path: "system/layout/aspect-ratio", Page: AspectRatioPage, ApiPage: AspectRatioApiPage },
  {
    path: "system/layout/resizable-panels",
    Page: ResizablePanelsPage,
    ApiPage: ResizablePanelsApiPage,
  },
  { path: "system/layout/scroll-area", Page: ScrollAreaPage, ApiPage: ScrollAreaApiPage },
  { path: "system/navigation/navbar", Page: NavbarPage, ApiPage: NavbarApiPage },
  { path: "system/navigation/sidebar", Page: SidebarPage, ApiPage: SidebarApiPage },
  { path: "system/navigation/breadcrumbs", Page: BreadcrumbsPage, ApiPage: BreadcrumbsApiPage },
  { path: "system/navigation/tabs", Page: TabsPage, ApiPage: TabsApiPage },
  { path: "system/navigation/pagination", Page: PaginationPage, ApiPage: PaginationApiPage },
  { path: "system/navigation/link", Page: LinkPage, ApiPage: LinkApiPage },
  { path: "system/navigation/dropdown-menu", Page: DropdownMenuPage, ApiPage: DropdownMenuApiPage },
  { path: "system/navigation/block-ui", Page: BlockUiPage, ApiPage: BlockUiApiPage },
  {
    path: "system/navigation/command-palette",
    Page: CommandPalettePage,
    ApiPage: CommandPaletteApiPage,
  },
  { path: "system/navigation/context-menu", Page: ContextMenuPage, ApiPage: ContextMenuApiPage },
  { path: "system/navigation/fab", Page: FabPage, ApiPage: FabApiPage },
  { path: "system/navigation/stepper", Page: StepperPage, ApiPage: StepperApiPage },
  { path: "system/feedback/modal", Page: ModalPage, ApiPage: ModalApiPage },
  { path: "system/feedback/drawer", Page: DrawerPage, ApiPage: DrawerApiPage },
  { path: "system/feedback/alert", Page: AlertPage, ApiPage: AlertApiPage },
  { path: "system/feedback/badge", Page: BadgePage, ApiPage: BadgeApiPage },
  {
    path: "system/feedback/copy-to-clipboard",
    Page: CopyToClipboardPage,
    ApiPage: CopyToClipboardApiPage,
  },
  { path: "system/feedback/popconfirm", Page: PopconfirmPage, ApiPage: PopconfirmApiPage },
  { path: "system/feedback/progress-bar", Page: ProgressBarPage, ApiPage: ProgressBarApiPage },
  { path: "system/feedback/skeleton", Page: SkeletonPage, ApiPage: SkeletonApiPage },
  { path: "system/feedback/spinner", Page: SpinnerPage, ApiPage: SpinnerApiPage },
  { path: "system/feedback/toast", Page: ToastPage, ApiPage: ToastApiPage },
  { path: "system/data-display/card", Page: CardPage, ApiPage: CardApiPage },
  { path: "system/data-display/accordion", Page: AccordionPage, ApiPage: AccordionApiPage },
  { path: "system/data-display/avatar", Page: AvatarPage, ApiPage: AvatarApiPage },
  { path: "system/data-display/divider", Page: DividerPage, ApiPage: DividerApiPage },
  { path: "system/data-display/empty-state", Page: EmptyStatePage, ApiPage: EmptyStateApiPage },
  { path: "system/data-display/indicator", Page: IndicatorPage, ApiPage: IndicatorApiPage },
  { path: "system/data-display/list", Page: ListPage, ApiPage: ListApiPage },
  {
    path: "system/data-display/property-list",
    Page: PropertyListPage,
    ApiPage: PropertyListApiPage,
  },
  { path: "system/data-display/shine", Page: ShinePage, ApiPage: ShineApiPage },
  {
    path: "system/data-display/statistic-card",
    Page: StatisticCardPage,
    ApiPage: StatisticCardApiPage,
  },
  { path: "system/data-display/table", Page: TablePage, ApiPage: TableApiPage },
  { path: "system/data-display/timeline", Page: TimelinePage, ApiPage: TimelineApiPage },
  { path: "system/data-display/transition", Page: TransitionPage, ApiPage: TransitionApiPage },
  { path: "system/data-display/tree-view", Page: TreeViewPage, ApiPage: TreeViewApiPage },
];
