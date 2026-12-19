"use client";

import * as React from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/accordion/accordion";
import { Alert } from "../components/alert/alert";
import { AlertBody } from "../components/alert/alert-body";
import { AlertControls } from "../components/alert/alert-controls";
import { AlertHeader } from "../components/alert/alert-header";
import { AlertIcon } from "../components/alert/alert-icon";
import { AspectRatio } from "../components/aspect-ratio/aspect-ratio";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "../components/attachment/attachment";
import { Avatar } from "../components/avatar/avatar";
import { AvatarBadge } from "../components/avatar/avatar-badge";
import { AvatarFallback } from "../components/avatar/avatar-fallback";
import { AvatarFrame } from "../components/avatar/avatar-frame";
import { AvatarGroup } from "../components/avatar/avatar-group";
import { AvatarGroupCount } from "../components/avatar/avatar-group-count";
import { AvatarImage } from "../components/avatar/avatar-image";
import { AvatarOverlay } from "../components/avatar/avatar-overlay";
import { Badge } from "../components/badge/badge";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../components/breadcrumb/breadcrumb";
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "../components/bubble/bubble";
import { Button } from "../components/button/button";
import { ButtonGroup } from "../components/button-group/button-group";
import { ButtonGroupSeparator } from "../components/button-group/button-group-separator";
import { ButtonGroupText } from "../components/button-group/button-group-text";
import { Card } from "../components/card/card";
import { CardAction } from "../components/card/card-action";
import { CardContent } from "../components/card/card-content";
import { CardDescription } from "../components/card/card-description";
import { CardFooter } from "../components/card/card-footer";
import { CardHeader } from "../components/card/card-header";
import { CardTitle } from "../components/card/card-title";
import { CardGroup } from "../components/card-group/card-group";
import { Checkbox } from "../components/checkbox/checkbox";
import { CodeBlock } from "../components/code-block/code-block";
import { CodeBlockActions } from "../components/code-block/code-block-actions";
import { CodeBlockContent } from "../components/code-block/code-block-content";
import { CodeBlockCopyButton } from "../components/code-block/code-block-copy-button";
import { CodeBlockFooter } from "../components/code-block/code-block-footer";
import { CodeBlockHeader } from "../components/code-block/code-block-header";
import { CodeBlockLine } from "../components/code-block/code-block-line";
import { CodeBlockTitle } from "../components/code-block/code-block-title";
import { Collapsible } from "../components/collapsible/collapsible";
import { CollapsibleContent } from "../components/collapsible/collapsible-content";
import { CollapsibleTrigger } from "../components/collapsible/collapsible-trigger";
import { ColorSelector } from "../components/color-selector/color-selector";
import {
  Combobox,
  ComboboxChip,
  ComboboxChipList,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
} from "../components/combobox/combobox";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "../components/context-menu/context-menu";
import { CopyButton } from "../components/copy-button/copy-button";
import { Dialog } from "../components/dialog/dialog";
import { DialogAction } from "../components/dialog/dialog-action";
import { DialogCancel } from "../components/dialog/dialog-cancel";
import { DialogContent } from "../components/dialog/dialog-content";
import { DialogDescription } from "../components/dialog/dialog-description";
import { DialogFooter } from "../components/dialog/dialog-footer";
import { DialogHeader } from "../components/dialog/dialog-header";
import { DialogTitle } from "../components/dialog/dialog-title";
import { DialogTrigger } from "../components/dialog/dialog-trigger";
import { Dock } from "../components/dock/dock";
import { DockItem } from "../components/dock/dock-item";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../components/drawer/drawer";
import { Dropdown } from "../components/dropdown/dropdown";
import { DropdownCheckboxItem } from "../components/dropdown/dropdown-checkbox-item";
import { DropdownContent } from "../components/dropdown/dropdown-content";
import { DropdownGroup } from "../components/dropdown/dropdown-group";
import { DropdownItem } from "../components/dropdown/dropdown-item";
import { DropdownLabel } from "../components/dropdown/dropdown-label";
import { DropdownRadioGroup } from "../components/dropdown/dropdown-radio-group";
import { DropdownRadioItem } from "../components/dropdown/dropdown-radio-item";
import { DropdownSeparator } from "../components/dropdown/dropdown-separator";
import { DropdownShortcut } from "../components/dropdown/dropdown-shortcut";
import { DropdownSub } from "../components/dropdown/dropdown-sub";
import { DropdownSubContent } from "../components/dropdown/dropdown-sub-content";
import { DropdownSubTrigger } from "../components/dropdown/dropdown-sub-trigger";
import { DropdownTrigger } from "../components/dropdown/dropdown-trigger";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../components/empty/empty";
import { Field } from "../components/field/field";
import { FieldContent } from "../components/field/field-content";
import { FieldDescription } from "../components/field/field-description";
import { FieldError } from "../components/field/field-error";
import { FieldGroup } from "../components/field/field-group";
import { FieldLabel } from "../components/field/field-label";
import { FieldLegend } from "../components/field/field-legend";
import { FieldSeparator } from "../components/field/field-separator";
import { FieldSet } from "../components/field/field-set";
import { FieldTitle } from "../components/field/field-title";
import { Grid } from "../components/grid/grid";
import { GridItem } from "../components/grid/grid-item";
import { Header } from "../components/header/header";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "../components/hover-card/hover-card";
import { IconSelector } from "../components/icon-selector/icon-selector";
import { Image } from "../components/image/image";
import { Input } from "../components/input/input";
import { InputCode } from "../components/input-code/input-code";
import { InputCodeGroup } from "../components/input-code/input-code-group";
import { InputCodeSeparator } from "../components/input-code/input-code-separator";
import { InputCodeSlot } from "../components/input-code/input-code-slot";
import { InputGroup } from "../components/input-group/input-group";
import { InputGroupAddon } from "../components/input-group/input-group-addon";
import { InputGroupButton } from "../components/input-group/input-group-button";
import { InputGroupInput } from "../components/input-group/input-group-input";
import { InputGroupText } from "../components/input-group/input-group-text";
import { InputGroupTextarea } from "../components/input-group/input-group-textarea";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "../components/item/item";
import { Kbd, KbdGroup } from "../components/kbd/kbd";
import { Label } from "../components/label/label";
import { Markdown } from "../components/markdown/markdown";
import { Marker, MarkerContent, MarkerIcon } from "../components/marker/marker";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "../components/message/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerViewport,
} from "../components/message-scroller/message-scroller";
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "../components/native-select/native-select";
import { Pagination } from "../components/pagination/pagination";
import { PaginationContent } from "../components/pagination/pagination-content";
import { PaginationEllipsis } from "../components/pagination/pagination-ellipsis";
import { PaginationItem } from "../components/pagination/pagination-item";
import { PaginationLink } from "../components/pagination/pagination-link";
import { PaginationNext } from "../components/pagination/pagination-next";
import { PaginationPrevious } from "../components/pagination/pagination-previous";
import { PasswordInput } from "../components/password-input/password-input";
import { PasswordStrength } from "../components/password-strength/password-strength";
import { Popover } from "../components/popover/popover";
import { PopoverClose } from "../components/popover/popover-close";
import { PopoverContent } from "../components/popover/popover-content";
import { PopoverDescription } from "../components/popover/popover-description";
import { PopoverHeader } from "../components/popover/popover-header";
import { PopoverTitle } from "../components/popover/popover-title";
import { PopoverTrigger } from "../components/popover/popover-trigger";
import {
  BannerImage,
  ProfileBanner,
} from "../components/profile-banner/profile-banner";
import { Progress } from "../components/progress/progress";
import { ProgressIndicator } from "../components/progress/progress-indicator";
import { ProgressLabel } from "../components/progress/progress-label";
import { ProgressRing } from "../components/progress/progress-ring";
import { ProgressTrack } from "../components/progress/progress-track";
import { ProgressValue } from "../components/progress/progress-value";
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "../components/questionnaire/questionnaire";
import { RadialMenu } from "../components/radial-menu/radial-menu";
import {
  RadioGroup,
  RadioGroupItem,
} from "../components/radio-group/radio-group";
import { RichLink } from "../components/rich-link/rich-link";
import { ScrollContainer } from "../components/scroll-container/scroll-container";
import { Select } from "../components/select/select";
import { SelectContent } from "../components/select/select-content";
import { SelectGroup } from "../components/select/select-group";
import { SelectItem } from "../components/select/select-item";
import { SelectLabel } from "../components/select/select-label";
import { SelectSeparator } from "../components/select/select-separator";
import { SelectTrigger } from "../components/select/select-trigger";
import { SelectValue } from "../components/select/select-value";
import { Separator } from "../components/separator/separator";
import { Sheet } from "../components/sheet/sheet";
import { SheetClose } from "../components/sheet/sheet-close";
import { SheetContent } from "../components/sheet/sheet-content";
import { SheetDescription } from "../components/sheet/sheet-description";
import { SheetFooter } from "../components/sheet/sheet-footer";
import { SheetHeader } from "../components/sheet/sheet-header";
import { SheetTitle } from "../components/sheet/sheet-title";
import { SheetTrigger } from "../components/sheet/sheet-trigger";
import { Sidebar } from "../components/sidebar/sidebar";
import { SidebarContent } from "../components/sidebar/sidebar-content";
import { SidebarFooter } from "../components/sidebar/sidebar-footer";
import {
  SidebarGroup,
  SidebarGroupLabel,
} from "../components/sidebar/sidebar-group";
import { SidebarHeader } from "../components/sidebar/sidebar-header";
import { SidebarInset } from "../components/sidebar/sidebar-inset";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../components/sidebar/sidebar-menu";
import { SidebarNav } from "../components/sidebar/sidebar-nav";
import { SidebarRail } from "../components/sidebar/sidebar-rail";
import { SidebarTrigger } from "../components/sidebar/sidebar-trigger";
import { Skeleton } from "../components/skeleton/skeleton";
import { Slider } from "../components/slider/slider";
import { Spinner } from "../components/spinner/spinner";
import { Stack } from "../components/stack/stack";
import { Switch } from "../components/switch/switch";
import { Tabs } from "../components/tabs/tabs";
import { TabsContent } from "../components/tabs/tabs-content";
import { TabsList } from "../components/tabs/tabs-list";
import { TabsTrigger } from "../components/tabs/tabs-trigger";
import { Text } from "../components/text/text";
import { Textarea } from "../components/textarea/textarea";
import { Toggle } from "../components/toggle/toggle";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "../components/toggle-group/toggle-group";
import { Tooltip } from "../components/tooltip/tooltip";
import { TooltipContent } from "../components/tooltip/tooltip-content";
import { TooltipTrigger } from "../components/tooltip/tooltip-trigger";
import { LazyIcon } from "../icons/registry";

// Heavy / browser-only components loaded lazily
const Calendar = React.lazy(() =>
  import("../components/calendar/calendar").then((m) => ({
    default: m.Calendar,
  })),
);
const Carousel = React.lazy(() =>
  import("../components/carousel/carousel").then((m) => ({
    default: m.Carousel,
  })),
);
const CarouselContent = React.lazy(() =>
  import("../components/carousel/carousel-content").then((m) => ({
    default: m.CarouselContent,
  })),
);
const CarouselItem = React.lazy(() =>
  import("../components/carousel/carousel-item").then((m) => ({
    default: m.CarouselItem,
  })),
);
const CarouselPrevious = React.lazy(() =>
  import("../components/carousel/carousel-previous").then((m) => ({
    default: m.CarouselPrevious,
  })),
);
const CarouselNext = React.lazy(() =>
  import("../components/carousel/carousel-next").then((m) => ({
    default: m.CarouselNext,
  })),
);
const CarouselDots = React.lazy(() =>
  import("../components/carousel/carousel-dots").then((m) => ({
    default: m.CarouselDots,
  })),
);
const ChartContainer = React.lazy(() =>
  import("../components/chart/chart").then((m) => ({
    default: m.ChartContainer,
  })),
);
const ChartTooltip = React.lazy(() =>
  import("../components/chart/chart").then((m) => ({
    default: m.ChartTooltip,
  })),
);
const ChartTooltipContent = React.lazy(() =>
  import("../components/chart/chart").then((m) => ({
    default: m.ChartTooltipContent,
  })),
);
const ChartLegend = React.lazy(() =>
  import("../components/chart/chart").then((m) => ({ default: m.ChartLegend })),
);
const ChartLegendContent = React.lazy(() =>
  import("../components/chart/chart").then((m) => ({
    default: m.ChartLegendContent,
  })),
);
const ChartStyle = React.lazy(() =>
  import("../components/chart/chart").then((m) => ({ default: m.ChartStyle })),
);
const Command = React.lazy(() =>
  import("../components/command/command").then((m) => ({ default: m.Command })),
);
const CommandDialog = React.lazy(() =>
  import("../components/command/command").then((m) => ({
    default: m.CommandDialog,
  })),
);
const CommandInput = React.lazy(() =>
  import("../components/command/command").then((m) => ({
    default: m.CommandInput,
  })),
);
const CommandList = React.lazy(() =>
  import("../components/command/command").then((m) => ({
    default: m.CommandList,
  })),
);
const CommandEmpty = React.lazy(() =>
  import("../components/command/command").then((m) => ({
    default: m.CommandEmpty,
  })),
);
const CommandGroup = React.lazy(() =>
  import("../components/command/command").then((m) => ({
    default: m.CommandGroup,
  })),
);
const CommandItem = React.lazy(() =>
  import("../components/command/command").then((m) => ({
    default: m.CommandItem,
  })),
);
const CommandShortcut = React.lazy(() =>
  import("../components/command/command").then((m) => ({
    default: m.CommandShortcut,
  })),
);
const CommandSeparator = React.lazy(() =>
  import("../components/command/command").then((m) => ({
    default: m.CommandSeparator,
  })),
);
const ImageCropper = React.lazy(() =>
  import("../components/image-cropper/image-cropper").then((m) => ({
    default: m.ImageCropper,
  })),
);
const ResizablePanelGroup = React.lazy(() =>
  import("../components/resizable/resizable").then((m) => ({
    default: m.ResizablePanelGroup,
  })),
);
const ResizablePanel = React.lazy(() =>
  import("../components/resizable/resizable").then((m) => ({
    default: m.ResizablePanel,
  })),
);
const ResizableHandle = React.lazy(() =>
  import("../components/resizable/resizable").then((m) => ({
    default: m.ResizableHandle,
  })),
);

