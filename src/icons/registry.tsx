"use client";

import * as React from "react";
import type { HephaestusIcon, HephaestusIconProps } from "./create-icon";

export interface IconRegistryEntry {
  name: string;
  label: string;
  category: string;
  loader: () => Promise<HephaestusIcon>;
}

export const ICON_REGISTRY: IconRegistryEntry[] = [
  {
    name: "IconAdjustmentsHorizontal",
    label: "Adjustments Horizontal",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-adjustments-horizontal").then(
        (m) => m.IconAdjustmentsHorizontal,
      ),
  },
  {
    name: "IconAdjustments",
    label: "Adjustments",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-adjustments").then((m) => m.IconAdjustments),
  },
  {
    name: "IconArchive",
    label: "Archive",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-archive").then((m) => m.IconArchive),
  },
  {
    name: "IconArrowDownLeft",
    label: "Arrow Down Left",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-arrow-down-left").then(
        (m) => m.IconArrowDownLeft,
      ),
  },
  {
    name: "IconArrowUpRight",
    label: "Arrow Up Right",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-arrow-up-right").then(
        (m) => m.IconArrowUpRight,
      ),
  },
  {
    name: "IconArrowsSort",
    label: "Arrows Sort",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-arrows-sort").then((m) => m.IconArrowsSort),
  },
  {
    name: "IconBan",
    label: "Ban",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-ban").then((m) => m.IconBan),
  },
  {
    name: "IconBookmarkFilled",
    label: "Bookmark Filled",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-bookmark-filled").then(
        (m) => m.IconBookmarkFilled,
      ),
  },
  {
    name: "IconBookmarkOff",
    label: "Bookmark Off",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-bookmark-off").then((m) => m.IconBookmarkOff),
  },
  {
    name: "IconBookmark",
    label: "Bookmark",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-bookmark").then((m) => m.IconBookmark),
  },
  {
    name: "IconBriefcase",
    label: "Briefcase",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-briefcase").then((m) => m.IconBriefcase),
  },
  {
    name: "IconBuildingSkyscraper",
    label: "Building Skyscraper",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-building-skyscraper").then(
        (m) => m.IconBuildingSkyscraper,
      ),
  },
  {
    name: "IconBuildingStore",
    label: "Building Store",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-building-store").then(
        (m) => m.IconBuildingStore,
      ),
  },
  {
    name: "IconBuilding",
    label: "Building",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-building").then((m) => m.IconBuilding),
  },
  {
    name: "IconCertificate",
    label: "Certificate",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-certificate").then((m) => m.IconCertificate),
  },
  {
    name: "IconCheck",
    label: "Check",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-check").then((m) => m.IconCheck),
  },
  {
    name: "IconChecks",
    label: "Checks",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-checks").then((m) => m.IconChecks),
  },
  {
    name: "IconCircleDot",
    label: "Circle Dot",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-circle-dot").then((m) => m.IconCircleDot),
  },
  {
    name: "IconClick",
    label: "Click",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-click").then((m) => m.IconClick),
  },
  {
    name: "IconClipboard",
    label: "Clipboard",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-clipboard").then((m) => m.IconClipboard),
  },
  {
    name: "IconCopy",
    label: "Copy",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-copy").then((m) => m.IconCopy),
  },
  {
    name: "IconCornerDownRight",
    label: "Corner Down Right",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-corner-down-right").then(
        (m) => m.IconCornerDownRight,
      ),
  },
  {
    name: "IconDotsVertical",
    label: "Dots Vertical",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-dots-vertical").then((m) => m.IconDotsVertical),
  },
  {
    name: "IconDots",
    label: "Dots",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-dots").then((m) => m.IconDots),
  },
  {
    name: "IconDownload",
    label: "Download",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-download").then((m) => m.IconDownload),
  },
  {
    name: "IconEdit",
    label: "Edit",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-edit").then((m) => m.IconEdit),
  },
  {
    name: "IconEyeCheck",
    label: "Eye Check",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-eye-check").then((m) => m.IconEyeCheck),
  },
  {
    name: "IconEyeOff",
    label: "Eye Off",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-eye-off").then((m) => m.IconEyeOff),
  },
  {
    name: "IconEye",
    label: "Eye",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-eye").then((m) => m.IconEye),
  },
  {
    name: "IconFilter",
    label: "Filter",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-filter").then((m) => m.IconFilter),
  },
  {
    name: "IconFingerprint",
    label: "Fingerprint",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-fingerprint").then((m) => m.IconFingerprint),
  },
  {
    name: "IconFlag",
    label: "Flag",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-flag").then((m) => m.IconFlag),
  },
  {
    name: "IconGripVertical",
    label: "Grip Vertical",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-grip-vertical").then((m) => m.IconGripVertical),
  },
  {
    name: "IconHandClick",
    label: "Hand Click",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-hand-click").then((m) => m.IconHandClick),
  },
  {
    name: "IconHash",
    label: "Hash",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-hash").then((m) => m.IconHash),
  },
  {
    name: "IconHeartFilled",
    label: "Heart Filled",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-heart-filled").then((m) => m.IconHeartFilled),
  },
  {
    name: "IconHelpCircle",
    label: "Help Circle",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-help-circle").then((m) => m.IconHelpCircle),
  },
  {
    name: "IconHierarchy2",
    label: "Hierarchy2",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-hierarchy-2").then((m) => m.IconHierarchy2),
  },
  {
    name: "IconHistory",
    label: "History",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-history").then((m) => m.IconHistory),
  },
  {
    name: "IconKey",
    label: "Key",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-key").then((m) => m.IconKey),
  },
  {
    name: "IconLayoutCards",
    label: "Layout Cards",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-layout-cards").then((m) => m.IconLayoutCards),
  },
  {
    name: "IconListCheck",
    label: "List Check",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-list-check").then((m) => m.IconListCheck),
  },
  {
    name: "IconLockOpen",
    label: "Lock Open",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-lock-open").then((m) => m.IconLockOpen),
  },
  {
    name: "IconLock",
    label: "Lock",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-lock").then((m) => m.IconLock),
  },
  {
    name: "IconMap",
    label: "Map",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-map").then((m) => m.IconMap),
  },
  {
    name: "IconMenu2",
    label: "Menu2",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-menu-2").then((m) => m.IconMenu2),
  },
  {
    name: "IconMessageCircle",
    label: "Message Circle",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-message-circle").then(
        (m) => m.IconMessageCircle,
      ),
  },
  {
    name: "IconMessages",
    label: "Messages",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-messages").then((m) => m.IconMessages),
  },
  {
    name: "IconMinus",
    label: "Minus",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-minus").then((m) => m.IconMinus),
  },
  {
    name: "IconPassword",
    label: "Password",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-password").then((m) => m.IconPassword),
  },
  {
    name: "IconPencil",
    label: "Pencil",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-pencil").then((m) => m.IconPencil),
  },
  {
    name: "IconPinFilled",
    label: "Pin Filled",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-pin-filled").then((m) => m.IconPinFilled),
  },
  {
    name: "IconPin",
    label: "Pin",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-pin").then((m) => m.IconPin),
  },
  {
    name: "IconPlus",
    label: "Plus",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-plus").then((m) => m.IconPlus),
  },
  {
    name: "IconPower",
    label: "Power",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-power").then((m) => m.IconPower),
  },
  {
    name: "IconQrcode",
    label: "Qrcode",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-qrcode").then((m) => m.IconQrcode),
  },
  {
    name: "IconRestore",
    label: "Restore",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-restore").then((m) => m.IconRestore),
  },
  {
    name: "IconSearchOff",
    label: "Search Off",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-search-off").then((m) => m.IconSearchOff),
  },
  {
    name: "IconSearch",
    label: "Search",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-search").then((m) => m.IconSearch),
  },
  {
    name: "IconSelector",
    label: "Selector",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-selector").then((m) => m.IconSelector),
  },
  {
    name: "IconSend",
    label: "Send",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-send").then((m) => m.IconSend),
  },
  {
    name: "IconSettings",
    label: "Settings",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-settings").then((m) => m.IconSettings),
  },
  {
    name: "IconShare",
    label: "Share",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-share").then((m) => m.IconShare),
  },
  {
    name: "IconShieldCode",
    label: "Shield Code",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-shield-code").then((m) => m.IconShieldCode),
  },
  {
    name: "IconShieldX",
    label: "Shield X",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-shield-x").then((m) => m.IconShieldX),
  },
  {
    name: "IconShield",
    label: "Shield",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-shield").then((m) => m.IconShield),
  },
  {
    name: "IconSortAscending",
    label: "Sort Ascending",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-sort-ascending").then(
        (m) => m.IconSortAscending,
      ),
  },
  {
    name: "IconSortDescending",
    label: "Sort Descending",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-sort-descending").then(
        (m) => m.IconSortDescending,
      ),
  },
  {
    name: "IconStarFilled",
    label: "Star Filled",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-star-filled").then((m) => m.IconStarFilled),
  },
  {
    name: "IconTag",
    label: "Tag",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-tag").then((m) => m.IconTag),
  },
  {
    name: "IconTags",
    label: "Tags",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-tags").then((m) => m.IconTags),
  },
  {
    name: "IconTrash",
    label: "Trash",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-trash").then((m) => m.IconTrash),
  },
  {
    name: "IconUpload",
    label: "Upload",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-upload").then((m) => m.IconUpload),
  },
  {
    name: "IconUsersGroup",
    label: "Users Group",
    category: "actions-ui",
    loader: () =>
      import("./actions-ui/icon-users-group").then((m) => m.IconUsersGroup),
  },
  {
    name: "IconWand",
    label: "Wand",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-wand").then((m) => m.IconWand),
  },
  {
    name: "IconX",
    label: "X",
    category: "actions-ui",
    loader: () => import("./actions-ui/icon-x").then((m) => m.IconX),
  },
  {
    name: "IconAlertCircle",
    label: "Alert Circle",
    category: "alerts-status",
    loader: () =>
      import("./alerts-status/icon-alert-circle").then(
        (m) => m.IconAlertCircle,
      ),
  },
  {
    name: "IconAlertOctagon",
    label: "Alert Octagon",
    category: "alerts-status",
    loader: () =>
      import("./alerts-status/icon-alert-octagon").then(
        (m) => m.IconAlertOctagon,
      ),
  },
  {
    name: "IconAlertTriangle",
    label: "Alert Triangle",
    category: "alerts-status",
    loader: () =>
      import("./alerts-status/icon-alert-triangle").then(
        (m) => m.IconAlertTriangle,
      ),
  },
  {
    name: "IconBadge",
    label: "Badge",
    category: "alerts-status",
    loader: () => import("./alerts-status/icon-badge").then((m) => m.IconBadge),
  },
  {
    name: "IconBolt",
    label: "Bolt",
    category: "alerts-status",
    loader: () => import("./alerts-status/icon-bolt").then((m) => m.IconBolt),
  },
  {
    name: "IconBulb",
    label: "Bulb",
    category: "alerts-status",
    loader: () => import("./alerts-status/icon-bulb").then((m) => m.IconBulb),
  },
  {
    name: "IconCircleCheck",
    label: "Circle Check",
    category: "alerts-status",
    loader: () =>
      import("./alerts-status/icon-circle-check").then(
        (m) => m.IconCircleCheck,
      ),
  },
  {
    name: "IconFlame",
    label: "Flame",
    category: "alerts-status",
    loader: () => import("./alerts-status/icon-flame").then((m) => m.IconFlame),
  },
  {
    name: "IconHeart",
    label: "Heart",
    category: "alerts-status",
    loader: () => import("./alerts-status/icon-heart").then((m) => m.IconHeart),
  },
  {
    name: "IconHelp",
    label: "Help",
    category: "alerts-status",
    loader: () => import("./alerts-status/icon-help").then((m) => m.IconHelp),
  },
  {
    name: "IconInfoCircle",
    label: "Info Circle",
    category: "alerts-status",
    loader: () =>
      import("./alerts-status/icon-info-circle").then((m) => m.IconInfoCircle),
  },
  {
    name: "IconLoader2",
    label: "Loader2",
    category: "alerts-status",
    loader: () =>
      import("./alerts-status/icon-loader-2").then((m) => m.IconLoader2),
  },
  {
    name: "IconLoader",
    label: "Loader",
    category: "alerts-status",
    loader: () =>
      import("./alerts-status/icon-loader").then((m) => m.IconLoader),
  },
  {
    name: "IconShieldCheck",
    label: "Shield Check",
    category: "alerts-status",
    loader: () =>
      import("./alerts-status/icon-shield-check").then(
        (m) => m.IconShieldCheck,
      ),
  },
  {
    name: "IconShieldLock",
    label: "Shield Lock",
    category: "alerts-status",
    loader: () =>
      import("./alerts-status/icon-shield-lock").then((m) => m.IconShieldLock),
  },
  {
    name: "IconSparkles",
    label: "Sparkles",
    category: "alerts-status",
    loader: () =>
      import("./alerts-status/icon-sparkles").then((m) => m.IconSparkles),
  },
  {
    name: "IconStarOff",
    label: "Star Off",
    category: "alerts-status",
    loader: () =>
      import("./alerts-status/icon-star-off").then((m) => m.IconStarOff),
  },
  {
    name: "IconStar",
    label: "Star",
    category: "alerts-status",
    loader: () => import("./alerts-status/icon-star").then((m) => m.IconStar),
  },
  {
    name: "IconTrophy",
    label: "Trophy",
    category: "alerts-status",
    loader: () =>
      import("./alerts-status/icon-trophy").then((m) => m.IconTrophy),
  },
  {
    name: "IconArrowBackUp",
    label: "Arrow Back Up",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-arrow-back-up").then(
        (m) => m.IconArrowBackUp,
      ),
  },
  {
    name: "IconArrowDown",
    label: "Arrow Down",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-arrow-down").then(
        (m) => m.IconArrowDown,
      ),
  },
  {
    name: "IconArrowForwardUp",
    label: "Arrow Forward Up",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-arrow-forward-up").then(
        (m) => m.IconArrowForwardUp,
      ),
  },
  {
    name: "IconArrowLeft",
    label: "Arrow Left",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-arrow-left").then(
        (m) => m.IconArrowLeft,
      ),
  },
  {
    name: "IconArrowRight",
    label: "Arrow Right",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-arrow-right").then(
        (m) => m.IconArrowRight,
      ),
  },
  {
    name: "IconArrowUp",
    label: "Arrow Up",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-arrow-up").then((m) => m.IconArrowUp),
  },
  {
    name: "IconArrowsExchange",
    label: "Arrows Exchange",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-arrows-exchange").then(
        (m) => m.IconArrowsExchange,
      ),
  },
  {
    name: "IconArrowsHorizontal",
    label: "Arrows Horizontal",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-arrows-horizontal").then(
        (m) => m.IconArrowsHorizontal,
      ),
  },
  {
    name: "IconArrowsMaximize",
    label: "Arrows Maximize",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-arrows-maximize").then(
        (m) => m.IconArrowsMaximize,
      ),
  },
  {
    name: "IconChevronDown",
    label: "Chevron Down",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-chevron-down").then(
        (m) => m.IconChevronDown,
      ),
  },
  {
    name: "IconChevronLeft",
    label: "Chevron Left",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-chevron-left").then(
        (m) => m.IconChevronLeft,
      ),
  },
  {
    name: "IconChevronRight",
    label: "Chevron Right",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-chevron-right").then(
        (m) => m.IconChevronRight,
      ),
  },
  {
    name: "IconChevronUp",
    label: "Chevron Up",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-chevron-up").then(
        (m) => m.IconChevronUp,
      ),
  },
  {
    name: "IconChevronsDown",
    label: "Chevrons Down",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-chevrons-down").then(
        (m) => m.IconChevronsDown,
      ),
  },
  {
    name: "IconCompass",
    label: "Compass",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-compass").then((m) => m.IconCompass),
  },
  {
    name: "IconCornerDownLeft",
    label: "Corner Down Left",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-corner-down-left").then(
        (m) => m.IconCornerDownLeft,
      ),
  },
  {
    name: "IconCornerLeftUp",
    label: "Corner Left Up",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-corner-left-up").then(
        (m) => m.IconCornerLeftUp,
      ),
  },
  {
    name: "IconExternalLink",
    label: "External Link",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-external-link").then(
        (m) => m.IconExternalLink,
      ),
  },
  {
    name: "IconFlipHorizontal",
    label: "Flip Horizontal",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-flip-horizontal").then(
        (m) => m.IconFlipHorizontal,
      ),
  },
  {
    name: "IconFlipVertical",
    label: "Flip Vertical",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-flip-vertical").then(
        (m) => m.IconFlipVertical,
      ),
  },
  {
    name: "IconHome",
    label: "Home",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-home").then((m) => m.IconHome),
  },
  {
    name: "IconLogin",
    label: "Login",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-login").then((m) => m.IconLogin),
  },
  {
    name: "IconLogout",
    label: "Logout",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-logout").then((m) => m.IconLogout),
  },
  {
    name: "IconMapPin",
    label: "Map Pin",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-map-pin").then((m) => m.IconMapPin),
  },
  {
    name: "IconRefresh",
    label: "Refresh",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-refresh").then((m) => m.IconRefresh),
  },
  {
    name: "IconRotate2",
    label: "Rotate2",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-rotate-2").then((m) => m.IconRotate2),
  },
  {
    name: "IconRotateClockwise",
    label: "Rotate Clockwise",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-rotate-clockwise").then(
        (m) => m.IconRotateClockwise,
      ),
  },
  {
    name: "IconRotate",
    label: "Rotate",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-rotate").then((m) => m.IconRotate),
  },
  {
    name: "IconRoute",
    label: "Route",
    category: "arrows-navigation",
    loader: () =>
      import("./arrows-navigation/icon-route").then((m) => m.IconRoute),
  },
  {
    name: "IconBrandDiscord",
    label: "Brand Discord",
    category: "brands",
    loader: () =>
      import("./brands/icon-brand-discord").then((m) => m.IconBrandDiscord),
  },
  {
    name: "IconBrandFacebook",
    label: "Brand Facebook",
    category: "brands",
    loader: () =>
      import("./brands/icon-brand-facebook").then((m) => m.IconBrandFacebook),
  },
  {
    name: "IconBrandGithub",
    label: "Brand Github",
    category: "brands",
    loader: () =>
      import("./brands/icon-brand-github").then((m) => m.IconBrandGithub),
  },
  {
    name: "IconBrandGoogle",
    label: "Brand Google",
    category: "brands",
    loader: () =>
      import("./brands/icon-brand-google").then((m) => m.IconBrandGoogle),
  },
  {
    name: "IconBrandJavascript",
    label: "Brand Javascript",
    category: "brands",
    loader: () =>
      import("./brands/icon-brand-javascript").then(
        (m) => m.IconBrandJavascript,
      ),
  },
  {
    name: "IconBrandPython",
    label: "Brand Python",
    category: "brands",
    loader: () =>
      import("./brands/icon-brand-python").then((m) => m.IconBrandPython),
  },
  {
    name: "IconBrandSlack",
    label: "Brand Slack",
    category: "brands",
    loader: () =>
      import("./brands/icon-brand-slack").then((m) => m.IconBrandSlack),
  },
  {
    name: "IconBrandTelegram",
    label: "Brand Telegram",
    category: "brands",
    loader: () =>
      import("./brands/icon-brand-telegram").then((m) => m.IconBrandTelegram),
  },
  {
    name: "IconBrandTypescript",
    label: "Brand Typescript",
    category: "brands",
    loader: () =>
      import("./brands/icon-brand-typescript").then(
        (m) => m.IconBrandTypescript,
      ),
  },
  {
    name: "IconBrandX",
    label: "Brand X",
    category: "brands",
    loader: () => import("./brands/icon-brand-x").then((m) => m.IconBrandX),
  },
  {
    name: "IconAlignCenter",
    label: "Align Center",
    category: "editor-text",
    loader: () =>
      import("./editor-text/icon-align-center").then((m) => m.IconAlignCenter),
  },
  {
    name: "IconAlignLeft",
    label: "Align Left",
    category: "editor-text",
    loader: () =>
      import("./editor-text/icon-align-left").then((m) => m.IconAlignLeft),
  },
  {
    name: "IconAlignRight",
    label: "Align Right",
    category: "editor-text",
    loader: () =>
      import("./editor-text/icon-align-right").then((m) => m.IconAlignRight),
  },
  {
    name: "IconBold",
    label: "Bold",
    category: "editor-text",
    loader: () => import("./editor-text/icon-bold").then((m) => m.IconBold),
  },
  {
    name: "IconCheckbox",
    label: "Checkbox",
    category: "editor-text",
    loader: () =>
      import("./editor-text/icon-checkbox").then((m) => m.IconCheckbox),
  },
  {
    name: "IconCursorText",
    label: "Cursor Text",
    category: "editor-text",
    loader: () =>
      import("./editor-text/icon-cursor-text").then((m) => m.IconCursorText),
  },
  {
    name: "IconForms",
    label: "Forms",
    category: "editor-text",
    loader: () => import("./editor-text/icon-forms").then((m) => m.IconForms),
  },
  {
    name: "IconHeading",
    label: "Heading",
    category: "editor-text",
    loader: () =>
      import("./editor-text/icon-heading").then((m) => m.IconHeading),
  },
  {
    name: "IconInputSearch",
    label: "Input Search",
    category: "editor-text",
    loader: () =>
      import("./editor-text/icon-input-search").then((m) => m.IconInputSearch),
  },
  {
    name: "IconItalic",
    label: "Italic",
    category: "editor-text",
    loader: () => import("./editor-text/icon-italic").then((m) => m.IconItalic),
  },
  {
    name: "IconListDetails",
    label: "List Details",
    category: "editor-text",
    loader: () =>
      import("./editor-text/icon-list-details").then((m) => m.IconListDetails),
  },
  {
    name: "IconListNumbers",
    label: "List Numbers",
    category: "editor-text",
    loader: () =>
      import("./editor-text/icon-list-numbers").then((m) => m.IconListNumbers),
  },
  {
    name: "IconList",
    label: "List",
    category: "editor-text",
    loader: () => import("./editor-text/icon-list").then((m) => m.IconList),
  },
  {
    name: "IconQuote",
    label: "Quote",
    category: "editor-text",
    loader: () => import("./editor-text/icon-quote").then((m) => m.IconQuote),
  },
  {
    name: "IconScissors",
    label: "Scissors",
    category: "editor-text",
    loader: () =>
      import("./editor-text/icon-scissors").then((m) => m.IconScissors),
  },
  {
    name: "IconSquareCheck",
    label: "Square Check",
    category: "editor-text",
    loader: () =>
      import("./editor-text/icon-square-check").then((m) => m.IconSquareCheck),
  },
  {
    name: "IconStrikethrough",
    label: "Strikethrough",
    category: "editor-text",
    loader: () =>
      import("./editor-text/icon-strikethrough").then(
        (m) => m.IconStrikethrough,
      ),
  },
  {
    name: "IconTextDirectionLtr",
    label: "Text Direction Ltr",
    category: "editor-text",
    loader: () =>
      import("./editor-text/icon-text-direction-ltr").then(
        (m) => m.IconTextDirectionLtr,
      ),
  },
  {
    name: "IconTextDirectionRtl",
    label: "Text Direction Rtl",
    category: "editor-text",
    loader: () =>
      import("./editor-text/icon-text-direction-rtl").then(
        (m) => m.IconTextDirectionRtl,
      ),
  },
  {
    name: "IconTextSize",
    label: "Text Size",
    category: "editor-text",
    loader: () =>
      import("./editor-text/icon-text-size").then((m) => m.IconTextSize),
  },
  {
    name: "IconTypography",
    label: "Typography",
    category: "editor-text",
    loader: () =>
      import("./editor-text/icon-typography").then((m) => m.IconTypography),
  },
  {
    name: "IconUnderline",
    label: "Underline",
    category: "editor-text",
    loader: () =>
      import("./editor-text/icon-underline").then((m) => m.IconUnderline),
  },
  {
    name: "IconWriting",
    label: "Writing",
    category: "editor-text",
    loader: () =>
      import("./editor-text/icon-writing").then((m) => m.IconWriting),
  },
  {
    name: "IconBook",
    label: "Book",
    category: "files-code",
    loader: () => import("./files-code/icon-book").then((m) => m.IconBook),
  },
  {
    name: "IconBooks",
    label: "Books",
    category: "files-code",
    loader: () => import("./files-code/icon-books").then((m) => m.IconBooks),
  },
  {
    name: "IconBug",
    label: "Bug",
    category: "files-code",
    loader: () => import("./files-code/icon-bug").then((m) => m.IconBug),
  },
  {
    name: "IconCloud",
    label: "Cloud",
    category: "files-code",
    loader: () => import("./files-code/icon-cloud").then((m) => m.IconCloud),
  },
  {
    name: "IconCode",
    label: "Code",
    category: "files-code",
    loader: () => import("./files-code/icon-code").then((m) => m.IconCode),
  },
  {
    name: "IconCpu",
    label: "Cpu",
    category: "files-code",
    loader: () => import("./files-code/icon-cpu").then((m) => m.IconCpu),
  },
  {
    name: "IconDatabase",
    label: "Database",
    category: "files-code",
    loader: () =>
      import("./files-code/icon-database").then((m) => m.IconDatabase),
  },
  {
    name: "IconFileCode",
    label: "File Code",
    category: "files-code",
    loader: () =>
      import("./files-code/icon-file-code").then((m) => m.IconFileCode),
  },
  {
    name: "IconFileDescription",
    label: "File Description",
    category: "files-code",
    loader: () =>
      import("./files-code/icon-file-description").then(
        (m) => m.IconFileDescription,
      ),
  },
  {
    name: "IconFileExport",
    label: "File Export",
    category: "files-code",
    loader: () =>
      import("./files-code/icon-file-export").then((m) => m.IconFileExport),
  },
  {
    name: "IconFileImport",
    label: "File Import",
    category: "files-code",
    loader: () =>
      import("./files-code/icon-file-import").then((m) => m.IconFileImport),
  },
  {
    name: "IconFileText",
    label: "File Text",
    category: "files-code",
    loader: () =>
      import("./files-code/icon-file-text").then((m) => m.IconFileText),
  },
  {
    name: "IconFile",
    label: "File",
    category: "files-code",
    loader: () => import("./files-code/icon-file").then((m) => m.IconFile),
  },
  {
    name: "IconFolderHeart",
    label: "Folder Heart",
    category: "files-code",
    loader: () =>
      import("./files-code/icon-folder-heart").then((m) => m.IconFolderHeart),
  },
  {
    name: "IconFolder",
    label: "Folder",
    category: "files-code",
    loader: () => import("./files-code/icon-folder").then((m) => m.IconFolder),
  },
  {
    name: "IconFolders",
    label: "Folders",
    category: "files-code",
    loader: () =>
      import("./files-code/icon-folders").then((m) => m.IconFolders),
  },
  {
    name: "IconFunction",
    label: "Function",
    category: "files-code",
    loader: () =>
      import("./files-code/icon-function").then((m) => m.IconFunction),
  },
  {
    name: "IconGitBranch",
    label: "Git Branch",
    category: "files-code",
    loader: () =>
      import("./files-code/icon-git-branch").then((m) => m.IconGitBranch),
  },
  {
    name: "IconLayersLinked",
    label: "Layers Linked",
    category: "files-code",
    loader: () =>
      import("./files-code/icon-layers-linked").then((m) => m.IconLayersLinked),
  },
  {
    name: "IconLibrary",
    label: "Library",
    category: "files-code",
    loader: () =>
      import("./files-code/icon-library").then((m) => m.IconLibrary),
  },
  {
    name: "IconLink",
    label: "Link",
    category: "files-code",
    loader: () => import("./files-code/icon-link").then((m) => m.IconLink),
  },
  {
    name: "IconNetwork",
    label: "Network",
    category: "files-code",
    loader: () =>
      import("./files-code/icon-network").then((m) => m.IconNetwork),
  },
  {
    name: "IconNote",
    label: "Note",
    category: "files-code",
    loader: () => import("./files-code/icon-note").then((m) => m.IconNote),
  },
  {
    name: "IconNotes",
    label: "Notes",
    category: "files-code",
    loader: () => import("./files-code/icon-notes").then((m) => m.IconNotes),
  },
  {
    name: "IconPlugConnected",
    label: "Plug Connected",
    category: "files-code",
    loader: () =>
      import("./files-code/icon-plug-connected").then(
        (m) => m.IconPlugConnected,
      ),
  },
  {
    name: "IconSchool",
    label: "School",
    category: "files-code",
    loader: () => import("./files-code/icon-school").then((m) => m.IconSchool),
  },
  {
    name: "IconServer",
    label: "Server",
    category: "files-code",
    loader: () => import("./files-code/icon-server").then((m) => m.IconServer),
  },
  {
    name: "IconTemplate",
    label: "Template",
    category: "files-code",
    loader: () =>
      import("./files-code/icon-template").then((m) => m.IconTemplate),
  },
  {
    name: "IconTerminal2",
    label: "Terminal2",
    category: "files-code",
    loader: () =>
      import("./files-code/icon-terminal-2").then((m) => m.IconTerminal2),
  },
  {
    name: "IconTerminal",
    label: "Terminal",
    category: "files-code",
    loader: () =>
      import("./files-code/icon-terminal").then((m) => m.IconTerminal),
  },
  {
    name: "IconUnlink",
    label: "Unlink",
    category: "files-code",
    loader: () => import("./files-code/icon-unlink").then((m) => m.IconUnlink),
  },
  {
    name: "IconVariable",
    label: "Variable",
    category: "files-code",
    loader: () =>
      import("./files-code/icon-variable").then((m) => m.IconVariable),
  },
  {
    name: "IconAppWindow",
    label: "App Window",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-app-window").then((m) => m.IconAppWindow),
  },
  {
    name: "IconApps",
    label: "Apps",
    category: "layout-panels",
    loader: () => import("./layout-panels/icon-apps").then((m) => m.IconApps),
  },
  {
    name: "IconBorderAll",
    label: "Border All",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-border-all").then((m) => m.IconBorderAll),
  },
  {
    name: "IconBoxPadding",
    label: "Box Padding",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-box-padding").then((m) => m.IconBoxPadding),
  },
  {
    name: "IconBox",
    label: "Box",
    category: "layout-panels",
    loader: () => import("./layout-panels/icon-box").then((m) => m.IconBox),
  },
  {
    name: "IconCarouselHorizontal",
    label: "Carousel Horizontal",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-carousel-horizontal").then(
        (m) => m.IconCarouselHorizontal,
      ),
  },
  {
    name: "IconCategory",
    label: "Category",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-category").then((m) => m.IconCategory),
  },
  {
    name: "IconCircleFilled",
    label: "Circle Filled",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-circle-filled").then(
        (m) => m.IconCircleFilled,
      ),
  },
  {
    name: "IconCircle",
    label: "Circle",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-circle").then((m) => m.IconCircle),
  },
  {
    name: "IconColumns",
    label: "Columns",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-columns").then((m) => m.IconColumns),
  },
  {
    name: "IconLayoutBottombar",
    label: "Layout Bottombar",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-layout-bottombar").then(
        (m) => m.IconLayoutBottombar,
      ),
  },
  {
    name: "IconLayoutColumns",
    label: "Layout Columns",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-layout-columns").then(
        (m) => m.IconLayoutColumns,
      ),
  },
  {
    name: "IconLayoutDashboard",
    label: "Layout Dashboard",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-layout-dashboard").then(
        (m) => m.IconLayoutDashboard,
      ),
  },
  {
    name: "IconLayoutGrid",
    label: "Layout Grid",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-layout-grid").then((m) => m.IconLayoutGrid),
  },
  {
    name: "IconLayoutList",
    label: "Layout List",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-layout-list").then((m) => m.IconLayoutList),
  },
  {
    name: "IconLayoutNavbar",
    label: "Layout Navbar",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-layout-navbar").then(
        (m) => m.IconLayoutNavbar,
      ),
  },
  {
    name: "IconLayoutSidebarRight",
    label: "Layout Sidebar Right",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-layout-sidebar-right").then(
        (m) => m.IconLayoutSidebarRight,
      ),
  },
  {
    name: "IconLayoutSidebar",
    label: "Layout Sidebar",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-layout-sidebar").then(
        (m) => m.IconLayoutSidebar,
      ),
  },
  {
    name: "IconMaximize",
    label: "Maximize",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-maximize").then((m) => m.IconMaximize),
  },
  {
    name: "IconMinimize",
    label: "Minimize",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-minimize").then((m) => m.IconMinimize),
  },
  {
    name: "IconPoint",
    label: "Point",
    category: "layout-panels",
    loader: () => import("./layout-panels/icon-point").then((m) => m.IconPoint),
  },
  {
    name: "IconProgress",
    label: "Progress",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-progress").then((m) => m.IconProgress),
  },
  {
    name: "IconRectangle",
    label: "Rectangle",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-rectangle").then((m) => m.IconRectangle),
  },
  {
    name: "IconRowInsertBottom",
    label: "Row Insert Bottom",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-row-insert-bottom").then(
        (m) => m.IconRowInsertBottom,
      ),
  },
  {
    name: "IconRowInsertTop",
    label: "Row Insert Top",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-row-insert-top").then(
        (m) => m.IconRowInsertTop,
      ),
  },
  {
    name: "IconSquare",
    label: "Square",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-square").then((m) => m.IconSquare),
  },
  {
    name: "IconStack2",
    label: "Stack2",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-stack-2").then((m) => m.IconStack2),
  },
  {
    name: "IconToggleLeft",
    label: "Toggle Left",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-toggle-left").then((m) => m.IconToggleLeft),
  },
  {
    name: "IconToggleRight",
    label: "Toggle Right",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-toggle-right").then(
        (m) => m.IconToggleRight,
      ),
  },
  {
    name: "IconTooltip",
    label: "Tooltip",
    category: "layout-panels",
    loader: () =>
      import("./layout-panels/icon-tooltip").then((m) => m.IconTooltip),
  },
  {
    name: "IconAtom",
    label: "Atom",
    category: "media-devices",
    loader: () => import("./media-devices/icon-atom").then((m) => m.IconAtom),
  },
  {
    name: "IconBook2",
    label: "Book2",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-book-2").then((m) => m.IconBook2),
  },
  {
    name: "IconBrandSpeedtest",
    label: "Brand Speedtest",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-brand-speedtest").then(
        (m) => m.IconBrandSpeedtest,
      ),
  },
  {
    name: "IconBrandSteam",
    label: "Brand Steam",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-brand-steam").then((m) => m.IconBrandSteam),
  },
  {
    name: "IconBrandYoutube",
    label: "Brand Youtube",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-brand-youtube").then(
        (m) => m.IconBrandYoutube,
      ),
  },
  {
    name: "IconBroadcast",
    label: "Broadcast",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-broadcast").then((m) => m.IconBroadcast),
  },
  {
    name: "IconBrowser",
    label: "Browser",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-browser").then((m) => m.IconBrowser),
  },
  {
    name: "IconCalendarEvent",
    label: "Calendar Event",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-calendar-event").then(
        (m) => m.IconCalendarEvent,
      ),
  },
  {
    name: "IconCalendarOff",
    label: "Calendar Off",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-calendar-off").then(
        (m) => m.IconCalendarOff,
      ),
  },
  {
    name: "IconCalendarTime",
    label: "Calendar Time",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-calendar-time").then(
        (m) => m.IconCalendarTime,
      ),
  },
  {
    name: "IconCalendar",
    label: "Calendar",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-calendar").then((m) => m.IconCalendar),
  },
  {
    name: "IconCamera",
    label: "Camera",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-camera").then((m) => m.IconCamera),
  },
  {
    name: "IconChartBarOff",
    label: "Chart Bar Off",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-chart-bar-off").then(
        (m) => m.IconChartBarOff,
      ),
  },
  {
    name: "IconChartDots",
    label: "Chart Dots",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-chart-dots").then((m) => m.IconChartDots),
  },
  {
    name: "IconClipboardText",
    label: "Clipboard Text",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-clipboard-text").then(
        (m) => m.IconClipboardText,
      ),
  },
  {
    name: "IconClockHour4",
    label: "Clock Hour4",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-clock-hour-4").then((m) => m.IconClockHour4),
  },
  {
    name: "IconClock",
    label: "Clock",
    category: "media-devices",
    loader: () => import("./media-devices/icon-clock").then((m) => m.IconClock),
  },
  {
    name: "IconCloudDownload",
    label: "Cloud Download",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-cloud-download").then(
        (m) => m.IconCloudDownload,
      ),
  },
  {
    name: "IconColorPicker",
    label: "Color Picker",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-color-picker").then(
        (m) => m.IconColorPicker,
      ),
  },
  {
    name: "IconColorSwatch",
    label: "Color Swatch",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-color-swatch").then(
        (m) => m.IconColorSwatch,
      ),
  },
  {
    name: "IconDeviceDesktop",
    label: "Device Desktop",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-device-desktop").then(
        (m) => m.IconDeviceDesktop,
      ),
  },
  {
    name: "IconDeviceFloppy",
    label: "Device Floppy",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-device-floppy").then(
        (m) => m.IconDeviceFloppy,
      ),
  },
  {
    name: "IconDeviceGamepad2",
    label: "Device Gamepad2",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-device-gamepad-2").then(
        (m) => m.IconDeviceGamepad2,
      ),
  },
  {
    name: "IconDeviceGamepad",
    label: "Device Gamepad",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-device-gamepad").then(
        (m) => m.IconDeviceGamepad,
      ),
  },
  {
    name: "IconDeviceMobile",
    label: "Device Mobile",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-device-mobile").then(
        (m) => m.IconDeviceMobile,
      ),
  },
  {
    name: "IconDeviceTablet",
    label: "Device Tablet",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-device-tablet").then(
        (m) => m.IconDeviceTablet,
      ),
  },
  {
    name: "IconDeviceTvOld",
    label: "Device Tv Old",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-device-tv-old").then(
        (m) => m.IconDeviceTvOld,
      ),
  },
  {
    name: "IconDeviceTv",
    label: "Device Tv",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-device-tv").then((m) => m.IconDeviceTv),
  },
  {
    name: "IconDevices",
    label: "Devices",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-devices").then((m) => m.IconDevices),
  },
  {
    name: "IconDisc",
    label: "Disc",
    category: "media-devices",
    loader: () => import("./media-devices/icon-disc").then((m) => m.IconDisc),
  },
  {
    name: "IconFileCheck",
    label: "File Check",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-file-check").then((m) => m.IconFileCheck),
  },
  {
    name: "IconFilePencil",
    label: "File Pencil",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-file-pencil").then((m) => m.IconFilePencil),
  },
  {
    name: "IconFileTypeCsv",
    label: "File Type Csv",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-file-type-csv").then(
        (m) => m.IconFileTypeCsv,
      ),
  },
  {
    name: "IconFileTypeXml",
    label: "File Type Xml",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-file-type-xml").then(
        (m) => m.IconFileTypeXml,
      ),
  },
  {
    name: "IconFileZip",
    label: "File Zip",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-file-zip").then((m) => m.IconFileZip),
  },
  {
    name: "IconFiles",
    label: "Files",
    category: "media-devices",
    loader: () => import("./media-devices/icon-files").then((m) => m.IconFiles),
  },
  {
    name: "IconFolderDown",
    label: "Folder Down",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-folder-down").then((m) => m.IconFolderDown),
  },
  {
    name: "IconFolderOpen",
    label: "Folder Open",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-folder-open").then((m) => m.IconFolderOpen),
  },
  {
    name: "IconFolderPlus",
    label: "Folder Plus",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-folder-plus").then((m) => m.IconFolderPlus),
  },
  {
    name: "IconHeadphones",
    label: "Headphones",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-headphones").then((m) => m.IconHeadphones),
  },
  {
    name: "IconMicrophone",
    label: "Microphone",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-microphone").then((m) => m.IconMicrophone),
  },
  {
    name: "IconMoonStars",
    label: "Moon Stars",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-moon-stars").then((m) => m.IconMoonStars),
  },
  {
    name: "IconMoon",
    label: "Moon",
    category: "media-devices",
    loader: () => import("./media-devices/icon-moon").then((m) => m.IconMoon),
  },
  {
    name: "IconMovie",
    label: "Movie",
    category: "media-devices",
    loader: () => import("./media-devices/icon-movie").then((m) => m.IconMovie),
  },
  {
    name: "IconMusic",
    label: "Music",
    category: "media-devices",
    loader: () => import("./media-devices/icon-music").then((m) => m.IconMusic),
  },
  {
    name: "IconNews",
    label: "News",
    category: "media-devices",
    loader: () => import("./media-devices/icon-news").then((m) => m.IconNews),
  },
  {
    name: "IconPalette",
    label: "Palette",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-palette").then((m) => m.IconPalette),
  },
  {
    name: "IconPhotoOff",
    label: "Photo Off",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-photo-off").then((m) => m.IconPhotoOff),
  },
  {
    name: "IconPhoto",
    label: "Photo",
    category: "media-devices",
    loader: () => import("./media-devices/icon-photo").then((m) => m.IconPhoto),
  },
  {
    name: "IconPlayerPause",
    label: "Player Pause",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-player-pause").then(
        (m) => m.IconPlayerPause,
      ),
  },
  {
    name: "IconPlayerPlay",
    label: "Player Play",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-player-play").then((m) => m.IconPlayerPlay),
  },
  {
    name: "IconPlayerStop",
    label: "Player Stop",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-player-stop").then((m) => m.IconPlayerStop),
  },
  {
    name: "IconPlaylist",
    label: "Playlist",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-playlist").then((m) => m.IconPlaylist),
  },
  {
    name: "IconRepeat",
    label: "Repeat",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-repeat").then((m) => m.IconRepeat),
  },
  {
    name: "IconRss",
    label: "Rss",
    category: "media-devices",
    loader: () => import("./media-devices/icon-rss").then((m) => m.IconRss),
  },
  {
    name: "IconSun",
    label: "Sun",
    category: "media-devices",
    loader: () => import("./media-devices/icon-sun").then((m) => m.IconSun),
  },
  {
    name: "IconTheater",
    label: "Theater",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-theater").then((m) => m.IconTheater),
  },
  {
    name: "IconTrendingUp",
    label: "Trending Up",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-trending-up").then((m) => m.IconTrendingUp),
  },
  {
    name: "IconVideo",
    label: "Video",
    category: "media-devices",
    loader: () => import("./media-devices/icon-video").then((m) => m.IconVideo),
  },
  {
    name: "IconVolumeOff",
    label: "Volume Off",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-volume-off").then((m) => m.IconVolumeOff),
  },
  {
    name: "IconVolume",
    label: "Volume",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-volume").then((m) => m.IconVolume),
  },
  {
    name: "IconWorldDownload",
    label: "World Download",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-world-download").then(
        (m) => m.IconWorldDownload,
      ),
  },
  {
    name: "IconZoomIn",
    label: "Zoom In",
    category: "media-devices",
    loader: () =>
      import("./media-devices/icon-zoom-in").then((m) => m.IconZoomIn),
  },
  {
    name: "IconActivity",
    label: "Activity",
    category: "users-social",
    loader: () =>
      import("./users-social/icon-activity").then((m) => m.IconActivity),
  },
  {
    name: "IconAward",
    label: "Award",
    category: "users-social",
    loader: () => import("./users-social/icon-award").then((m) => m.IconAward),
  },
  {
    name: "IconBellRinging",
    label: "Bell Ringing",
    category: "users-social",
    loader: () =>
      import("./users-social/icon-bell-ringing").then((m) => m.IconBellRinging),
  },
  {
    name: "IconBell",
    label: "Bell",
    category: "users-social",
    loader: () => import("./users-social/icon-bell").then((m) => m.IconBell),
  },
  {
    name: "IconBuildingCommunity",
    label: "Building Community",
    category: "users-social",
    loader: () =>
      import("./users-social/icon-building-community").then(
        (m) => m.IconBuildingCommunity,
      ),
  },
  {
    name: "IconCake",
    label: "Cake",
    category: "users-social",
    loader: () => import("./users-social/icon-cake").then((m) => m.IconCake),
  },
  {
    name: "IconChartBar",
    label: "Chart Bar",
    category: "users-social",
    loader: () =>
      import("./users-social/icon-chart-bar").then((m) => m.IconChartBar),
  },
  {
    name: "IconCreditCard",
    label: "Credit Card",
    category: "users-social",
    loader: () =>
      import("./users-social/icon-credit-card").then((m) => m.IconCreditCard),
  },
  {
    name: "IconCrown",
    label: "Crown",
    category: "users-social",
    loader: () => import("./users-social/icon-crown").then((m) => m.IconCrown),
  },
  {
    name: "IconId",
    label: "Id",
    category: "users-social",
    loader: () => import("./users-social/icon-id").then((m) => m.IconId),
  },
  {
    name: "IconInbox",
    label: "Inbox",
    category: "users-social",
    loader: () => import("./users-social/icon-inbox").then((m) => m.IconInbox),
  },
  {
    name: "IconLanguage",
    label: "Language",
    category: "users-social",
    loader: () =>
      import("./users-social/icon-language").then((m) => m.IconLanguage),
  },
  {
    name: "IconMailCheck",
    label: "Mail Check",
    category: "users-social",
    loader: () =>
      import("./users-social/icon-mail-check").then((m) => m.IconMailCheck),
  },
  {
    name: "IconMail",
    label: "Mail",
    category: "users-social",
    loader: () => import("./users-social/icon-mail").then((m) => m.IconMail),
  },
  {
    name: "IconMessageDots",
    label: "Message Dots",
    category: "users-social",
    loader: () =>
      import("./users-social/icon-message-dots").then((m) => m.IconMessageDots),
  },
  {
    name: "IconPuzzle",
    label: "Puzzle",
    category: "users-social",
    loader: () =>
      import("./users-social/icon-puzzle").then((m) => m.IconPuzzle),
  },
  {
    name: "IconRocket",
    label: "Rocket",
    category: "users-social",
    loader: () =>
      import("./users-social/icon-rocket").then((m) => m.IconRocket),
  },
  {
    name: "IconSeo",
    label: "Seo",
    category: "users-social",
    loader: () => import("./users-social/icon-seo").then((m) => m.IconSeo),
  },
  {
    name: "IconTool",
    label: "Tool",
    category: "users-social",
    loader: () => import("./users-social/icon-tool").then((m) => m.IconTool),
  },
  {
    name: "IconUserCheck",
    label: "User Check",
    category: "users-social",
    loader: () =>
      import("./users-social/icon-user-check").then((m) => m.IconUserCheck),
  },
  {
    name: "IconUserCircle",
    label: "User Circle",
    category: "users-social",
    loader: () =>
      import("./users-social/icon-user-circle").then((m) => m.IconUserCircle),
  },
  {
    name: "IconUserHeart",
    label: "User Heart",
    category: "users-social",
    loader: () =>
      import("./users-social/icon-user-heart").then((m) => m.IconUserHeart),
  },
  {
    name: "IconUserPlus",
    label: "User Plus",
    category: "users-social",
    loader: () =>
      import("./users-social/icon-user-plus").then((m) => m.IconUserPlus),
  },
  {
    name: "IconUserX",
    label: "User X",
    category: "users-social",
    loader: () => import("./users-social/icon-user-x").then((m) => m.IconUserX),
  },
  {
    name: "IconUser",
    label: "User",
    category: "users-social",
    loader: () => import("./users-social/icon-user").then((m) => m.IconUser),
  },
  {
    name: "IconUsers",
    label: "Users",
    category: "users-social",
    loader: () => import("./users-social/icon-users").then((m) => m.IconUsers),
  },
  {
    name: "IconWorld",
    label: "World",
    category: "users-social",
    loader: () => import("./users-social/icon-world").then((m) => m.IconWorld),
  },
];