export type ComponentCategory =
  | "layout"
  | "typography"
  | "display"
  | "feedback"
  | "navigation"
  | "inputs"
  | "overlays"
  | "media"
  | "data"
  | "messaging";

export type ComponentPropKind =
  "string" | "number" | "boolean" | "enum" | "color" | "icon" | "slot" | "json";

export interface ComponentPropSchema {
  name: string;
  label: string;
  kind: ComponentPropKind;
  options?: readonly (string | number)[];
  defaultValue?: unknown;
  description?: string;
}

export interface ComponentRegistryDefaultChild {
  type: string;
  props?: Record<string, unknown>;
  children?: Array<string | ComponentRegistryDefaultChild>;
}

export interface ComponentRegistryEntry {
  name: string;
  label: string;
  category: ComponentCategory;
  description: string;
  icon: string;
  component: React.ComponentType<any>;
  lazy?: boolean;
  acceptsChildren: boolean;
  textContent?: boolean;
  compoundParent?: string;
  subcomponents?: readonly string[];
  props: readonly ComponentPropSchema[];
  defaultProps?: Record<string, unknown>;
  defaultChildren?: Array<string | ComponentRegistryDefaultChild>;
}

export const COMPONENT_CATEGORIES: ReadonlyArray<{
  id: ComponentCategory;
  label: string;
  icon: string;
}> = [
  { id: "layout", label: "Layout", icon: "IconLayoutGrid" },
  { id: "typography", label: "Typography", icon: "IconTypography" },
  { id: "display", label: "Display", icon: "IconLayoutCards" },
  { id: "feedback", label: "Feedback", icon: "IconBell" },
  { id: "inputs", label: "Inputs", icon: "IconForms" },
  { id: "overlays", label: "Overlays", icon: "IconLayersLinked" },
  { id: "navigation", label: "Navigation", icon: "IconCompass" },
  { id: "media", label: "Media", icon: "IconPhoto" },
  { id: "data", label: "Data", icon: "IconChartBar" },
  { id: "messaging", label: "Messaging", icon: "IconMessages" },
];

const TEXT_VARIANTS = [
  "default",
  "muted",
  "dim",
  "primary",
  "secondary",
  "positive",
  "warning",
  "destructive",
  "info",
] as const;
const TEXT_ALIGNS = ["start", "center", "end"] as const;
const SURFACE_VARIANTS = ["default", "outline", "filled", "ghost"] as const;
const EFFECTS = ["none", "frost", "blur"] as const;
const SIZES_SML = ["s", "m", "l"] as const;
const SIZES_XS_XL = ["xs", "s", "m", "l", "xl"] as const;
const BUTTON_VARIANTS = [
  "primary",
  "secondary",
  "outline",
  "dim",
  "ghost",
  "link",
  "icon",
  "destructive",
] as const;
const BADGE_VARIANTS = [
  "primary",
  "secondary",
  "outline",
  "dim",
  "ghost",
  "destructive",
  "positive",
  "warning",
  "info",
] as const;
const PRIORITIES = ["low", "medium", "high", "ultra"] as const;

function simpleSubcomponent(
  name: string,
  label: string,
  category: ComponentCategory,
  compoundParent: string,
  component: React.ComponentType<any>,
  opts?: {
    description?: string;
    icon?: string;
    acceptsChildren?: boolean;
    textContent?: boolean;
    lazy?: boolean;
    props?: readonly ComponentPropSchema[];
    defaultProps?: Record<string, unknown>;
    defaultChildren?: Array<string | ComponentRegistryDefaultChild>;
  },
): ComponentRegistryEntry {
  return {
    name,
    label,
    category,
    description: opts?.description ?? `${compoundParent} subcomponent`,
    icon: opts?.icon ?? "IconPuzzle",
    component,
    lazy: opts?.lazy,
    acceptsChildren: opts?.acceptsChildren ?? true,
    textContent: opts?.textContent,
    compoundParent,
    props: opts?.props ?? [],
    defaultProps: opts?.defaultProps,
    defaultChildren: opts?.defaultChildren,
  };
}

export const COMPONENT_REGISTRY: readonly ComponentRegistryEntry[] = [
  // =========================================================================
  // Layout
  // =========================================================================
  {
    name: "Grid",
    label: "Grid",
    category: "layout",
    description: "Responsive CSS grid container",
    icon: "IconLayoutGrid",
    component: Grid,
    acceptsChildren: true,
    props: [
      { name: "columns", label: "Columns", kind: "number", defaultValue: 1 },
      {
        name: "gap",
        label: "Gap",
        kind: "enum",
        options: ["none", "xs", "s", "m", "l", "xl"],
        defaultValue: "m",
      },
      {
        name: "mode",
        label: "Mode",
        kind: "enum",
        options: ["fixed", "auto-fit", "auto-fill"],
        defaultValue: "fixed",
      },
      {
        name: "minColumnWidth",
        label: "Min Column Width",
        kind: "string",
        defaultValue: "16rem",
      },
      {
        name: "align",
        label: "Align",
        kind: "enum",
        options: ["start", "center", "end", "stretch"],
        defaultValue: "stretch",
      },
      {
        name: "justify",
        label: "Justify",
        kind: "enum",
        options: ["start", "center", "end", "stretch"],
        defaultValue: "stretch",
      },
      {
        name: "equalHeight",
        label: "Equal Height",
        kind: "boolean",
        defaultValue: false,
      },
      {
        name: "padding",
        label: "Padding",
        kind: "enum",
        options: ["none", "xs", "s", "m", "l", "xl", "page"],
        defaultValue: "none",
      },
    ],
    defaultProps: { columns: 1, gap: "m" },
  },
  simpleSubcomponent("GridItem", "Grid Item", "layout", "Grid", GridItem, {
    icon: "IconBox",
    props: [
      {
        name: "colSpan",
        label: "Column Span",
        kind: "number",
        defaultValue: 1,
      },
      { name: "rowSpan", label: "Row Span", kind: "number", defaultValue: 1 },
    ],
  }),
  {
    name: "Stack",
    label: "Stack",
    category: "layout",
    description:
      "Flexible row or column layout container with alignment and wrapping",
    icon: "IconLayoutRows",
    component: Stack,
    acceptsChildren: true,
    props: [
      {
        name: "direction",
        label: "Direction",
        kind: "enum",
        options: ["column", "row"],
        defaultValue: "column",
      },
      {
        name: "gap",
        label: "Gap",
        kind: "enum",
        options: ["none", "xs", "s", "m", "l", "xl"],
        defaultValue: "m",
      },
      {
        name: "align",
        label: "Align",
        kind: "enum",
        options: ["start", "center", "end", "stretch", "baseline"],
        defaultValue: "stretch",
      },
      {
        name: "justify",
        label: "Justify",
        kind: "enum",
        options: ["start", "center", "end", "between", "around"],
        defaultValue: "start",
      },
      { name: "wrap", label: "Wrap", kind: "boolean", defaultValue: false },
      {
        name: "fullWidth",
        label: "Full Width",
        kind: "boolean",
        defaultValue: true,
      },
      {
        name: "padding",
        label: "Padding",
        kind: "enum",
        options: ["none", "xs", "s", "m", "l", "xl", "page"],
        defaultValue: "none",
      },
    ],
    defaultProps: {
      direction: "column",
      gap: "m",
      align: "stretch",
      justify: "start",
      wrap: false,
      fullWidth: true,
    },
  },
  {
    name: "Card",
    label: "Card",
    category: "layout",
    description:
      "Structured surface container with header, content, and footer",
    icon: "IconLayoutCards",
    component: Card,
    acceptsChildren: true,
    subcomponents: [
      "CardHeader",
      "CardTitle",
      "CardDescription",
      "CardAction",
      "CardContent",
      "CardFooter",
    ],
    props: [
      {
        name: "variant",
        label: "Variant",
        kind: "enum",
        options: SURFACE_VARIANTS,
        defaultValue: "default",
      },
      {
        name: "size",
        label: "Size",
        kind: "enum",
        options: SIZES_SML,
        defaultValue: "m",
      },
      {
        name: "effect",
        label: "Effect",
        kind: "enum",
        options: EFFECTS,
        defaultValue: "none",
      },
    ],
    defaultChildren: [
      {
        type: "CardHeader",
        children: [{ type: "CardTitle", children: ["Card Title"] }],
      },
      {
        type: "CardContent",
        children: [{ type: "Text", children: ["Card content goes here."] }],
      },
    ],
  },
  simpleSubcomponent("CardHeader", "Card Header", "layout", "Card", CardHeader),
  simpleSubcomponent("CardTitle", "Card Title", "layout", "Card", CardTitle, {
    textContent: true,
    defaultChildren: ["Title"],
  }),
  simpleSubcomponent(
    "CardDescription",
    "Card Description",
    "layout",
    "Card",
    CardDescription,
    { textContent: true, defaultChildren: ["Description"] },
  ),
  simpleSubcomponent("CardAction", "Card Action", "layout", "Card", CardAction),
  simpleSubcomponent(
    "CardContent",
    "Card Content",
    "layout",
    "Card",
    CardContent,
    {
      props: [
        {
          name: "padding",
          label: "Padding",
          kind: "enum",
          options: ["default", "none", "s", "m", "l"],
          defaultValue: "default",
        },
      ],
    },
  ),
  simpleSubcomponent("CardFooter", "Card Footer", "layout", "Card", CardFooter),
  {
    name: "CardGroup",
    label: "Card Group",
    category: "layout",
    description: "Grouped layout or carousel for cards",
    icon: "IconLayoutColumns",
    component: CardGroup,
    acceptsChildren: true,
    props: [
      {
        name: "layout",
        label: "Layout",
        kind: "enum",
        options: ["carousel", "grid"],
        defaultValue: "carousel",
      },
      {
        name: "gap",
        label: "Gap",
        kind: "enum",
        options: ["none", "xs", "s", "m", "l", "xl"],
        defaultValue: "m",
      },
      {
        name: "variant",
        label: "Variant",
        kind: "enum",
        options: ["none", "card", "ghost"],
        defaultValue: "none",
      },
      { name: "columnCount", label: "Columns (Grid)", kind: "number" },
      { name: "title", label: "Title", kind: "string" },
      { name: "subtitle", label: "Subtitle", kind: "string" },
    ],
  },
  {
    name: "Separator",
    label: "Separator",
    category: "layout",
    description: "Visual divider between sections",
    icon: "IconArrowsHorizontal",
    component: Separator,
    acceptsChildren: false,
    props: [
      {
        name: "orientation",
        label: "Orientation",
        kind: "enum",
        options: ["horizontal", "vertical"],
        defaultValue: "horizontal",
      },
      {
        name: "lineStyle",
        label: "Line Style",
        kind: "enum",
        options: ["solid", "dashed", "dotted"],
        defaultValue: "solid",
      },
      { name: "label", label: "Label", kind: "string" },
    ],
  },
  {
    name: "ScrollContainer",
    label: "Scroll Container",
    category: "layout",
    description: "Scrollable region with optional edge fades",
    icon: "IconBoxPadding",
    component: ScrollContainer,
    acceptsChildren: true,
    props: [
      {
        name: "orientation",
        label: "Orientation",
        kind: "enum",
        options: ["vertical", "horizontal", "both"],
        defaultValue: "vertical",
      },
    ],
  },
  {
    name: "AspectRatio",
    label: "Aspect Ratio",
    category: "layout",
    description: "Maintains a fixed width-to-height ratio",
    icon: "IconMaximize",
    component: AspectRatio,
    acceptsChildren: true,
    props: [
      { name: "ratio", label: "Ratio", kind: "number", defaultValue: 16 / 9 },
    ],
  },
  {
    name: "Accordion",
    label: "Accordion",
    category: "layout",
    description: "Vertically stacked collapsible sections",
    icon: "IconLayoutList",
    component: Accordion,
    acceptsChildren: true,
    subcomponents: ["AccordionItem", "AccordionTrigger", "AccordionContent"],
    props: [
      {
        name: "type",
        label: "Selection Type",
        kind: "enum",
        options: ["single", "multiple"],
        defaultValue: "single",
      },
      {
        name: "collapsible",
        label: "Collapsible",
        kind: "boolean",
        defaultValue: true,
      },
    ],
    defaultProps: { type: "single", collapsible: true },
    defaultChildren: [
      {
        type: "AccordionItem",
        props: { value: "item-1" },
        children: [
          { type: "AccordionTrigger", children: ["Section 1"] },
          {
            type: "AccordionContent",
            children: [{ type: "Text", children: ["Section content."] }],
          },
        ],
      },
    ],
  },
  simpleSubcomponent(
    "AccordionItem",
    "Accordion Item",
    "layout",
    "Accordion",
    AccordionItem,
    {
      props: [
        {
          name: "value",
          label: "Value",
          kind: "string",
          defaultValue: "item-1",
        },
      ],
      defaultProps: { value: "item-1" },
    },
  ),
  simpleSubcomponent(
    "AccordionTrigger",
    "Accordion Trigger",
    "layout",
    "Accordion",
    AccordionTrigger,
    { textContent: true, defaultChildren: ["Toggle"] },
  ),
  simpleSubcomponent(
    "AccordionContent",
    "Accordion Content",
    "layout",
    "Accordion",
    AccordionContent,
  ),
  {
    name: "Collapsible",
    label: "Collapsible",
    category: "layout",
    description: "Expandable/collapsible content container",
    icon: "IconListDetails",
    component: Collapsible,
    acceptsChildren: true,
    subcomponents: ["CollapsibleTrigger", "CollapsibleContent"],
    props: [
      {
        name: "defaultOpen",
        label: "Default Open",
        kind: "boolean",
        defaultValue: false,
      },
      {
        name: "variant",
        label: "Variant",
        kind: "enum",
        options: SURFACE_VARIANTS,
        defaultValue: "default",
      },
    ],
    defaultChildren: [
      { type: "CollapsibleTrigger", children: ["Toggle details"] },
      {
        type: "CollapsibleContent",
        children: [{ type: "Text", children: ["Hidden details."] }],
      },
    ],
  },
  simpleSubcomponent(
    "CollapsibleTrigger",
    "Collapsible Trigger",
    "layout",
    "Collapsible",
    CollapsibleTrigger,
    { textContent: true },
  ),
  simpleSubcomponent(
    "CollapsibleContent",
    "Collapsible Content",
    "layout",
    "Collapsible",
    CollapsibleContent,
  ),
  {
    name: "Tabs",
    label: "Tabs",
    category: "layout",
    description: "Tabbed content switcher",
    icon: "IconFolder",
    component: Tabs,
    acceptsChildren: true,
    subcomponents: ["TabsList", "TabsTrigger", "TabsContent"],
    props: [
      {
        name: "defaultValue",
        label: "Default Tab",
        kind: "string",
        defaultValue: "tab-1",
      },
      {
        name: "orientation",
        label: "Orientation",
        kind: "enum",
        options: ["horizontal", "vertical"],
        defaultValue: "horizontal",
      },
    ],
    defaultProps: { defaultValue: "tab-1" },
    defaultChildren: [
      {
        type: "TabsList",
        children: [
          {
            type: "TabsTrigger",
            props: { value: "tab-1" },
            children: ["Overview"],
          },
          {
            type: "TabsTrigger",
            props: { value: "tab-2" },
            children: ["Details"],
          },
        ],
      },
      {
        type: "TabsContent",
        props: { value: "tab-1" },
        children: [{ type: "Text", children: ["Overview content."] }],
      },
      {
        type: "TabsContent",
        props: { value: "tab-2" },
        children: [{ type: "Text", children: ["Details content."] }],
      },
    ],
  },
  simpleSubcomponent("TabsList", "Tabs List", "layout", "Tabs", TabsList, {
    props: [
      {
        name: "variant",
        label: "Variant",
        kind: "enum",
        options: ["default", "line", "pill"],
        defaultValue: "default",
      },
      {
        name: "size",
        label: "Size",
        kind: "enum",
        options: SIZES_SML,
        defaultValue: "m",
      },
    ],
  }),
  simpleSubcomponent(
    "TabsTrigger",
    "Tabs Trigger",
    "layout",
    "Tabs",
    TabsTrigger,
    {
      textContent: true,
      props: [
        {
          name: "value",
          label: "Value",
          kind: "string",
          defaultValue: "tab-1",
        },
        { name: "startIcon", label: "Start Icon", kind: "icon" },
      ],
      defaultProps: { value: "tab-1" },
      defaultChildren: ["Tab"],
    },
  ),
  simpleSubcomponent(
    "TabsContent",
    "Tabs Content",
    "layout",
    "Tabs",
    TabsContent,
    {
      props: [
        {
          name: "value",
          label: "Value",
          kind: "string",
          defaultValue: "tab-1",
        },
      ],
      defaultProps: { value: "tab-1" },
    },
  ),
  {
    name: "ResizablePanelGroup",
    label: "Resizable Panels",
    category: "layout",
    description: "Split view with draggable resize handles",
    icon: "IconLayoutColumns",
    component: ResizablePanelGroup,
    lazy: true,
    acceptsChildren: true,
    subcomponents: ["ResizablePanel", "ResizableHandle"],
    props: [
      {
        name: "orientation",
        label: "Orientation",
        kind: "enum",
        options: ["horizontal", "vertical"],
        defaultValue: "horizontal",
      },
    ],
    defaultProps: { orientation: "horizontal" },
    defaultChildren: [
      {
        type: "ResizablePanel",
        props: { defaultSize: 50 },
        children: [{ type: "Text", children: ["Left panel"] }],
      },
      { type: "ResizableHandle", props: { withHandle: true } },
      {
        type: "ResizablePanel",
        props: { defaultSize: 50 },
        children: [{ type: "Text", children: ["Right panel"] }],
      },
    ],
  },
  simpleSubcomponent(
    "ResizablePanel",
    "Resizable Panel",
    "layout",
    "ResizablePanelGroup",
    ResizablePanel,
    {
      lazy: true,
      props: [
        {
          name: "defaultSize",
          label: "Default Size (%)",
          kind: "number",
          defaultValue: 50,
        },
      ],
    },
  ),
  simpleSubcomponent(
    "ResizableHandle",
    "Resizable Handle",
    "layout",
    "ResizablePanelGroup",
    ResizableHandle,
    {
      lazy: true,
      acceptsChildren: false,
      props: [
        {
          name: "withHandle",
          label: "Show Handle",
          kind: "boolean",
          defaultValue: true,
        },
      ],
    },
  ),

  // =========================================================================
  // Typography
  // =========================================================================
  {
    name: "Header",
    label: "Header",
    category: "typography",
    description: "Semantic heading (h1–h6) with size 1–6",
    icon: "IconHeading",
    component: Header,
    acceptsChildren: true,
    textContent: true,
    props: [
      {
        name: "size",
        label: "Size (h1–h6)",
        kind: "enum",
        options: [1, 2, 3, 4, 5, 6],
        defaultValue: 1,
      },
      {
        name: "variant",
        label: "Variant",
        kind: "enum",
        options: TEXT_VARIANTS,
        defaultValue: "default",
      },
      {
        name: "align",
        label: "Align",
        kind: "enum",
        options: TEXT_ALIGNS,
        defaultValue: "start",
      },
      {
        name: "truncate",
        label: "Truncate",
        kind: "boolean",
        defaultValue: false,
      },
    ],
    defaultProps: { size: 1 },
    defaultChildren: ["Heading"],
  },
  {
    name: "Text",
    label: "Text",
    category: "typography",
    description: "Theme-aware paragraph, span, or inline text",
    icon: "IconTypography",
    component: Text,
    acceptsChildren: true,
    textContent: true,
    props: [
      {
        name: "as",
        label: "Element",
        kind: "enum",
        options: [
          "p",
          "span",
          "div",
          "label",
          "strong",
          "em",
          "small",
          "code",
          "blockquote",
        ],
        defaultValue: "p",
      },
      {
        name: "variant",
        label: "Variant",
        kind: "enum",
        options: TEXT_VARIANTS,
        defaultValue: "default",
      },
      {
        name: "size",
        label: "Size",
        kind: "enum",
        options: SIZES_XS_XL,
        defaultValue: "s",
      },
      {
        name: "weight",
        label: "Weight",
        kind: "enum",
        options: ["normal", "medium", "semibold", "bold"],
        defaultValue: "normal",
      },
      {
        name: "align",
        label: "Align",
        kind: "enum",
        options: TEXT_ALIGNS,
        defaultValue: "start",
      },
      {
        name: "truncate",
        label: "Truncate",
        kind: "boolean",
        defaultValue: false,
      },
    ],
    defaultChildren: ["Write your text here."],
  },
  {
    name: "Markdown",
    label: "Markdown",
    category: "typography",
    description: "Rich GFM Markdown renderer with Shiki code blocks",
    icon: "IconFileText",
    component: Markdown,
    acceptsChildren: false,
    props: [
      {
        name: "content",
        label: "Markdown Content",
        kind: "string",
        defaultValue: "## Section\n\nWrite **markdown** content here.",
      },
      {
        name: "variant",
        label: "Variant",
        kind: "enum",
        options: ["default", "muted"],
        defaultValue: "default",
      },
      {
        name: "size",
        label: "Size",
        kind: "enum",
        options: ["xs", "s", "m", "l"],
        defaultValue: "s",
      },
    ],
    defaultProps: { content: "## Section\n\nWrite **markdown** content here." },
  },
  {
    name: "CodeBlock",
    label: "Code Block",
    category: "typography",
    description: "Syntax-highlighted code block with header and copy button",
    icon: "IconCode",
    component: CodeBlock,
    acceptsChildren: true,
    subcomponents: [
      "CodeBlockHeader",
      "CodeBlockTitle",
      "CodeBlockActions",
      "CodeBlockCopyButton",
      "CodeBlockContent",
      "CodeBlockLine",
      "CodeBlockFooter",
    ],
    props: [
      {
        name: "variant",
        label: "Variant",
        kind: "enum",
        options: ["default", "outline", "filled", "destructive"],
        defaultValue: "default",
      },
      {
        name: "size",
        label: "Size",
        kind: "enum",
        options: SIZES_SML,
        defaultValue: "m",
      },
      {
        name: "effect",
        label: "Effect",
        kind: "enum",
        options: EFFECTS,
        defaultValue: "none",
      },
    ],
    defaultChildren: [
      {
        type: "CodeBlockHeader",
        children: [
          { type: "CodeBlockTitle", children: ["example.ts"] },
          {
            type: "CodeBlockActions",
            children: [
              {
                type: "CodeBlockCopyButton",
                props: { value: "console.log('Hello Reliquary')" },
              },
            ],
          },
        ],
      },
      {
        type: "CodeBlockContent",
        props: {
          language: "typescript",
          code: "console.log('Hello Reliquary')",
        },
      },
    ],
  },
  simpleSubcomponent(
    "CodeBlockHeader",
    "CodeBlock Header",
    "typography",
    "CodeBlock",
    CodeBlockHeader,
  ),
  simpleSubcomponent(
    "CodeBlockTitle",
    "CodeBlock Title",
    "typography",
    "CodeBlock",
    CodeBlockTitle,
    { textContent: true },
  ),
  simpleSubcomponent(
    "CodeBlockActions",
    "CodeBlock Actions",
    "typography",
    "CodeBlock",
    CodeBlockActions,
  ),
  simpleSubcomponent(
    "CodeBlockCopyButton",
    "CodeBlock Copy Button",
    "typography",
    "CodeBlock",
    CodeBlockCopyButton,
    {
      acceptsChildren: false,
      props: [{ name: "value", label: "Copy Value", kind: "string" }],
    },
  ),
  simpleSubcomponent(
    "CodeBlockContent",
    "CodeBlock Content",
    "typography",
    "CodeBlock",
    CodeBlockContent,
    {
      acceptsChildren: false,
      props: [
        { name: "code", label: "Code", kind: "string" },
        {
          name: "language",
          label: "Language",
          kind: "string",
          defaultValue: "typescript",
        },
        {
          name: "lineNumbers",
          label: "Line Numbers",
          kind: "boolean",
          defaultValue: false,
        },
        {
          name: "wrap",
          label: "Wrap Lines",
          kind: "boolean",
          defaultValue: false,
        },
      ],
    },
  ),
  simpleSubcomponent(
    "CodeBlockLine",
    "CodeBlock Line",
    "typography",
    "CodeBlock",
    CodeBlockLine,
    { textContent: true },
  ),
  simpleSubcomponent(
    "CodeBlockFooter",
    "CodeBlock Footer",
    "typography",
    "CodeBlock",
    CodeBlockFooter,
  ),
  {
    name: "Kbd",
    label: "Kbd",
    category: "typography",
    description: "Keyboard shortcut keycap",
    icon: "IconClick",
    component: Kbd,
    acceptsChildren: true,
    textContent: true,
    subcomponents: ["KbdGroup"],
    props: [],
    defaultChildren: ["Ctrl"],
  },
  simpleSubcomponent("KbdGroup", "Kbd Group", "typography", "Kbd", KbdGroup),
  {
    name: "Label",
    label: "Label",
    category: "typography",
    description: "Accessible form or section label",
    icon: "IconTag",
    component: Label,
    acceptsChildren: true,
    textContent: true,
    props: [
      {
        name: "size",
        label: "Size",
        kind: "enum",
        options: SIZES_SML,
        defaultValue: "m",
      },
    ],
    defaultChildren: ["Label"],
  },

  // =========================================================================
  // Display
  // =========================================================================
  {
    name: "Icon",
    label: "Icon",
    category: "display",
    description: "Any Hephaestus icon rendered lazily by name",
    icon: "IconSparkles",
    component: LazyIcon,
    acceptsChildren: false,
    props: [
      {
        name: "name",
        label: "Icon Name",
        kind: "icon",
        defaultValue: "IconSparkles",
      },
      { name: "size", label: "Size (px)", kind: "number", defaultValue: 20 },
      { name: "stroke", label: "Stroke", kind: "number", defaultValue: 2 },
    ],
    defaultProps: { name: "IconSparkles", size: 20 },
  },
  {
    name: "Badge",
    label: "Badge",
    category: "display",
    description: "Compact status or category pill",
    icon: "IconBadge",
    component: Badge,
    acceptsChildren: true,
    textContent: true,
    props: [
      {
        name: "variant",
        label: "Variant",
        kind: "enum",
        options: BADGE_VARIANTS,
        defaultValue: "primary",
      },
      {
        name: "size",
        label: "Size",
        kind: "enum",
        options: ["xs", "s", "m", "l"],
        defaultValue: "s",
      },
      {
        name: "effect",
        label: "Effect",
        kind: "enum",
        options: EFFECTS,
        defaultValue: "none",
      },
      { name: "startIcon", label: "Start Icon", kind: "icon" },
    ],
    defaultProps: { variant: "primary" },
    defaultChildren: ["Badge"],
  },
  {
    name: "Avatar",
    label: "Avatar",
    category: "display",
    description: "User or entity avatar with fallback and badge",
    icon: "IconUserCheck",
    component: Avatar,
    acceptsChildren: true,
    subcomponents: [
      "AvatarImage",
      "AvatarFallback",
      "AvatarBadge",
      "AvatarFrame",
      "AvatarOverlay",
      "AvatarGroup",
      "AvatarGroupCount",
    ],
    props: [
      {
        name: "size",
        label: "Size",
        kind: "enum",
        options: SIZES_XS_XL,
        defaultValue: "m",
      },
    ],
    defaultChildren: [{ type: "AvatarFallback", children: ["IR"] }],
  },
  simpleSubcomponent(
    "AvatarImage",
    "Avatar Image",
    "display",
    "Avatar",
    AvatarImage,
    {
      acceptsChildren: false,
      props: [
        { name: "src", label: "Image URL", kind: "string" },
        { name: "alt", label: "Alt Text", kind: "string" },
      ],
    },
  ),
  simpleSubcomponent(
    "AvatarFallback",
    "Avatar Fallback",
    "display",
    "Avatar",
    AvatarFallback,
    { textContent: true, defaultChildren: ["IR"] },
  ),
  simpleSubcomponent(
    "AvatarBadge",
    "Avatar Badge",
    "display",
    "Avatar",
    AvatarBadge,
    { acceptsChildren: false },
  ),
  simpleSubcomponent(
    "AvatarFrame",
    "Avatar Frame",
    "display",
    "Avatar",
    AvatarFrame,
  ),
  simpleSubcomponent(
    "AvatarOverlay",
    "Avatar Overlay",
    "display",
    "Avatar",
    AvatarOverlay,
  ),
  simpleSubcomponent(
    "AvatarGroup",
    "Avatar Group",
    "display",
    "Avatar",
    AvatarGroup,
  ),
  simpleSubcomponent(
    "AvatarGroupCount",
    "Avatar Group Count",
    "display",
    "Avatar",
    AvatarGroupCount,
    { textContent: true },
  ),
  {
    name: "Marker",
    label: "Marker",
    category: "display",
    description: "Timeline or step marker with icon and content",
    icon: "IconCircleCheck",
    component: Marker,
    acceptsChildren: true,
    subcomponents: ["MarkerIcon", "MarkerContent"],
    props: [],
    defaultChildren: [
      {
        type: "MarkerIcon",
        children: [{ type: "Icon", props: { name: "IconCheck", size: 14 } }],
      },
      { type: "MarkerContent", children: ["Step completed"] },
    ],
  },
  simpleSubcomponent(
    "MarkerIcon",
    "Marker Icon",
    "display",
    "Marker",
    MarkerIcon,
  ),
  simpleSubcomponent(
    "MarkerContent",
    "Marker Content",
    "display",
    "Marker",
    MarkerContent,
    { textContent: true },
  ),
  {
    name: "Item",
    label: "Item",
    category: "display",
    description: "Structured list row with media, content, and actions",
    icon: "IconList",
    component: Item,
    acceptsChildren: true,
    subcomponents: [
      "ItemGroup",
      "ItemSeparator",
      "ItemMedia",
      "ItemContent",
      "ItemTitle",
      "ItemDescription",
      "ItemActions",
      "ItemHeader",
      "ItemFooter",
    ],
    props: [
      {
        name: "variant",
        label: "Variant",
        kind: "enum",
        options: ["default", "outline", "muted"],
        defaultValue: "default",
      },
    ],
    defaultChildren: [
      {
        type: "ItemContent",
        children: [
          { type: "ItemTitle", children: ["Item Title"] },
          { type: "ItemDescription", children: ["Supporting description"] },
        ],
      },
    ],
  },
  simpleSubcomponent("ItemGroup", "Item Group", "display", "Item", ItemGroup),
  simpleSubcomponent(
    "ItemSeparator",
    "Item Separator",
    "display",
    "Item",
    ItemSeparator,
    { acceptsChildren: false },
  ),
  simpleSubcomponent("ItemMedia", "Item Media", "display", "Item", ItemMedia),
  simpleSubcomponent(
    "ItemContent",
    "Item Content",
    "display",
    "Item",
    ItemContent,
  ),
  simpleSubcomponent("ItemTitle", "Item Title", "display", "Item", ItemTitle, {
    textContent: true,
  }),
  simpleSubcomponent(
    "ItemDescription",
    "Item Description",
    "display",
    "Item",
    ItemDescription,
    { textContent: true },
  ),
  simpleSubcomponent(
    "ItemActions",
    "Item Actions",
    "display",
    "Item",
    ItemActions,
  ),
  simpleSubcomponent(
    "ItemHeader",
    "Item Header",
    "display",
    "Item",
    ItemHeader,
  ),
  simpleSubcomponent(
    "ItemFooter",
    "Item Footer",
    "display",
    "Item",
    ItemFooter,
  ),
  {
    name: "RichLink",
    label: "Rich Link",
    category: "display",
    description: "Rich preview card for external URLs",
    icon: "IconExternalLink",
    component: RichLink,
    acceptsChildren: false,
    props: [
      {
        name: "href",
        label: "URL",
        kind: "string",
        defaultValue: "https://example.com",
      },
      {
        name: "title",
        label: "Title",
        kind: "string",
        defaultValue: "External Resource",
      },
      { name: "description", label: "Description", kind: "string" },
      {
        name: "variant",
        label: "Variant",
        kind: "enum",
        options: ["default", "outline", "filled", "ghost"],
        defaultValue: "default",
      },
    ],
    defaultProps: { href: "https://example.com", title: "External Resource" },
  },
  {
    name: "Empty",
    label: "Empty",
    category: "display",
    description: "Empty state placeholder",
    icon: "IconInbox",
    component: Empty,
    acceptsChildren: true,
    subcomponents: [
      "EmptyHeader",
      "EmptyMedia",
      "EmptyTitle",
      "EmptyDescription",
      "EmptyContent",
    ],
    props: [],
    defaultChildren: [
      {
        type: "EmptyHeader",
        children: [
          { type: "EmptyTitle", children: ["Nothing here yet"] },
          {
            type: "EmptyDescription",
            children: ["Add content to get started."],
          },
        ],
      },
    ],
  },
  simpleSubcomponent(
    "EmptyHeader",
    "Empty Header",
    "display",
    "Empty",
    EmptyHeader,
  ),
  simpleSubcomponent(
    "EmptyMedia",
    "Empty Media",
    "display",
    "Empty",
    EmptyMedia,
  ),
  simpleSubcomponent(
    "EmptyTitle",
    "Empty Title",
    "display",
    "Empty",
    EmptyTitle,
    { textContent: true },
  ),
  simpleSubcomponent(
    "EmptyDescription",
    "Empty Description",
    "display",
    "Empty",
    EmptyDescription,
    { textContent: true },
  ),
  simpleSubcomponent(
    "EmptyContent",
    "Empty Content",
    "display",
    "Empty",
    EmptyContent,
  ),
  {
    name: "Image",
    label: "Image",
    category: "display",
    description:
      "Responsive image with aspect ratio presets and placeholder fallback",
    icon: "IconPhoto",
    component: Image,
    acceptsChildren: false,
    props: [
      { name: "src", label: "Image URL", kind: "string" },
      { name: "alt", label: "Alt Text", kind: "string" },
      {
        name: "aspectRatio",
        label: "Aspect Ratio",
        kind: "enum",
        options: ["auto", "1/1", "2/3", "3/4", "4/3", "16/9", "6/1"],
        defaultValue: "2/3",
      },
      {
        name: "fit",
        label: "Fit",
        kind: "enum",
        options: ["cover", "contain"],
        defaultValue: "cover",
      },
      {
        name: "rounded",
        label: "Rounded",
        kind: "enum",
        options: ["none", "s", "m", "l"],
        defaultValue: "m",
      },
      { name: "badge", label: "Overlay Badge", kind: "string" },
      {
        name: "badgePosition",
        label: "Badge Position",
        kind: "enum",
        options: ["top-left", "top-right", "bottom-left", "bottom-right"],
        defaultValue: "bottom-left",
      },
      {
        name: "badgeVariant",
        label: "Badge Variant",
        kind: "enum",
        options: BADGE_VARIANTS,
        defaultValue: "dim",
      },
    ],
    defaultProps: { aspectRatio: "2/3", fit: "cover", rounded: "m" },
  },
  {
    name: "ProfileBanner",
    label: "Profile Banner",
    category: "display",
    description:
      "Hero banner with overlapping avatar or poster cover and title",
    icon: "IconPhoto",
    component: ProfileBanner,
    acceptsChildren: true,
    subcomponents: ["BannerImage"],
    props: [
      { name: "bannerUrl", label: "Banner Image URL", kind: "string" },
      { name: "avatarUrl", label: "Cover / Avatar URL", kind: "string" },
      {
        name: "avatarShape",
        label: "Cover Shape",
        kind: "enum",
        options: ["circle", "poster"],
        defaultValue: "circle",
      },
      { name: "avatarBadge", label: "Cover Badge", kind: "string" },
      { name: "displayName", label: "Title / Display Name", kind: "string" },
      { name: "statusText", label: "Status Text", kind: "string" },
      {
        name: "fallbackWatermark",
        label: "Fallback Watermark",
        kind: "string",
        defaultValue: "IRIS",
      },
    ],
  },
  simpleSubcomponent(
    "BannerImage",
    "Banner Image",
    "display",
    "ProfileBanner",
    BannerImage,
    {
      acceptsChildren: false,
      props: [
        { name: "src", label: "Image URL", kind: "string" },
        { name: "alt", label: "Alt", kind: "string" },
      ],
    },
  ),
  {
    name: "Skeleton",
    label: "Skeleton",
    category: "display",
    description: "Loading placeholder block",
    icon: "IconBox",
    component: Skeleton,
    acceptsChildren: false,
    props: [
      {
        name: "animation",
        label: "Animation",
        kind: "enum",
        options: ["pulse", "shimmer", "none"],
        defaultValue: "pulse",
      },
    ],
  },

  // =========================================================================
  // Feedback
  // =========================================================================
  {
    name: "Alert",
    label: "Alert",
    category: "feedback",
    description: "Priority callout banner with header, body, and icon",
    icon: "IconAlertCircle",
    component: Alert,
    acceptsChildren: true,
    subcomponents: ["AlertHeader", "AlertBody", "AlertIcon", "AlertControls"],
    props: [
      {
        name: "priority",
        label: "Priority",
        kind: "enum",
        options: PRIORITIES,
        defaultValue: "low",
      },
      {
        name: "closable",
        label: "Closable",
        kind: "boolean",
        defaultValue: false,
      },
    ],
    defaultProps: { priority: "low" },
    defaultChildren: [
      { type: "AlertHeader", children: ["Note"] },
      { type: "AlertBody", children: ["Important information for readers."] },
    ],
  },
  simpleSubcomponent(
    "AlertHeader",
    "Alert Header",
    "feedback",
    "Alert",
    AlertHeader,
    { textContent: true, defaultChildren: ["Note"] },
  ),
  simpleSubcomponent(
    "AlertBody",
    "Alert Body",
    "feedback",
    "Alert",
    AlertBody,
    { textContent: true, defaultChildren: ["Details here."] },
  ),
  simpleSubcomponent("AlertIcon", "Alert Icon", "feedback", "Alert", AlertIcon),
  simpleSubcomponent(
    "AlertControls",
    "Alert Controls",
    "feedback",
    "Alert",
    AlertControls,
  ),
  {
    name: "Progress",
    label: "Progress",
    category: "feedback",
    description: "Linear progress bar",
    icon: "IconClock",
    component: Progress,
    acceptsChildren: true,
    subcomponents: [
      "ProgressTrack",
      "ProgressIndicator",
      "ProgressLabel",
      "ProgressValue",
      "ProgressRing",
    ],
    props: [
      { name: "value", label: "Value", kind: "number", defaultValue: 60 },
      { name: "max", label: "Max", kind: "number", defaultValue: 100 },
      {
        name: "variant",
        label: "Variant",
        kind: "enum",
        options: ["default", "primary", "positive", "warning", "destructive"],
        defaultValue: "default",
      },
      {
        name: "size",
        label: "Size",
        kind: "enum",
        options: SIZES_SML,
        defaultValue: "m",
      },
    ],
    defaultProps: { value: 60, max: 100 },
    defaultChildren: [
      { type: "ProgressTrack", children: [{ type: "ProgressIndicator" }] },
    ],
  },
  simpleSubcomponent(
    "ProgressTrack",
    "Progress Track",
    "feedback",
    "Progress",
    ProgressTrack,
  ),
  simpleSubcomponent(
    "ProgressIndicator",
    "Progress Indicator",
    "feedback",
    "Progress",
    ProgressIndicator,
    { acceptsChildren: false },
  ),
  simpleSubcomponent(
    "ProgressLabel",
    "Progress Label",
    "feedback",
    "Progress",
    ProgressLabel,
    { textContent: true },
  ),
  simpleSubcomponent(
    "ProgressValue",
    "Progress Value",
    "feedback",
    "Progress",
    ProgressValue,
    { acceptsChildren: false },
  ),
  simpleSubcomponent(
    "ProgressRing",
    "Progress Ring",
    "feedback",
    "Progress",
    ProgressRing,
    {
      acceptsChildren: false,
      props: [
        { name: "value", label: "Value", kind: "number", defaultValue: 60 },
        { name: "max", label: "Max", kind: "number", defaultValue: 100 },
      ],
      defaultProps: { value: 60, max: 100 },
    },
  ),
  {
    name: "Spinner",
    label: "Spinner",
    category: "feedback",
    description: "Animated loading indicator",
    icon: "IconRotateClockwise",
    component: Spinner,
    acceptsChildren: false,
    props: [
      {
        name: "size",
        label: "Size",
        kind: "enum",
        options: ["xs", "s", "m", "l", "xl"],
        defaultValue: "m",
      },
      {
        name: "variant",
        label: "Variant",
        kind: "enum",
        options: ["default", "primary", "muted"],
        defaultValue: "default",
      },
    ],
  },

  // =========================================================================
  // Inputs
  // =========================================================================
  {
    name: "Button",
    label: "Button",
    category: "inputs",
    description: "Interactive button or link",
    icon: "IconHandClick",
    component: Button,
    acceptsChildren: true,
    textContent: true,
    subcomponents: ["ButtonGroup", "ButtonGroupText", "ButtonGroupSeparator"],
    props: [
      {
        name: "variant",
        label: "Variant",
        kind: "enum",
        options: BUTTON_VARIANTS,
        defaultValue: "primary",
      },
      {
        name: "size",
        label: "Size",
        kind: "enum",
        options: SIZES_XS_XL,
        defaultValue: "m",
      },
      {
        name: "effect",
        label: "Effect",
        kind: "enum",
        options: EFFECTS,
        defaultValue: "none",
      },
      { name: "href", label: "Link URL", kind: "string" },
      { name: "startIcon", label: "Start Icon", kind: "icon" },
      { name: "endIcon", label: "End Icon", kind: "icon" },
      {
        name: "disabled",
        label: "Disabled",
        kind: "boolean",
        defaultValue: false,
      },
    ],
    defaultProps: { variant: "primary" },
    defaultChildren: ["Button"],
  },
  simpleSubcomponent(
    "ButtonGroup",
    "Button Group",
    "inputs",
    "Button",
    ButtonGroup,
    {
      props: [
        {
          name: "orientation",
          label: "Orientation",
          kind: "enum",
          options: ["horizontal", "vertical"],
          defaultValue: "horizontal",
        },
      ],
    },
  ),
  simpleSubcomponent(
    "ButtonGroupText",
    "ButtonGroup Text",
    "inputs",
    "Button",
    ButtonGroupText,
    { textContent: true },
  ),
  simpleSubcomponent(
    "ButtonGroupSeparator",
    "ButtonGroup Separator",
    "inputs",
    "Button",
    ButtonGroupSeparator,
    { acceptsChildren: false },
  ),
  {
    name: "CopyButton",
    label: "Copy Button",
    category: "inputs",
    description: "One-click clipboard copy button",
    icon: "IconCopy",
    component: CopyButton,
    acceptsChildren: false,
    props: [
      {
        name: "value",
        label: "Text to Copy",
        kind: "string",
        defaultValue: "Copied text",
      },
    ],
    defaultProps: { value: "Copied text" },
  },
  {
    name: "Input",
    label: "Input",
    category: "inputs",
    description: "Single-line text input",
    icon: "IconCursorText",
    component: Input,
    acceptsChildren: false,
    props: [
      {
        name: "placeholder",
        label: "Placeholder",
        kind: "string",
        defaultValue: "Enter text...",
      },
      {
        name: "size",
        label: "Size",
        kind: "enum",
        options: ["s", "m", "l"],
        defaultValue: "m",
      },
      {
        name: "variant",
        label: "Variant",
        kind: "enum",
        options: ["default", "filled", "outline", "ghost"],
        defaultValue: "default",
      },
      {
        name: "disabled",
        label: "Disabled",
        kind: "boolean",
        defaultValue: false,
      },
    ],
    defaultProps: { placeholder: "Enter text..." },
  },
  simpleSubcomponent(
    "InputGroup",
    "Input Group",
    "inputs",
    "Input",
    InputGroup,
  ),
  simpleSubcomponent(
    "InputGroupAddon",
    "InputGroup Addon",
    "inputs",
    "Input",
    InputGroupAddon,
  ),
  simpleSubcomponent(
    "InputGroupButton",
    "InputGroup Button",
    "inputs",
    "Input",
    InputGroupButton,
    { textContent: true },
  ),
  simpleSubcomponent(
    "InputGroupInput",
    "InputGroup Input",
    "inputs",
    "Input",
    InputGroupInput,
    { acceptsChildren: false },
  ),
  simpleSubcomponent(
    "InputGroupText",
    "InputGroup Text",
    "inputs",
    "Input",
    InputGroupText,
    { textContent: true },
  ),
  simpleSubcomponent(
    "InputGroupTextarea",
    "InputGroup Textarea",
    "inputs",
    "Input",
    InputGroupTextarea,
    { acceptsChildren: false },
  ),
  {
    name: "InputCode",
    label: "Input Code (OTP)",
    category: "inputs",
    description: "Segmented verification code input",
    icon: "IconQrcode",
    component: InputCode,
    acceptsChildren: true,
    subcomponents: ["InputCodeGroup", "InputCodeSlot", "InputCodeSeparator"],
    props: [
      { name: "maxLength", label: "Length", kind: "number", defaultValue: 6 },
    ],
    defaultProps: { maxLength: 6 },
    defaultChildren: [
      {
        type: "InputCodeGroup",
        children: [
          { type: "InputCodeSlot", props: { index: 0 } },
          { type: "InputCodeSlot", props: { index: 1 } },
          { type: "InputCodeSlot", props: { index: 2 } },
          { type: "InputCodeSeparator" },
          { type: "InputCodeSlot", props: { index: 3 } },
          { type: "InputCodeSlot", props: { index: 4 } },
          { type: "InputCodeSlot", props: { index: 5 } },
        ],
      },
    ],
  },
  simpleSubcomponent(
    "InputCodeGroup",
    "InputCode Group",
    "inputs",
    "InputCode",
    InputCodeGroup,
  ),
  simpleSubcomponent(
    "InputCodeSlot",
    "InputCode Slot",
    "inputs",
    "InputCode",
    InputCodeSlot,
    {
      acceptsChildren: false,
      props: [
        { name: "index", label: "Index", kind: "number", defaultValue: 0 },
      ],
    },
  ),
  simpleSubcomponent(
    "InputCodeSeparator",
    "InputCode Separator",
    "inputs",
    "InputCode",
    InputCodeSeparator,
    { acceptsChildren: false },
  ),
  {
    name: "PasswordInput",
    label: "Password Input",
    category: "inputs",
    description: "Password input with visibility toggle",
    icon: "IconShieldCode",
    component: PasswordInput,
    acceptsChildren: false,
    props: [
      {
        name: "placeholder",
        label: "Placeholder",
        kind: "string",
        defaultValue: "Password",
      },
    ],
  },
  {
    name: "PasswordStrength",
    label: "Password Strength",
    category: "inputs",
    description: "Password strength meter",
    icon: "IconShieldCheck",
    component: PasswordStrength,
    acceptsChildren: false,
    props: [
      { name: "value", label: "Value", kind: "string", defaultValue: "" },
    ],
  },
  {
    name: "Textarea",
    label: "Textarea",
    category: "inputs",
    description: "Multi-line text area",
    icon: "IconFilePencil",
    component: Textarea,
    acceptsChildren: false,
    props: [
      {
        name: "placeholder",
        label: "Placeholder",
        kind: "string",
        defaultValue: "Write something...",
      },
      { name: "rows", label: "Rows", kind: "number", defaultValue: 3 },
      {
        name: "disabled",
        label: "Disabled",
        kind: "boolean",
        defaultValue: false,
      },
    ],
  },
  {
    name: "Checkbox",
    label: "Checkbox",
    category: "inputs",
    description: "Boolean checkbox control",
    icon: "IconCheckbox",
    component: Checkbox,
    acceptsChildren: false,
    props: [
      {
        name: "defaultChecked",
        label: "Default Checked",
        kind: "boolean",
        defaultValue: false,
      },
      {
        name: "disabled",
        label: "Disabled",
        kind: "boolean",
        defaultValue: false,
      },
    ],
  },
  {
    name: "Switch",
    label: "Switch",
    category: "inputs",
    description: "Toggle switch",
    icon: "IconToggleRight",
    component: Switch,
    acceptsChildren: false,
    props: [
      {
        name: "defaultChecked",
        label: "Default Checked",
        kind: "boolean",
        defaultValue: false,
      },
      {
        name: "size",
        label: "Size",
        kind: "enum",
        options: SIZES_SML,
        defaultValue: "m",
      },
      {
        name: "disabled",
        label: "Disabled",
        kind: "boolean",
        defaultValue: false,
      },
    ],
  },
  {
    name: "Slider",
    label: "Slider",
    category: "inputs",
    description: "Range slider control",
    icon: "IconArrowsSort",
    component: Slider,
    acceptsChildren: false,
    props: [
      { name: "min", label: "Min", kind: "number", defaultValue: 0 },
      { name: "max", label: "Max", kind: "number", defaultValue: 100 },
      { name: "step", label: "Step", kind: "number", defaultValue: 1 },
    ],
  },
  {
    name: "RadioGroup",
    label: "Radio Group",
    category: "inputs",
    description: "Single-choice radio button group",
    icon: "IconListCheck",
    component: RadioGroup,
    acceptsChildren: true,
    subcomponents: ["RadioGroupItem"],
    props: [
      {
        name: "defaultValue",
        label: "Default Value",
        kind: "string",
        defaultValue: "opt-1",
      },
    ],
    defaultChildren: [
      { type: "RadioGroupItem", props: { value: "opt-1" } },
      { type: "RadioGroupItem", props: { value: "opt-2" } },
    ],
  },
  simpleSubcomponent(
    "RadioGroupItem",
    "Radio Group Item",
    "inputs",
    "RadioGroup",
    RadioGroupItem,
    {
      acceptsChildren: false,
      props: [
        {
          name: "value",
          label: "Value",
          kind: "string",
          defaultValue: "opt-1",
        },
      ],
    },
  ),
  {
    name: "Select",
    label: "Select",
    category: "inputs",
    description: "Accessible dropdown select",
    icon: "IconList",
    component: Select,
    acceptsChildren: true,
    subcomponents: [
      "SelectTrigger",
      "SelectValue",
      "SelectContent",
      "SelectItem",
      "SelectGroup",
      "SelectLabel",
      "SelectSeparator",
    ],
    props: [
      {
        name: "defaultValue",
        label: "Default Value",
        kind: "string",
        defaultValue: "option-1",
      },
    ],
    defaultChildren: [
      {
        type: "SelectTrigger",
        children: [
          { type: "SelectValue", props: { placeholder: "Choose..." } },
        ],
      },
      {
        type: "SelectContent",
        children: [
          {
            type: "SelectItem",
            props: { value: "option-1" },
            children: ["Option 1"],
          },
          {
            type: "SelectItem",
            props: { value: "option-2" },
            children: ["Option 2"],
          },
        ],
      },
    ],
  },
  simpleSubcomponent(
    "SelectTrigger",
    "Select Trigger",
    "inputs",
    "Select",
    SelectTrigger,
  ),
  simpleSubcomponent(
    "SelectValue",
    "Select Value",
    "inputs",
    "Select",
    SelectValue,
    {
      acceptsChildren: false,
      props: [{ name: "placeholder", label: "Placeholder", kind: "string" }],
    },
  ),
  simpleSubcomponent(
    "SelectContent",
    "Select Content",
    "inputs",
    "Select",
    SelectContent,
  ),
  simpleSubcomponent(
    "SelectItem",
    "Select Item",
    "inputs",
    "Select",
    SelectItem,
    {
      textContent: true,
      props: [
        {
          name: "value",
          label: "Value",
          kind: "string",
          defaultValue: "option-1",
        },
      ],
    },
  ),
  simpleSubcomponent(
    "SelectGroup",
    "Select Group",
    "inputs",
    "Select",
    SelectGroup,
  ),
  simpleSubcomponent(
    "SelectLabel",
    "Select Label",
    "inputs",
    "Select",
    SelectLabel,
    { textContent: true },
  ),
  simpleSubcomponent(
    "SelectSeparator",
    "Select Separator",
    "inputs",
    "Select",
    SelectSeparator,
    { acceptsChildren: false },
  ),
  {
    name: "NativeSelect",
    label: "Native Select",
    category: "inputs",
    description: "Native HTML select styled with Hephaestus tokens",
    icon: "IconList",
    component: NativeSelect,
    acceptsChildren: true,
    subcomponents: ["NativeSelectOption", "NativeSelectOptGroup"],
    props: [
      {
        name: "disabled",
        label: "Disabled",
        kind: "boolean",
        defaultValue: false,
      },
    ],
    defaultChildren: [
      {
        type: "NativeSelectOption",
        props: { value: "a" },
        children: ["Option A"],
      },
      {
        type: "NativeSelectOption",
        props: { value: "b" },
        children: ["Option B"],
      },
    ],
  },
  simpleSubcomponent(
    "NativeSelectOption",
    "NativeSelect Option",
    "inputs",
    "NativeSelect",
    NativeSelectOption,
    {
      textContent: true,
      props: [{ name: "value", label: "Value", kind: "string" }],
    },
  ),
  simpleSubcomponent(
    "NativeSelectOptGroup",
    "NativeSelect OptGroup",
    "inputs",
    "NativeSelect",
    NativeSelectOptGroup,
    {
      props: [{ name: "label", label: "Label", kind: "string" }],
    },
  ),
  {
    name: "Combobox",
    label: "Combobox",
    category: "inputs",
    description: "Searchable autocomplete combobox",
    icon: "IconSearch",
    component: Combobox,
    acceptsChildren: true,
    subcomponents: [
      "ComboboxInput",
      "ComboboxContent",
      "ComboboxList",
      "ComboboxItem",
      "ComboboxGroup",
      "ComboboxLabel",
      "ComboboxCollection",
      "ComboboxEmpty",
      "ComboboxSeparator",
      "ComboboxChips",
      "ComboboxChip",
      "ComboboxChipList",
      "ComboboxChipsInput",
      "ComboboxTrigger",
      "ComboboxValue",
    ],
    props: [],
  },
  simpleSubcomponent(
    "ComboboxInput",
    "Combobox Input",
    "inputs",
    "Combobox",
    ComboboxInput,
    { acceptsChildren: false },
  ),
  simpleSubcomponent(
    "ComboboxContent",
    "Combobox Content",
    "inputs",
    "Combobox",
    ComboboxContent,
  ),
  simpleSubcomponent(
    "ComboboxList",
    "Combobox List",
    "inputs",
    "Combobox",
    ComboboxList,
  ),
  simpleSubcomponent(
    "ComboboxItem",
    "Combobox Item",
    "inputs",
    "Combobox",
    ComboboxItem,
    { textContent: true },
  ),
  simpleSubcomponent(
    "ComboboxGroup",
    "Combobox Group",
    "inputs",
    "Combobox",
    ComboboxGroup,
  ),
  simpleSubcomponent(
    "ComboboxLabel",
    "Combobox Label",
    "inputs",
    "Combobox",
    ComboboxLabel,
    { textContent: true },
  ),
  simpleSubcomponent(
    "ComboboxCollection",
    "Combobox Collection",
    "inputs",
    "Combobox",
    ComboboxCollection,
  ),
  simpleSubcomponent(
    "ComboboxEmpty",
    "Combobox Empty",
    "inputs",
    "Combobox",
    ComboboxEmpty,
    { textContent: true },
  ),
  simpleSubcomponent(
    "ComboboxSeparator",
    "Combobox Separator",
    "inputs",
    "Combobox",
    ComboboxSeparator,
    { acceptsChildren: false },
  ),
  simpleSubcomponent(
    "ComboboxChips",
    "Combobox Chips",
    "inputs",
    "Combobox",
    ComboboxChips,
  ),
  simpleSubcomponent(
    "ComboboxChip",
    "Combobox Chip",
    "inputs",
    "Combobox",
    ComboboxChip,
    { textContent: true },
  ),
  simpleSubcomponent(
    "ComboboxChipList",
    "Combobox Chip List",
    "inputs",
    "Combobox",
    ComboboxChipList,
  ),
  simpleSubcomponent(
    "ComboboxChipsInput",
    "Combobox Chips Input",
    "inputs",
    "Combobox",
    ComboboxChipsInput,
    { acceptsChildren: false },
  ),
  simpleSubcomponent(
    "ComboboxTrigger",
    "Combobox Trigger",
    "inputs",
    "Combobox",
    ComboboxTrigger,
  ),
  simpleSubcomponent(
    "ComboboxValue",
    "Combobox Value",
    "inputs",
    "Combobox",
    ComboboxValue,
    { acceptsChildren: false },
  ),
  {
    name: "Toggle",
    label: "Toggle",
    category: "inputs",
    description: "Two-state pressed button",
    icon: "IconToggleLeft",
    component: Toggle,
    acceptsChildren: true,
    textContent: true,
    subcomponents: ["ToggleGroup", "ToggleGroupItem"],
    props: [
      {
        name: "variant",
        label: "Variant",
        kind: "enum",
        options: ["default", "outline"],
        defaultValue: "default",
      },
      {
        name: "size",
        label: "Size",
        kind: "enum",
        options: SIZES_SML,
        defaultValue: "m",
      },
    ],
    defaultChildren: ["Toggle"],
  },
  simpleSubcomponent(
    "ToggleGroup",
    "Toggle Group",
    "inputs",
    "Toggle",
    ToggleGroup,
    {
      props: [
        {
          name: "type",
          label: "Type",
          kind: "enum",
          options: ["single", "multiple"],
          defaultValue: "single",
        },
      ],
    },
  ),
  simpleSubcomponent(
    "ToggleGroupItem",
    "Toggle Group Item",
    "inputs",
    "Toggle",
    ToggleGroupItem,
    {
      textContent: true,
      props: [
        { name: "value", label: "Value", kind: "string", defaultValue: "a" },
      ],
    },
  ),
  {
    name: "Field",
    label: "Field",
    category: "inputs",
    description: "Form field wrapper with label, description, and error",
    icon: "IconForms",
    component: Field,
    acceptsChildren: true,
    subcomponents: [
      "FieldSet",
      "FieldLegend",
      "FieldGroup",
      "FieldContent",
      "FieldLabel",
      "FieldTitle",
      "FieldDescription",
      "FieldSeparator",
      "FieldError",
    ],
    props: [
      {
        name: "orientation",
        label: "Orientation",
        kind: "enum",
        options: ["vertical", "horizontal", "responsive"],
        defaultValue: "vertical",
      },
    ],
    defaultChildren: [
      { type: "FieldLabel", children: ["Field Label"] },
      { type: "Input", props: { placeholder: "Enter value..." } },
      { type: "FieldDescription", children: ["Helper text."] },
    ],
  },
  simpleSubcomponent("FieldSet", "Field Set", "inputs", "Field", FieldSet),
  simpleSubcomponent(
    "FieldLegend",
    "Field Legend",
    "inputs",
    "Field",
    FieldLegend,
    { textContent: true },
  ),
  simpleSubcomponent(
    "FieldGroup",
    "Field Group",
    "inputs",
    "Field",
    FieldGroup,
  ),
  simpleSubcomponent(
    "FieldContent",
    "Field Content",
    "inputs",
    "Field",
    FieldContent,
  ),
  simpleSubcomponent(
    "FieldLabel",
    "Field Label",
    "inputs",
    "Field",
    FieldLabel,
    { textContent: true },
  ),
  simpleSubcomponent(
    "FieldTitle",
    "Field Title",
    "inputs",
    "Field",
    FieldTitle,
    { textContent: true },
  ),
  simpleSubcomponent(
    "FieldDescription",
    "Field Description",
    "inputs",
    "Field",
    FieldDescription,
    { textContent: true },
  ),
  simpleSubcomponent(
    "FieldSeparator",
    "Field Separator",
    "inputs",
    "Field",
    FieldSeparator,
    { acceptsChildren: false },
  ),
  simpleSubcomponent(
    "FieldError",
    "Field Error",
    "inputs",
    "Field",
    FieldError,
    { textContent: true },
  ),
  {
    name: "ColorSelector",
    label: "Color Selector",
    category: "inputs",
    description: "Hephaestus color palette picker",
    icon: "IconSparkles",
    component: ColorSelector,
    acceptsChildren: false,
    props: [{ name: "value", label: "Color", kind: "color" }],
  },
  {
    name: "IconSelector",
    label: "Icon Selector",
    category: "inputs",
    description: "Searchable Hephaestus icon picker",
    icon: "IconSearch",
    component: IconSelector,
    acceptsChildren: false,
    props: [{ name: "value", label: "Icon", kind: "icon" }],
  },
  {
    name: "Calendar",
    label: "Calendar",
    category: "inputs",
    description: "Date picker calendar",
    icon: "IconCalendar",
    component: Calendar,
    lazy: true,
    acceptsChildren: false,
    props: [
      {
        name: "mode",
        label: "Mode",
        kind: "enum",
        options: ["single", "multiple", "range"],
        defaultValue: "single",
      },
    ],
  },
  {
    name: "Questionnaire",
    label: "Questionnaire",
    category: "inputs",
    description: "Multi-step interactive questionnaire",
    icon: "IconListCheck",
    component: Questionnaire,
    acceptsChildren: true,
    subcomponents: [
      "QuestionnaireItem",
      "QuestionnaireTitle",
      "QuestionnaireDescription",
      "QuestionnaireChoices",
      "QuestionnaireChoice",
      "QuestionnaireChoiceDescription",
      "QuestionnaireInput",
      "QuestionnaireError",
      "QuestionnaireProgress",
      "QuestionnaireActions",
      "QuestionnairePrevious",
      "QuestionnaireNext",
      "QuestionnaireSkip",
      "QuestionnaireSubmit",
    ],
    props: [],
  },
  simpleSubcomponent(
    "QuestionnaireItem",
    "Questionnaire Item",
    "inputs",
    "Questionnaire",
    QuestionnaireItem,
  ),
  simpleSubcomponent(
    "QuestionnaireTitle",
    "Questionnaire Title",
    "inputs",
    "Questionnaire",
    QuestionnaireTitle,
    { textContent: true },
  ),
  simpleSubcomponent(
    "QuestionnaireDescription",
    "Questionnaire Description",
    "inputs",
    "Questionnaire",
    QuestionnaireDescription,
    { textContent: true },
  ),
  simpleSubcomponent(
    "QuestionnaireChoices",
    "Questionnaire Choices",
    "inputs",
    "Questionnaire",
    QuestionnaireChoices,
  ),
  simpleSubcomponent(
    "QuestionnaireChoice",
    "Questionnaire Choice",
    "inputs",
    "Questionnaire",
    QuestionnaireChoice,
    { textContent: true },
  ),
  simpleSubcomponent(
    "QuestionnaireChoiceDescription",
    "Questionnaire Choice Description",
    "inputs",
    "Questionnaire",
    QuestionnaireChoiceDescription,
    { textContent: true },
  ),
  simpleSubcomponent(
    "QuestionnaireInput",
    "Questionnaire Input",
    "inputs",
    "Questionnaire",
    QuestionnaireInput,
    { acceptsChildren: false },
  ),
  simpleSubcomponent(
    "QuestionnaireError",
    "Questionnaire Error",
    "inputs",
    "Questionnaire",
    QuestionnaireError,
    { textContent: true },
  ),
  simpleSubcomponent(
    "QuestionnaireProgress",
    "Questionnaire Progress",
    "inputs",
    "Questionnaire",
    QuestionnaireProgress,
    { acceptsChildren: false },
  ),
  simpleSubcomponent(
    "QuestionnaireActions",
    "Questionnaire Actions",
    "inputs",
    "Questionnaire",
    QuestionnaireActions,
  ),
  simpleSubcomponent(
    "QuestionnairePrevious",
    "Questionnaire Previous",
    "inputs",
    "Questionnaire",
    QuestionnairePrevious,
    { textContent: true },
  ),
  simpleSubcomponent(
    "QuestionnaireNext",
    "Questionnaire Next",
    "inputs",
    "Questionnaire",
    QuestionnaireNext,
    { textContent: true },
  ),
  simpleSubcomponent(
    "QuestionnaireSkip",
    "Questionnaire Skip",
    "inputs",
    "Questionnaire",
    QuestionnaireSkip,
    { textContent: true },
  ),
  simpleSubcomponent(
    "QuestionnaireSubmit",
    "Questionnaire Submit",
    "inputs",
    "Questionnaire",
    QuestionnaireSubmit,
    { textContent: true },
  ),

  // =========================================================================
  // Overlays
  // =========================================================================
  {
    name: "Dialog",
    label: "Dialog",
    category: "overlays",
    description: "Modal dialog overlay",
    icon: "IconLayersLinked",
    component: Dialog,
    acceptsChildren: true,
    subcomponents: [
      "DialogTrigger",
      "DialogContent",
      "DialogHeader",
      "DialogTitle",
      "DialogDescription",
      "DialogFooter",
      "DialogAction",
      "DialogCancel",
    ],
    props: [
      {
        name: "defaultOpen",
        label: "Default Open",
        kind: "boolean",
        defaultValue: false,
      },
    ],
    defaultChildren: [
      {
        type: "DialogTrigger",
        children: [{ type: "Button", children: ["Open Dialog"] }],
      },
      {
        type: "DialogContent",
        children: [
          {
            type: "DialogHeader",
            children: [
              { type: "DialogTitle", children: ["Dialog Title"] },
              { type: "DialogDescription", children: ["Dialog description."] },
            ],
          },
        ],
      },
    ],
  },
  simpleSubcomponent(
    "DialogTrigger",
    "Dialog Trigger",
    "overlays",
    "Dialog",
    DialogTrigger,
  ),
  simpleSubcomponent(
    "DialogContent",
    "Dialog Content",
    "overlays",
    "Dialog",
    DialogContent,
  ),
  simpleSubcomponent(
    "DialogHeader",
    "Dialog Header",
    "overlays",
    "Dialog",
    DialogHeader,
  ),
  simpleSubcomponent(
    "DialogTitle",
    "Dialog Title",
    "overlays",
    "Dialog",
    DialogTitle,
    { textContent: true },
  ),
  simpleSubcomponent(
    "DialogDescription",
    "Dialog Description",
    "overlays",
    "Dialog",
    DialogDescription,
    { textContent: true },
  ),
  simpleSubcomponent(
    "DialogFooter",
    "Dialog Footer",
    "overlays",
    "Dialog",
    DialogFooter,
  ),
  simpleSubcomponent(
    "DialogAction",
    "Dialog Action",
    "overlays",
    "Dialog",
    DialogAction,
    { textContent: true },
  ),
  simpleSubcomponent(
    "DialogCancel",
    "Dialog Cancel",
    "overlays",
    "Dialog",
    DialogCancel,
    { textContent: true },
  ),
  {
    name: "Drawer",
    label: "Drawer",
    category: "overlays",
    description: "Slide-out drawer panel",
    icon: "IconLayoutBottombar",
    component: Drawer,
    acceptsChildren: true,
    subcomponents: [
      "DrawerTrigger",
      "DrawerContent",
      "DrawerHeader",
      "DrawerTitle",
      "DrawerDescription",
      "DrawerFooter",
      "DrawerClose",
    ],
    props: [],
  },
  simpleSubcomponent(
    "DrawerTrigger",
    "Drawer Trigger",
    "overlays",
    "Drawer",
    DrawerTrigger,
  ),
  simpleSubcomponent(
    "DrawerContent",
    "Drawer Content",
    "overlays",
    "Drawer",
    DrawerContent,
  ),
  simpleSubcomponent(
    "DrawerHeader",
    "Drawer Header",
    "overlays",
    "Drawer",
    DrawerHeader,
  ),
  simpleSubcomponent(
    "DrawerTitle",
    "Drawer Title",
    "overlays",
    "Drawer",
    DrawerTitle,
    { textContent: true },
  ),
  simpleSubcomponent(
    "DrawerDescription",
    "Drawer Description",
    "overlays",
    "Drawer",
    DrawerDescription,
    { textContent: true },
  ),
  simpleSubcomponent(
    "DrawerFooter",
    "Drawer Footer",
    "overlays",
    "Drawer",
    DrawerFooter,
  ),
  simpleSubcomponent(
    "DrawerClose",
    "Drawer Close",
    "overlays",
    "Drawer",
    DrawerClose,
    { textContent: true },
  ),
  {
    name: "Sheet",
    label: "Sheet",
    category: "overlays",
    description: "Edge-anchored slide-over sheet",
    icon: "IconLayoutSidebarRight",
    component: Sheet,
    acceptsChildren: true,
    subcomponents: [
      "SheetTrigger",
      "SheetContent",
      "SheetHeader",
      "SheetTitle",
      "SheetDescription",
      "SheetFooter",
      "SheetClose",
    ],
    props: [],
  },
  simpleSubcomponent(
    "SheetTrigger",
    "Sheet Trigger",
    "overlays",
    "Sheet",
    SheetTrigger,
  ),
  simpleSubcomponent(
    "SheetContent",
    "Sheet Content",
    "overlays",
    "Sheet",
    SheetContent,
    {
      props: [
        {
          name: "side",
          label: "Side",
          kind: "enum",
          options: ["top", "right", "bottom", "left"],
          defaultValue: "right",
        },
      ],
    },
  ),
  simpleSubcomponent(
    "SheetHeader",
    "Sheet Header",
    "overlays",
    "Sheet",
    SheetHeader,
  ),
  simpleSubcomponent(
    "SheetTitle",
    "Sheet Title",
    "overlays",
    "Sheet",
    SheetTitle,
    { textContent: true },
  ),
  simpleSubcomponent(
    "SheetDescription",
    "Sheet Description",
    "overlays",
    "Sheet",
    SheetDescription,
    { textContent: true },
  ),
  simpleSubcomponent(
    "SheetFooter",
    "Sheet Footer",
    "overlays",
    "Sheet",
    SheetFooter,
  ),
  simpleSubcomponent(
    "SheetClose",
    "Sheet Close",
    "overlays",
    "Sheet",
    SheetClose,
    { textContent: true },
  ),
  {
    name: "Popover",
    label: "Popover",
    category: "overlays",
    description: "Anchored floating popover",
    icon: "IconMessageCircle",
    component: Popover,
    acceptsChildren: true,
    subcomponents: [
      "PopoverTrigger",
      "PopoverContent",
      "PopoverHeader",
      "PopoverTitle",
      "PopoverDescription",
      "PopoverClose",
    ],
    props: [],
  },
  simpleSubcomponent(
    "PopoverTrigger",
    "Popover Trigger",
    "overlays",
    "Popover",
    PopoverTrigger,
  ),
  simpleSubcomponent(
    "PopoverContent",
    "Popover Content",
    "overlays",
    "Popover",
    PopoverContent,
  ),
  simpleSubcomponent(
    "PopoverHeader",
    "Popover Header",
    "overlays",
    "Popover",
    PopoverHeader,
  ),
  simpleSubcomponent(
    "PopoverTitle",
    "Popover Title",
    "overlays",
    "Popover",
    PopoverTitle,
    { textContent: true },
  ),
  simpleSubcomponent(
    "PopoverDescription",
    "Popover Description",
    "overlays",
    "Popover",
    PopoverDescription,
    { textContent: true },
  ),
  simpleSubcomponent(
    "PopoverClose",
    "Popover Close",
    "overlays",
    "Popover",
    PopoverClose,
  ),
  {
    name: "HoverCard",
    label: "Hover Card",
    category: "overlays",
    description: "Preview card shown on hover",
    icon: "IconEye",
    component: HoverCard,
    acceptsChildren: true,
    subcomponents: ["HoverCardTrigger", "HoverCardContent"],
    props: [],
  },
  simpleSubcomponent(
    "HoverCardTrigger",
    "HoverCard Trigger",
    "overlays",
    "HoverCard",
    HoverCardTrigger,
  ),
  simpleSubcomponent(
    "HoverCardContent",
    "HoverCard Content",
    "overlays",
    "HoverCard",
    HoverCardContent,
  ),
  {
    name: "Tooltip",
    label: "Tooltip",
    category: "overlays",
    description: "Contextual hover/focus tooltip",
    icon: "IconMessageDots",
    component: Tooltip,
    acceptsChildren: true,
    subcomponents: ["TooltipTrigger", "TooltipContent"],
    props: [],
  },
  simpleSubcomponent(
    "TooltipTrigger",
    "Tooltip Trigger",
    "overlays",
    "Tooltip",
    TooltipTrigger,
  ),
  simpleSubcomponent(
    "TooltipContent",
    "Tooltip Content",
    "overlays",
    "Tooltip",
    TooltipContent,
    { textContent: true },
  ),
  {
    name: "Dropdown",
    label: "Dropdown",
    category: "overlays",
    description: "Action menu triggered by a button",
    icon: "IconLayoutNavbar",
    component: Dropdown,
    acceptsChildren: true,
    subcomponents: [
      "DropdownTrigger",
      "DropdownContent",
      "DropdownGroup",
      "DropdownLabel",
      "DropdownItem",
      "DropdownCheckboxItem",
      "DropdownRadioGroup",
      "DropdownRadioItem",
      "DropdownSeparator",
      "DropdownShortcut",
      "DropdownSub",
      "DropdownSubTrigger",
      "DropdownSubContent",
    ],
    props: [],
  },
  simpleSubcomponent(
    "DropdownTrigger",
    "Dropdown Trigger",
    "overlays",
    "Dropdown",
    DropdownTrigger,
  ),
  simpleSubcomponent(
    "DropdownContent",
    "Dropdown Content",
    "overlays",
    "Dropdown",
    DropdownContent,
  ),
  simpleSubcomponent(
    "DropdownGroup",
    "Dropdown Group",
    "overlays",
    "Dropdown",
    DropdownGroup,
  ),
  simpleSubcomponent(
    "DropdownLabel",
    "Dropdown Label",
    "overlays",
    "Dropdown",
    DropdownLabel,
    { textContent: true },
  ),
  simpleSubcomponent(
    "DropdownItem",
    "Dropdown Item",
    "overlays",
    "Dropdown",
    DropdownItem,
    { textContent: true },
  ),
  simpleSubcomponent(
    "DropdownCheckboxItem",
    "Dropdown Checkbox Item",
    "overlays",
    "Dropdown",
    DropdownCheckboxItem,
    { textContent: true },
  ),
  simpleSubcomponent(
    "DropdownRadioGroup",
    "Dropdown Radio Group",
    "overlays",
    "Dropdown",
    DropdownRadioGroup,
  ),
  simpleSubcomponent(
    "DropdownRadioItem",
    "Dropdown Radio Item",
    "overlays",
    "Dropdown",
    DropdownRadioItem,
    { textContent: true },
  ),
  simpleSubcomponent(
    "DropdownSeparator",
    "Dropdown Separator",
    "overlays",
    "Dropdown",
    DropdownSeparator,
    { acceptsChildren: false },
  ),
  simpleSubcomponent(
    "DropdownShortcut",
    "Dropdown Shortcut",
    "overlays",
    "Dropdown",
    DropdownShortcut,
    { textContent: true },
  ),
  simpleSubcomponent(
    "DropdownSub",
    "Dropdown Sub",
    "overlays",
    "Dropdown",
    DropdownSub,
  ),
  simpleSubcomponent(
    "DropdownSubTrigger",
    "Dropdown Sub Trigger",
    "overlays",
    "Dropdown",
    DropdownSubTrigger,
    { textContent: true },
  ),
  simpleSubcomponent(
    "DropdownSubContent",
    "Dropdown Sub Content",
    "overlays",
    "Dropdown",
    DropdownSubContent,
  ),
  {
    name: "ContextMenu",
    label: "Context Menu",
    category: "overlays",
    description: "Right-click context menu",
    icon: "IconClick",
    component: ContextMenu,
    acceptsChildren: true,
    subcomponents: [
      "ContextMenuTrigger",
      "ContextMenuContent",
      "ContextMenuItem",
      "ContextMenuGroup",
      "ContextMenuLabel",
      "ContextMenuSeparator",
      "ContextMenuShortcut",
      "ContextMenuSub",
      "ContextMenuSubTrigger",
      "ContextMenuSubContent",
      "ContextMenuCheckboxItem",
    ],
    props: [],
  },
  simpleSubcomponent(
    "ContextMenuTrigger",
    "ContextMenu Trigger",
    "overlays",
    "ContextMenu",
    ContextMenuTrigger,
  ),
  simpleSubcomponent(
    "ContextMenuContent",
    "ContextMenu Content",
    "overlays",
    "ContextMenu",
    ContextMenuContent,
  ),
  simpleSubcomponent(
    "ContextMenuItem",
    "ContextMenu Item",
    "overlays",
    "ContextMenu",
    ContextMenuItem,
    { textContent: true },
  ),
  simpleSubcomponent(
    "ContextMenuGroup",
    "ContextMenu Group",
    "overlays",
    "ContextMenu",
    ContextMenuGroup,
  ),
  simpleSubcomponent(
    "ContextMenuLabel",
    "ContextMenu Label",
    "overlays",
    "ContextMenu",
    ContextMenuLabel,
    { textContent: true },
  ),
  simpleSubcomponent(
    "ContextMenuSeparator",
    "ContextMenu Separator",
    "overlays",
    "ContextMenu",
    ContextMenuSeparator,
    { acceptsChildren: false },
  ),
  simpleSubcomponent(
    "ContextMenuShortcut",
    "ContextMenu Shortcut",
    "overlays",
    "ContextMenu",
    ContextMenuShortcut,
    { textContent: true },
  ),
  simpleSubcomponent(
    "ContextMenuSub",
    "ContextMenu Sub",
    "overlays",
    "ContextMenu",
    ContextMenuSub,
  ),
  simpleSubcomponent(
    "ContextMenuSubTrigger",
    "ContextMenu Sub Trigger",
    "overlays",
    "ContextMenu",
    ContextMenuSubTrigger,
    { textContent: true },
  ),
  simpleSubcomponent(
    "ContextMenuSubContent",
    "ContextMenu Sub Content",
    "overlays",
    "ContextMenu",
    ContextMenuSubContent,
  ),
  simpleSubcomponent(
    "ContextMenuCheckboxItem",
    "ContextMenu Checkbox Item",
    "overlays",
    "ContextMenu",
    ContextMenuCheckboxItem,
    { textContent: true },
  ),
  {
    name: "Command",
    label: "Command Palette",
    category: "overlays",
    description: "Searchable command menu",
    icon: "IconInputSearch",
    component: Command,
    lazy: true,
    acceptsChildren: true,
    subcomponents: [
      "CommandDialog",
      "CommandInput",
      "CommandList",
      "CommandEmpty",
      "CommandGroup",
      "CommandItem",
      "CommandShortcut",
      "CommandSeparator",
    ],
    props: [],
  },
  simpleSubcomponent(
    "CommandDialog",
    "Command Dialog",
    "overlays",
    "Command",
    CommandDialog,
    { lazy: true },
  ),
  simpleSubcomponent(
    "CommandInput",
    "Command Input",
    "overlays",
    "Command",
    CommandInput,
    { lazy: true, acceptsChildren: false },
  ),
  simpleSubcomponent(
    "CommandList",
    "Command List",
    "overlays",
    "Command",
    CommandList,
    { lazy: true },
  ),
  simpleSubcomponent(
    "CommandEmpty",
    "Command Empty",
    "overlays",
    "Command",
    CommandEmpty,
    { lazy: true, textContent: true },
  ),
  simpleSubcomponent(
    "CommandGroup",
    "Command Group",
    "overlays",
    "Command",
    CommandGroup,
    { lazy: true },
  ),
  simpleSubcomponent(
    "CommandItem",
    "Command Item",
    "overlays",
    "Command",
    CommandItem,
    { lazy: true, textContent: true },
  ),
  simpleSubcomponent(
    "CommandShortcut",
    "Command Shortcut",
    "overlays",
    "Command",
    CommandShortcut,
    { lazy: true, textContent: true },
  ),
  simpleSubcomponent(
    "CommandSeparator",
    "Command Separator",
    "overlays",
    "Command",
    CommandSeparator,
    { lazy: true, acceptsChildren: false },
  ),
  {
    name: "RadialMenu",
    label: "Radial Menu",
    category: "overlays",
    description: "Circular radial action menu",
    icon: "IconCompass",
    component: RadialMenu,
    acceptsChildren: false,
    props: [{ name: "items", label: "Items (JSON)", kind: "json" }],
  },

  // =========================================================================
  // Navigation
  // =========================================================================
  {
    name: "Breadcrumb",
    label: "Breadcrumb",
    category: "navigation",
    description: "Hierarchical path navigation",
    icon: "IconArrowRight",
    component: Breadcrumb,
    acceptsChildren: true,
    subcomponents: [
      "BreadcrumbList",
      "BreadcrumbItem",
      "BreadcrumbLink",
      "BreadcrumbPage",
      "BreadcrumbSeparator",
      "BreadcrumbEllipsis",
    ],
    props: [],
    defaultChildren: [
      {
        type: "BreadcrumbList",
        children: [
          {
            type: "BreadcrumbItem",
            children: [
              {
                type: "BreadcrumbLink",
                props: { href: "/" },
                children: ["Home"],
              },
            ],
          },
          { type: "BreadcrumbSeparator" },
          {
            type: "BreadcrumbItem",
            children: [{ type: "BreadcrumbPage", children: ["Current"] }],
          },
        ],
      },
    ],
  },
  simpleSubcomponent(
    "BreadcrumbList",
    "Breadcrumb List",
    "navigation",
    "Breadcrumb",
    BreadcrumbList,
  ),
  simpleSubcomponent(
    "BreadcrumbItem",
    "Breadcrumb Item",
    "navigation",
    "Breadcrumb",
    BreadcrumbItem,
  ),
  simpleSubcomponent(
    "BreadcrumbLink",
    "Breadcrumb Link",
    "navigation",
    "Breadcrumb",
    BreadcrumbLink,
    {
      textContent: true,
      props: [
        { name: "href", label: "Href", kind: "string", defaultValue: "/" },
      ],
    },
  ),
  simpleSubcomponent(
    "BreadcrumbPage",
    "Breadcrumb Page",
    "navigation",
    "Breadcrumb",
    BreadcrumbPage,
    { textContent: true },
  ),
  simpleSubcomponent(
    "BreadcrumbSeparator",
    "Breadcrumb Separator",
    "navigation",
    "Breadcrumb",
    BreadcrumbSeparator,
    { acceptsChildren: false },
  ),
  simpleSubcomponent(
    "BreadcrumbEllipsis",
    "Breadcrumb Ellipsis",
    "navigation",
    "Breadcrumb",
    BreadcrumbEllipsis,
    { acceptsChildren: false },
  ),
  {
    name: "Pagination",
    label: "Pagination",
    category: "navigation",
    description: "Page-by-page navigation bar",
    icon: "IconListNumbers",
    component: Pagination,
    acceptsChildren: true,
    subcomponents: [
      "PaginationContent",
      "PaginationItem",
      "PaginationLink",
      "PaginationPrevious",
      "PaginationNext",
      "PaginationEllipsis",
    ],
    props: [],
  },
  simpleSubcomponent(
    "PaginationContent",
    "Pagination Content",
    "navigation",
    "Pagination",
    PaginationContent,
  ),
  simpleSubcomponent(
    "PaginationItem",
    "Pagination Item",
    "navigation",
    "Pagination",
    PaginationItem,
  ),
  simpleSubcomponent(
    "PaginationLink",
    "Pagination Link",
    "navigation",
    "Pagination",
    PaginationLink,
    { textContent: true },
  ),
  simpleSubcomponent(
    "PaginationPrevious",
    "Pagination Previous",
    "navigation",
    "Pagination",
    PaginationPrevious,
  ),
  simpleSubcomponent(
    "PaginationNext",
    "Pagination Next",
    "navigation",
    "Pagination",
    PaginationNext,
  ),
  simpleSubcomponent(
    "PaginationEllipsis",
    "Pagination Ellipsis",
    "navigation",
    "Pagination",
    PaginationEllipsis,
    { acceptsChildren: false },
  ),
  {
    name: "Dock",
    label: "Dock",
    category: "navigation",
    description: "Floating macOS-style dock bar",
    icon: "IconLayoutBottombar",
    component: Dock,
    acceptsChildren: true,
    subcomponents: ["DockItem"],
    props: [
      {
        name: "position",
        label: "Position",
        kind: "enum",
        options: ["bottom", "top", "left", "right"],
        defaultValue: "bottom",
      },
    ],
  },
  simpleSubcomponent("DockItem", "Dock Item", "navigation", "Dock", DockItem),
  {
    name: "Sidebar",
    label: "Sidebar",
    category: "navigation",
    description: "Collapsible navigation sidebar",
    icon: "IconLayoutSidebar",
    component: Sidebar,
    acceptsChildren: true,
    subcomponents: [
      "SidebarHeader",
      "SidebarContent",
      "SidebarFooter",
      "SidebarInset",
      "SidebarTrigger",
      "SidebarRail",
      "SidebarGroup",
      "SidebarGroupLabel",
      "SidebarMenu",
      "SidebarMenuItem",
      "SidebarMenuButton",
      "SidebarNav",
    ],
    props: [],
  },
  simpleSubcomponent(
    "SidebarHeader",
    "Sidebar Header",
    "navigation",
    "Sidebar",
    SidebarHeader,
  ),
  simpleSubcomponent(
    "SidebarContent",
    "Sidebar Content",
    "navigation",
    "Sidebar",
    SidebarContent,
  ),
  simpleSubcomponent(
    "SidebarFooter",
    "Sidebar Footer",
    "navigation",
    "Sidebar",
    SidebarFooter,
  ),
  simpleSubcomponent(
    "SidebarInset",
    "Sidebar Inset",
    "navigation",
    "Sidebar",
    SidebarInset,
  ),
  simpleSubcomponent(
    "SidebarTrigger",
    "Sidebar Trigger",
    "navigation",
    "Sidebar",
    SidebarTrigger,
  ),
  simpleSubcomponent(
    "SidebarRail",
    "Sidebar Rail",
    "navigation",
    "Sidebar",
    SidebarRail,
    { acceptsChildren: false },
  ),
  simpleSubcomponent(
    "SidebarGroup",
    "Sidebar Group",
    "navigation",
    "Sidebar",
    SidebarGroup,
  ),
  simpleSubcomponent(
    "SidebarGroupLabel",
    "Sidebar Group Label",
    "navigation",
    "Sidebar",
    SidebarGroupLabel,
    { textContent: true },
  ),
  simpleSubcomponent(
    "SidebarMenu",
    "Sidebar Menu",
    "navigation",
    "Sidebar",
    SidebarMenu,
  ),
  simpleSubcomponent(
    "SidebarMenuItem",
    "Sidebar Menu Item",
    "navigation",
    "Sidebar",
    SidebarMenuItem,
  ),
  simpleSubcomponent(
    "SidebarMenuButton",
    "Sidebar Menu Button",
    "navigation",
    "Sidebar",
    SidebarMenuButton,
    { textContent: true },
  ),
  simpleSubcomponent(
    "SidebarNav",
    "Sidebar Nav",
    "navigation",
    "Sidebar",
    SidebarNav,
    { acceptsChildren: false },
  ),

  // =========================================================================
  // Media
  // =========================================================================
  {
    name: "Carousel",
    label: "Carousel",
    category: "media",
    description: "Swipeable slide carousel",
    icon: "IconPhoto",
    component: Carousel,
    lazy: true,
    acceptsChildren: true,
    subcomponents: [
      "CarouselContent",
      "CarouselItem",
      "CarouselPrevious",
      "CarouselNext",
      "CarouselDots",
    ],
    props: [
      {
        name: "orientation",
        label: "Orientation",
        kind: "enum",
        options: ["horizontal", "vertical"],
        defaultValue: "horizontal",
      },
    ],
    defaultChildren: [
      {
        type: "CarouselContent",
        children: [
          {
            type: "CarouselItem",
            children: [
              {
                type: "Card",
                children: [
                  {
                    type: "CardContent",
                    children: [{ type: "Text", children: ["Slide 1"] }],
                  },
                ],
              },
            ],
          },
          {
            type: "CarouselItem",
            children: [
              {
                type: "Card",
                children: [
                  {
                    type: "CardContent",
                    children: [{ type: "Text", children: ["Slide 2"] }],
                  },
                ],
              },
            ],
          },
        ],
      },
      { type: "CarouselPrevious" },
      { type: "CarouselNext" },
    ],
  },
  simpleSubcomponent(
    "CarouselContent",
    "Carousel Content",
    "media",
    "Carousel",
    CarouselContent,
    { lazy: true },
  ),
  simpleSubcomponent(
    "CarouselItem",
    "Carousel Item",
    "media",
    "Carousel",
    CarouselItem,
    {
      lazy: true,
      props: [
        {
          name: "basis",
          label: "Slide Width",
          kind: "enum",
          options: ["full", "1/2", "1/3", "1/4", "1/5", "1/6", "1/8", "auto"],
          defaultValue: "full",
        },
      ],
    },
  ),
  simpleSubcomponent(
    "CarouselPrevious",
    "Carousel Previous",
    "media",
    "Carousel",
    CarouselPrevious,
    {
      lazy: true,
      acceptsChildren: false,
      props: [
        {
          name: "placement",
          label: "Placement",
          kind: "enum",
          options: ["outside", "inside"],
          defaultValue: "outside",
        },
      ],
    },
  ),
  simpleSubcomponent(
    "CarouselNext",
    "Carousel Next",
    "media",
    "Carousel",
    CarouselNext,
    {
      lazy: true,
      acceptsChildren: false,
      props: [
        {
          name: "placement",
          label: "Placement",
          kind: "enum",
          options: ["outside", "inside"],
          defaultValue: "outside",
        },
      ],
    },
  ),
  simpleSubcomponent(
    "CarouselDots",
    "Carousel Dots",
    "media",
    "Carousel",
    CarouselDots,
    { lazy: true, acceptsChildren: false },
  ),
  {
    name: "Attachment",
    label: "Attachment",
    category: "media",
    description: "File or media attachment card",
    icon: "IconFile",
    component: Attachment,
    acceptsChildren: true,
    subcomponents: [
      "AttachmentGroup",
      "AttachmentMedia",
      "AttachmentContent",
      "AttachmentTitle",
      "AttachmentDescription",
      "AttachmentActions",
      "AttachmentAction",
      "AttachmentTrigger",
    ],
    props: [],
    defaultChildren: [
      {
        type: "AttachmentContent",
        children: [
          { type: "AttachmentTitle", children: ["document.pdf"] },
          { type: "AttachmentDescription", children: ["2.4 MB"] },
        ],
      },
    ],
  },
  simpleSubcomponent(
    "AttachmentGroup",
    "Attachment Group",
    "media",
    "Attachment",
    AttachmentGroup,
  ),
  simpleSubcomponent(
    "AttachmentMedia",
    "Attachment Media",
    "media",
    "Attachment",
    AttachmentMedia,
  ),
  simpleSubcomponent(
    "AttachmentContent",
    "Attachment Content",
    "media",
    "Attachment",
    AttachmentContent,
  ),
  simpleSubcomponent(
    "AttachmentTitle",
    "Attachment Title",
    "media",
    "Attachment",
    AttachmentTitle,
    { textContent: true },
  ),
  simpleSubcomponent(
    "AttachmentDescription",
    "Attachment Description",
    "media",
    "Attachment",
    AttachmentDescription,
    { textContent: true },
  ),
  simpleSubcomponent(
    "AttachmentActions",
    "Attachment Actions",
    "media",
    "Attachment",
    AttachmentActions,
  ),
  simpleSubcomponent(
    "AttachmentAction",
    "Attachment Action",
    "media",
    "Attachment",
    AttachmentAction,
  ),
  simpleSubcomponent(
    "AttachmentTrigger",
    "Attachment Trigger",
    "media",
    "Attachment",
    AttachmentTrigger,
  ),
  {
    name: "ImageCropper",
    label: "Image Cropper",
    category: "media",
    description: "Interactive image cropping tool",
    icon: "IconPhoto",
    component: ImageCropper,
    lazy: true,
    acceptsChildren: false,
    props: [{ name: "src", label: "Image URL", kind: "string" }],
  },

  // =========================================================================
  // Data
  // =========================================================================
  {
    name: "ChartContainer",
    label: "Chart Container",
    category: "data",
    description: "Responsive Recharts wrapper with theme config",
    icon: "IconChartBar",
    component: ChartContainer,
    lazy: true,
    acceptsChildren: true,
    subcomponents: [
      "ChartTooltip",
      "ChartTooltipContent",
      "ChartLegend",
      "ChartLegendContent",
      "ChartStyle",
    ],
    props: [{ name: "config", label: "Chart Config (JSON)", kind: "json" }],
  },
  simpleSubcomponent(
    "ChartTooltip",
    "Chart Tooltip",
    "data",
    "ChartContainer",
    ChartTooltip,
    { lazy: true },
  ),
  simpleSubcomponent(
    "ChartTooltipContent",
    "Chart Tooltip Content",
    "data",
    "ChartContainer",
    ChartTooltipContent,
    { lazy: true, acceptsChildren: false },
  ),
  simpleSubcomponent(
    "ChartLegend",
    "Chart Legend",
    "data",
    "ChartContainer",
    ChartLegend,
    { lazy: true },
  ),
  simpleSubcomponent(
    "ChartLegendContent",
    "Chart Legend Content",
    "data",
    "ChartContainer",
    ChartLegendContent,
    { lazy: true, acceptsChildren: false },
  ),
  simpleSubcomponent(
    "ChartStyle",
    "Chart Style",
    "data",
    "ChartContainer",
    ChartStyle,
    { lazy: true, acceptsChildren: false },
  ),

  // =========================================================================
  // Messaging
  // =========================================================================
  {
    name: "Bubble",
    label: "Bubble",
    category: "messaging",
    description: "Chat message bubble",
    icon: "IconMessageCircle",
    component: Bubble,
    acceptsChildren: true,
    subcomponents: ["BubbleGroup", "BubbleContent", "BubbleReactions"],
    props: [
      {
        name: "variant",
        label: "Variant",
        kind: "enum",
        options: ["incoming", "outgoing"],
        defaultValue: "incoming",
      },
    ],
    defaultChildren: [{ type: "BubbleContent", children: ["Hello!"] }],
  },
  simpleSubcomponent(
    "BubbleGroup",
    "Bubble Group",
    "messaging",
    "Bubble",
    BubbleGroup,
  ),
  simpleSubcomponent(
    "BubbleContent",
    "Bubble Content",
    "messaging",
    "Bubble",
    BubbleContent,
    { textContent: true },
  ),
  simpleSubcomponent(
    "BubbleReactions",
    "Bubble Reactions",
    "messaging",
    "Bubble",
    BubbleReactions,
  ),
  {
    name: "Message",
    label: "Message",
    category: "messaging",
    description: "Structured message block with avatar, header, and footer",
    icon: "IconMessages",
    component: Message,
    acceptsChildren: true,
    subcomponents: [
      "MessageGroup",
      "MessageAvatar",
      "MessageContent",
      "MessageHeader",
      "MessageFooter",
    ],
    props: [],
    defaultChildren: [{ type: "MessageContent", children: ["Message body"] }],
  },
  simpleSubcomponent(
    "MessageGroup",
    "Message Group",
    "messaging",
    "Message",
    MessageGroup,
  ),
  simpleSubcomponent(
    "MessageAvatar",
    "Message Avatar",
    "messaging",
    "Message",
    MessageAvatar,
  ),
  simpleSubcomponent(
    "MessageContent",
    "Message Content",
    "messaging",
    "Message",
    MessageContent,
    { textContent: true },
  ),
  simpleSubcomponent(
    "MessageHeader",
    "Message Header",
    "messaging",
    "Message",
    MessageHeader,
  ),
  simpleSubcomponent(
    "MessageFooter",
    "Message Footer",
    "messaging",
    "Message",
    MessageFooter,
  ),
  {
    name: "MessageScroller",
    label: "Message Scroller",
    category: "messaging",
    description: "Auto-scrolling message viewport",
    icon: "IconPlaylist",
    component: MessageScroller,
    acceptsChildren: true,
    subcomponents: [
      "MessageScrollerViewport",
      "MessageScrollerContent",
      "MessageScrollerItem",
      "MessageScrollerButton",
    ],
    props: [],
  },
  simpleSubcomponent(
    "MessageScrollerViewport",
    "MessageScroller Viewport",
    "messaging",
    "MessageScroller",
    MessageScrollerViewport,
  ),
  simpleSubcomponent(
    "MessageScrollerContent",
    "MessageScroller Content",
    "messaging",
    "MessageScroller",
    MessageScrollerContent,
  ),
  simpleSubcomponent(
    "MessageScrollerItem",
    "MessageScroller Item",
    "messaging",
    "MessageScroller",
    MessageScrollerItem,
  ),
  simpleSubcomponent(
    "MessageScrollerButton",
    "MessageScroller Button",
    "messaging",
    "MessageScroller",
    MessageScrollerButton,
  ),
];

export const COMPONENT_REGISTRY_MAP: Record<string, ComponentRegistryEntry> =
  Object.fromEntries(COMPONENT_REGISTRY.map((entry) => [entry.name, entry]));

export function getComponentEntry(
  name: string,
): ComponentRegistryEntry | undefined {
  return COMPONENT_REGISTRY_MAP[name];
}

export function resolveHephaestusComponent(
  name: string,
): React.ComponentType<any> | undefined {
  return COMPONENT_REGISTRY_MAP[name]?.component;
}