export const ICON_REGISTRY_MAP: Record<string, IconRegistryEntry> =
  ICON_REGISTRY.reduce(
    (acc, entry) => {
      acc[entry.name] = entry;
      return acc;
    },
    {} as Record<string, IconRegistryEntry>,
  );

const iconCache = new Map<string, HephaestusIcon>();
const inFlightCache = new Map<string, Promise<HephaestusIcon | null>>();

/**
 * Lazily loads a Hephaestus icon component by its registry name (e.g. `"IconBookmark"`).
 */
export async function loadHephaestusIcon(
  name: string,
): Promise<HephaestusIcon | null> {
  const cached = iconCache.get(name);
  if (cached) return cached;

  const entry = ICON_REGISTRY_MAP[name];
  if (!entry) return null;

  const existing = inFlightCache.get(name);
  if (existing) return existing;

  const promise = entry
    .loader()
    .then((Comp) => {
      if (Comp) iconCache.set(name, Comp);
      return Comp ?? null;
    })
    .catch(() => null)
    .finally(() => {
      inFlightCache.delete(name);
    });

  inFlightCache.set(name, promise);
  return promise;
}

export interface LazyIconProps extends HephaestusIconProps {
  /** Icon name in {@link ICON_REGISTRY} (e.g. `"IconBookmark"`). */
  name: string;
  /** Optional fallback node rendered while the icon module loads. */
  fallback?: React.ReactNode;
}

/**
 * Renders any Hephaestus icon by name, dynamically importing its module on demand.
 */
export function LazyIcon({
  name,
  fallback = null,
  ...props
}: LazyIconProps): React.ReactNode {
  const [IconComp, setIconComp] = React.useState<HephaestusIcon | null>(
    () => iconCache.get(name) ?? null,
  );

  React.useEffect(() => {
    const cached = iconCache.get(name);
    if (cached) {
      setIconComp(() => cached);
      return;
    }
    let active = true;
    void loadHephaestusIcon(name).then((loaded) => {
      if (active && loaded) {
        setIconComp(() => loaded);
      }
    });
    return () => {
      active = false;
    };
  }, [name]);

  if (!IconComp) return fallback;
  return <IconComp {...props} />;
}
