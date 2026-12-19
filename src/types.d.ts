import type {
  ClipboardEvent as ReactClipboardEvent,
  CSSProperties,
  DragEvent as ReactDragEvent,
  MouseEvent as ReactMouseEvent,
  RefObject,
  WheelEvent as ReactWheelEvent,
} from "react";

/**
 * Supported device form factors returned by `useDevice`.
 */
export type DeviceType = "phone" | "tablet" | "desktop" | "unknown";

/**
 * Supported operating systems returned by `useDevice`.
 */
export type OperatingSystem =
  "ios" | "android" | "macos" | "windows" | "linux" | "chromeos" | "unknown";

/**
 * Snapshot of the user's detected device type, operating system, and input capabilities.
 */
export interface DeviceInfo {
  /** Detected device form factor. */
  deviceType: DeviceType;
  /** Detected operating system. */
  os: OperatingSystem;
  /** Whether the device reports touch input support. */
  isTouch: boolean;
  /** Whether the device is a phone. */
  isMobile: boolean;
  /** Whether the device is a tablet. */
  isTablet: boolean;
  /** Whether the device is a desktop or laptop. */
  isDesktop: boolean;
}

/**
 * Subset of the User-Agent Client Hints API (`navigator.userAgentData`).
 */
export interface NavigatorUAData {
  /** Platform name reported by User-Agent Client Hints. */
  platform?: string;
  /** Whether the browser is running on a mobile device. */
  mobile?: boolean;
}

/**
 * Browser `Navigator` extended with optional `userAgentData`.
 */
export type NavigatorWithUAData = Navigator & {
  userAgentData?: NavigatorUAData;
};

/**
 * Playback states returned by `useTextToSpeech`.
 */
export type TextToSpeechState = "play" | "playing" | "pause" | "stop" | "error";

/**
 * Error details returned by `useTextToSpeech` when `state` is `"error"`.
 */
export interface TextToSpeechError {
  /** Native Web Speech API error identifier. */
  code: SpeechSynthesisErrorCode;
  /** Character index in `text` where the error occurred. */
  charIndex: number;
  /** Elapsed time in seconds after speech started when the error occurred. */
  elapsedTime: number;
}

/**
 * Configuration options for `useTextToSpeech`.
 */
export interface UseTextToSpeechOptions {
  /** Text that should be spoken. */
  text: string;
  /** BCP 47 language tag (e.g. `"en-US"`). */
  language?: string;
  /** Voice from `speechSynthesis.getVoices()` used to speak the text. */
  voice?: SpeechSynthesisVoice;
  /** Speech pitch from `0` to `2` (default `1`). */
  pitch?: number;
  /** Speech rate from `0.1` to `10` (default `1`). */
  rate?: number;
  /** Speech volume from `0` to `1` (default `1`). */
  volume?: number;
  /** Called when speaking starts. */
  onStart?: (event: SpeechSynthesisEvent) => void;
  /** Called when speaking is paused. */
  onPause?: (event: SpeechSynthesisEvent) => void;
  /** Called when speaking resumes. */
  onResume?: (event: SpeechSynthesisEvent) => void;
  /** Called when speaking finishes. */
  onEnd?: (event: SpeechSynthesisEvent) => void;
  /** Called when a word or sentence boundary is reached. */
  onBoundary?: (event: SpeechSynthesisEvent) => void;
}

/**
 * Return value of `useTextToSpeech`.
 */
export interface UseTextToSpeechReturn {
  /** Current playback state. */
  state: TextToSpeechState;
  /** Error details when `state` is `"error"`, otherwise `null`. */
  error: TextToSpeechError | null;
  /** Starts or resumes speech playback. */
  play: () => void;
  /** Pauses active speech playback. */
  pause: () => void;
  /** Stops speech playback and clears the queue. */
  stop: () => void;
}

/**
 * Pointer coordinates and timestamp for a slide or drag event.
 */
export interface SlidePoint {
  /** Horizontal pointer position in pixels. */
  x: number;
  /** Vertical pointer position in pixels. */
  y: number;
  /** Timestamp when the pointer event occurred. */
  time: Date;
}

/**
 * Pointer input modality for a slide or drag gesture.
 */
export type SlidePointerType = "mouse" | "touch" | "pen";

/**
 * Primary axis classification of a slide gesture.
 */
export type SlideDirectionType = "horizontal" | "vertical" | null;

/**
 * Directional breakdown of a slide gesture.
 */
export interface SlideDirection {
  /** Whether movement was toward the left (`dx < 0`). */
  left: boolean;
  /** Whether movement was toward the right (`dx > 0`). */
  right: boolean;
  /** Whether movement was upward (`dy < 0`). */
  up: boolean;
  /** Whether movement was downward (`dy > 0`). */
  down: boolean;
  /** Dominant axis, or `null` when undetermined. */
  type: SlideDirectionType;
  /** Clock-face direction from `1` to `12` (`12` is up, `3` is right). */
  hourType: number;
}

/**
 * Speed classification of a slide gesture.
 */
export type SlideSpeedType = "slow" | "fast";

/**
 * Distance classification of a slide gesture.
 */
export type SlideLengthType = "short" | "long";

/**
 * Computed metrics for a slide move or end event.
 */
export interface SlideData {
  /** Starting pointer point. */
  start: SlidePoint;
  /** Latest or ending pointer point. */
  end: SlidePoint;
  /** Input pointer modality. */
  pointerType: SlidePointerType;
  /** Horizontal delta (`end.x - start.x`) in pixels. */
  dx: number;
  /** Vertical delta (`end.y - start.y`) in pixels. */
  dy: number;
  /** Euclidean distance of the slide in pixels. */
  length: number;
  /** Elapsed time in milliseconds (`end.time - start.time`). */
  duration: number;
  /** Speed in pixels per millisecond. */
  speed: number;
  /** Angle in degrees within `(-180, 180]` (`0` right, `90` down, `180` left, `-90` up). */
  angle: number;
  /** Directional flags, dominant axis, and clock-face direction. */
  direction: SlideDirection;
  /** Speed classification relative to threshold. */
  speedType: SlideSpeedType;
  /** Length classification relative to threshold. */
  lengthType: SlideLengthType;
}

/**
 * Event payload passed to `useSlide` / `useDrag` `onStart`.
 */
export interface SlideStartEvent {
  /** Starting coordinates and timestamp. */
  data: SlidePoint;
  /** Underlying DOM pointer event. */
  nativeEvent: PointerEvent;
}

/**
 * Event payload passed to `useSlide` / `useDrag` `onMove` and `onEnd`.
 */
export interface SlideEvent {
  /** Computed slide metrics and coordinates. */
  data: SlideData;
  /** Underlying DOM pointer event. */
  nativeEvent: PointerEvent;
}

/**
 * Configuration options for `useSlide`.
 */
export interface UseSlideOptions {
  /** Called when sliding starts. */
  onStart?: (event: SlideStartEvent) => void;
  /** Called on every pointer move during the slide. */
  onMove?: (event: SlideEvent) => void;
  /** Called when sliding finishes. */
  onEnd?: (event: SlideEvent) => void;
}

/**
 * Return value of `useSlide`.
 */
export interface UseSlideReturn<T extends HTMLElement = HTMLElement> {
  /** Callback ref to attach to the slideable element. */
  ref: (node: T | null) => void;
  /** Styles required for reliable pointer sliding. */
  style: CSSProperties;
}

/**
 * Configuration options for `useDrag`.
 */
export interface UseDragOptions extends UseSlideOptions {
  /** Disables drag callbacks and state updates when `true`. */
  disabled?: boolean;
}

/**
 * Return value of `useDrag`.
 */
export interface UseDragReturn<T extends HTMLElement = HTMLElement> {
  /** Callback ref to attach to the drag handle element. */
  ref: (node: T | null) => void;
  /** Styles to spread onto the drag handle element. */
  style: CSSProperties;
  /** Whether a drag gesture is currently active. */
  dragging: boolean;
  /** Horizontal offset from the drag start in pixels. */
  dx: number;
  /** Vertical offset from the drag start in pixels. */
  dy: number;
}

/**
 * Formatting mode for `Number.format`.
 */
export type NumberFormatMode = "cap" | "compact" | "raw";

/**
 * Configuration options for `Number.format`.
 */
export interface FormatNumberOptions {
  /** Maximum character length or digit threshold before capping (default `2`). */
  length?: number;
  /** Formatting mode: `"cap"`, `"compact"`, or `"raw"` (default `"cap"`). */
  mode?: NumberFormatMode;
  /** Maximum decimal places for compact mode or floating-point numbers (default `1`). */
  decimals?: number;
}

/**
 * Audio source accepted by `Audio` utilities and `usePlayAudio`: a URL string, `File`, or `Blob`.
 */
export type AudioSource = string | File | Blob;

/**
 * Resolved playable audio source with an optional object URL cleanup callback.
 */
export interface ResolvedAudioSource {
  /** Playable URL string (remote/local URL or `blob:` object URL). */
  src: string;
  /** Revokes the created `blob:` object URL when applicable. */
  revoke: () => void;
}

/**
 * Options for `Audio.createElement`.
 */
export interface CreateAudioOptions {
  /** Initial playback volume from `0` to `1` (default `1`). */
  volume?: number;
  /** Whether playback loops automatically when ended (default `false`). */
  loop?: boolean;
  /** Playback speed multiplier (default `1`). */
  playbackRate?: number;
}

/**
 * Configuration options for `usePlayAudio`.
 */
export interface UsePlayAudioOptions extends CreateAudioOptions {
  /** Default audio URL, `File`, or `Blob` used when `play()` or `toggle()` is called without arguments. */
  source?: AudioSource | null;
  /** Callback invoked when audio playback finishes naturally. */
  onEnded?: () => void;
  /** Callback invoked when audio loading or playback fails. */
  onError?: (error: Error) => void;
}

/**
 * Return value of `usePlayAudio`.
 */
export interface UsePlayAudioReturn {
  /** Currently loaded audio source, or `null` when idle/stopped. */
  currentSource: AudioSource | null;
  /** Whether audio is actively playing. */
  isPlaying: boolean;
  /** Whether audio is loaded and paused. */
  isPaused: boolean;
  /** Whether audio is currently loading/buffering before playback starts. */
  isLoading: boolean;
  /** Total audio duration in seconds, or `0` if unknown. */
  duration: number;
  /** Current playback position in seconds. */
  currentTime: number;
  /** Last playback/loading error, or `null`. */
  error: Error | null;
  /** Plays the provided source (or `options.source` if omitted). */
  play: (source?: AudioSource | null) => Promise<void>;
  /** Pauses the active audio without clearing `currentSource`. */
  pause: () => void;
  /** Resumes the currently paused audio. */
  resume: () => Promise<void>;
  /** Toggles play/pause for the given source (or `options.source` if omitted). */
  toggle: (source?: AudioSource | null) => Promise<void>;
  /** Stops playback, resets time, and clears `currentSource`. */
  stop: () => void;
  /** Seeks to a timestamp in seconds. */
  seek: (time: number) => void;
  /** Updates playback volume clamped between `0` and `1`. */
  setVolume: (volume: number) => void;
}

/**
 * Configuration options for `useDragScroll`.
 */
export interface UseDragScrollOptions {
  /** Whether vertical mouse wheel events scroll the container horizontally (default `true`). */
  enableWheel?: boolean;
  /** Scroll multiplier applied to horizontal mouse drag distance (default `1.2`). */
  speed?: number;
}

/**
 * Event handlers returned by `useDragScroll` to spread onto the scrollable container.
 */
export interface UseDragScrollEvents {
  /** Starts mouse drag tracking on primary button press. */
  onMouseDown: (e: ReactMouseEvent) => void;
  /** Converts vertical wheel delta into horizontal scroll when `enableWheel` is enabled. */
  onWheel: (e: ReactWheelEvent) => void;
  /** Suppresses accidental clicks immediately following a drag gesture. */
  onClickCapture: (e: ReactMouseEvent) => void;
  /** Prevents native browser drag-and-drop ghost previews inside the scroll container. */
  onDragStart: (e: ReactDragEvent) => void;
}

/**
 * Return value of `useDragScroll`.
 */
export interface UseDragScrollReturn<T extends HTMLElement = HTMLDivElement> {
  /** Ref to attach to the horizontally scrollable container element. */
  ref: RefObject<T | null>;
  /** Whether a mouse drag-to-scroll gesture is currently active. */
  isDragging: boolean;
  /** Event handlers to spread onto the scrollable container element. */
  events: UseDragScrollEvents;
}

/**
 * Configuration options for `useSpeechVoices`.
 */
export interface UseSpeechVoicesOptions {
  /** Optional BCP 47 language tag or prefix to filter voices (e.g. `"en"` or `"en-US"`). */
  language?: string;
}

/**
 * Return value of `useSpeechVoices`.
 */
export interface UseSpeechVoicesReturn {
  /** Available voices from `speechSynthesis.getVoices()`. */
  voiceList: SpeechSynthesisVoice[];
  /** Default voice from `voiceList`, or `null` if unavailable. */
  defaultVoice: SpeechSynthesisVoice | null;
}

/**
 * Edge to which a sticky element is anchored.
 */
export type StickyEdge = "top" | "bottom";

/**
 * Configuration options for `useStickyTop` and `useStickyBottom`.
 */
export interface UseStickyOptions {
  /** Offset in pixels from the viewport edge (default `0`). */
  offset?: number;
  /** Disables sticky positioning and state tracking when `true`. */
  disabled?: boolean;
}

/**
 * Return value of `useStickyTop` and `useStickyBottom`.
 */
export interface UseStickyReturn<T extends HTMLElement = HTMLElement> {
  /** Callback ref to attach to the sticky element. */
  ref: (node: T | null) => void;
  /** Sticky positioning styles (`position: "sticky"` and `top` or `bottom`). */
  style: CSSProperties;
  /** Whether the element is currently stuck to the configured edge. */
  isSticky: boolean;
}

/**
 * Configuration options for `useTimeZone`.
 */
export interface UseTimeZoneOptions {
  /** Initial IANA time zone before client resolution (e.g. `"Europe/Prague"` or `"UTC"`). */
  defaultTimeZone?: string;
}

/**
 * Return value of `useTimeZone`.
 */
export interface UseTimeZoneReturn {
  /** Currently active IANA time zone (e.g. `"Europe/Prague"` or `"UTC"`). */
  timeZone: string;
  /** Sets a new IANA time zone. */
  setTimeZone: (newTimeZone: string) => void;
}

/**
 * RGB or RGBA tuple returned by `Color.toRgba`.
 */
export type RgbaColor =
  | [r: number, g: number, b: number]
  | [r: number, g: number, b: number, a: number];

/**
 * Custom clipboard key prefixed with `"x-"`.
 */
export type ClipboardCustomKey = `x-${string}`;

/**
 * Built-in or custom clipboard data type identifier.
 */
export type ClipboardDataType =
  | "text"
  | "json"
  | "html"
  | "uu5String"
  | "image"
  | "uu5Component"
  | ClipboardCustomKey;

/**
 * Component descriptor entry used in `uu5Component` clipboard payloads.
 */
export interface Uu5ComponentVariant {
  /** Icon identifier for the component variant. */
  icon?: string;
  /** Display name of the variant. */
  name: string;
  /** Short description of the variant. */
  desc?: string;
  /** Serialized component tag, props, and children. */
  data: {
    uu5Tag: string;
    props?: Record<string, unknown>;
    children?: unknown;
  };
}

/**
 * Value or promise-wrapped value accepted in a `Clipboard.write` map.
 */
export type ClipboardValue<T> = T | Promise<T>;

/**
 * Map of clipboard formats to values (or promises resolving to values) for `Clipboard.write`.
 */
export interface ClipboardValueMap {
  /** Plain text content. */
  text?: ClipboardValue<string>;
  /** JSON-serializable value. */
  json?: ClipboardValue<unknown>;
  /** HTML markup string. */
  html?: ClipboardValue<string>;
  /** uu5String markup. */
  uu5String?: ClipboardValue<string>;
  /** PNG image `Blob`. */
  image?: ClipboardValue<Blob>;
  /** List of `uu5Component` variants. */
  uu5Component?: ClipboardValue<Uu5ComponentVariant[]>;
  /** Custom `"x-*"` entries. */
  [key: ClipboardCustomKey]: unknown;
}

/**
 * Input accepted by `Clipboard.write` and `useClipboard().copy`.
 */
export type ClipboardWriteInput = string | Blob | ClipboardValueMap;

/**
 * Native or React clipboard event accepted by `Clipboard.read` and `Clipboard.write`.
 */
export type ClipboardEventLike = ClipboardEvent | ReactClipboardEvent<Element>;

/**
 * Configuration options for `useClipboard`.
 */
export interface UseClipboardOptions {
  /** Duration in milliseconds before `copied` resets to `false` (default `2000`). */
  copiedDuration?: number;
}

/**
 * Return value of `useClipboard`.
 */
export interface UseClipboardReturn {
  /** Whether the most recent `copy` succeeded (resets after `copiedDuration`). */
  copied: boolean;
  /** Error from the last failed `copy` attempt, or `null`. */
  error: Error | null;
  /** Writes text, an image `Blob`, or a format map to the clipboard. */
  copy: (
    textOrValueMap: ClipboardWriteInput,
    event?: ClipboardEventLike,
  ) => Promise<boolean>;
  /** Reads typed data from a `"paste"` clipboard event. */
  read: <T = unknown>(
    event: ClipboardEventLike,
    type?: ClipboardDataType,
  ) => T | undefined;
  /** Resets `copied` and `error` state. */
  reset: () => void;
}

/**
 * Supported theme modes for Hephaestus color tokens.
 */
export type ThemeType = "light" | "dark" | "amoled";

/**
 * Intensity variant exposed by every Hephaestus color scheme.
 */
export type ColorVariant = "vibrant";

/**
 * Named base palette colors defined across all themes.
 */
export type BaseColor =
  | "amber"
  | "black"
  | "blue"
  | "blue-grey"
  | "brown"
  | "cyan"
  | "dark-blue"
  | "dark-green"
  | "dark-grey"
  | "dark-purple"
  | "deep-orange"
  | "deep-purple"
  | "green"
  | "grey"
  | "indigo"
  | "light-blue"
  | "light-green"
  | "light-grey"
  | "lime"
  | "orange"
  | "pink"
  | "purple"
  | "red"
  | "teal"
  | "white"
  | "yellow"
  | "coral"
  | "crimson"
  | "emerald"
  | "gold"
  | "magenta"
  | "mint"
  | "navy"
  | "rose"
  | "silver"
  | "sky"
  | "slate"
  | "violet";

/**
 * Named IRIS application brand color tokens.
 */
export type AppColor =
  | "eleuthia"
  | "borealis"
  | "akaromi"
  | "kiroshi"
  | "tesseract"
  | "apertune"
  | "reliquary"
  | "spica"
  | "astra"
  | "amadeus"
  | "vex"
  | "nyxis";

/**
 * Semantic meaning color tokens for UI roles and feedback.
 */
export type MeaningColor =
  | "primary"
  | "secondary"
  | "neutral"
  | "dim"
  | "important"
  | "positive"
  | "warning"
  | "negative";

/**
 * Workflow and lifecycle state color tokens.
 */
export type StateColor =
  | "created"
  | "initial"
  | "active"
  | "final"
  | "alternative"
  | "problem"
  | "passive"
  | "failed"
  | "cancelled";

/**
 * Priority level color tokens.
 */
export type PriorityColor = "ultra" | "high" | "medium" | "low";

/**
 * Union of all Hephaestus color scheme names.
 */
export type ColorScheme =
  BaseColor | AppColor | MeaningColor | StateColor | PriorityColor;

/**
 * Custom clipboard key prefixed with `"x-"`.
 */
export type ClipboardCustomKey = `x-${string}`;

/**
 * Built-in or custom clipboard data type identifier.
 */
export type ClipboardDataType =
  | "text"
  | "json"
  | "html"
  | "uu5String"
  | "image"
  | "uu5Component"
  | ClipboardCustomKey;

/**
 * Component descriptor entry used in `uu5Component` clipboard payloads.
 */
export interface Uu5ComponentVariant {
  /** Icon identifier for the component variant. */
  icon?: string;
  /** Display name of the variant. */
  name: string;
  /** Short description of the variant. */
  desc?: string;
  /** Serialized component tag, props, and children. */
  data: {
    uu5Tag: string;
    props?: Record<string, unknown>;
    children?: unknown;
  };
}

/**
 * Value or promise-wrapped value accepted in a `Clipboard.write` map.
 */
export type ClipboardValue<T> = T | Promise<T>;

/**
 * Map of clipboard formats to values (or promises resolving to values) for `Clipboard.write`.
 */
export interface ClipboardValueMap {
  /** Plain text content. */
  text?: ClipboardValue<string>;
  /** JSON-serializable value. */
  json?: ClipboardValue<unknown>;
  /** HTML markup string. */
  html?: ClipboardValue<string>;
  /** uu5String markup. */
  uu5String?: ClipboardValue<string>;
  /** PNG image `Blob`. */
  image?: ClipboardValue<Blob>;
  /** List of `uu5Component` variants. */
  uu5Component?: ClipboardValue<Uu5ComponentVariant[]>;
  /** Custom `"x-*"` entries. */
  [key: ClipboardCustomKey]: unknown;
}

/**
 * Input accepted by `Clipboard.write` and `useClipboard().copy`.
 */
export type ClipboardWriteInput = string | Blob | ClipboardValueMap;

/**
 * Native or React clipboard event accepted by `Clipboard.read` and `Clipboard.write`.
 */
export type ClipboardEventLike = ClipboardEvent | ReactClipboardEvent<Element>;

/**
 * Configuration options for `useClipboard`.
 */
export interface UseClipboardOptions {
  /** Duration in milliseconds before `copied` resets to `false` (default `2000`). */
  copiedDuration?: number;
}

/**
 * Return value of `useClipboard`.
 */
export interface UseClipboardReturn {
  /** Whether the most recent `copy` succeeded (resets after `copiedDuration`). */
  copied: boolean;
  /** Error from the last failed `copy` attempt, or `null`. */
  error: Error | null;
  /** Writes text, an image `Blob`, or a format map to the clipboard. */
  copy: (
    textOrValueMap: ClipboardWriteInput,
    event?: ClipboardEventLike,
  ) => Promise<boolean>;
  /** Reads typed data from a `"paste"` clipboard event. */
  read: <T = unknown>(
    event: ClipboardEventLike,
    type?: ClipboardDataType,
  ) => T | undefined;
  /** Resets `copied` and `error` state. */
  reset: () => void;
}

/**
 * Supported theme modes for Hephaestus color tokens.
 */
export type ThemeType = "light" | "dark" | "amoled";

/**
 * Intensity variant exposed by every Hephaestus color scheme.
 */
export type ColorVariant = "vibrant";

/**
 * Named base palette colors defined across all themes.
 */
export type BaseColor =
  | "amber"
  | "black"
  | "blue"
  | "blue-grey"
  | "brown"
  | "cyan"
  | "dark-blue"
  | "dark-green"
  | "dark-grey"
  | "dark-purple"
  | "deep-orange"
  | "deep-purple"
  | "green"
  | "grey"
  | "indigo"
  | "light-blue"
  | "light-green"
  | "light-grey"
  | "lime"
  | "orange"
  | "pink"
  | "purple"
  | "red"
  | "teal"
  | "white"
  | "yellow"
  | "coral"
  | "crimson"
  | "emerald"
  | "gold"
  | "magenta"
  | "mint"
  | "navy"
  | "rose"
  | "silver"
  | "sky"
  | "slate"
  | "violet";

/**
 * Named IRIS application brand color tokens.
 */
export type AppColor =
  | "eleuthia"
  | "borealis"
  | "akaromi"
  | "kiroshi"
  | "tesseract"
  | "apertune"
  | "reliquary"
  | "spica"
  | "astra"
  | "amadeus"
  | "vex"
  | "nyxis";

/**
 * Semantic meaning color tokens for UI roles and feedback.
 */
export type MeaningColor =
  | "primary"
  | "secondary"
  | "neutral"
  | "dim"
  | "important"
  | "positive"
  | "warning"
  | "negative";

/**
 * Workflow and lifecycle state color tokens.
 */
export type StateColor =
  | "created"
  | "initial"
  | "active"
  | "final"
  | "alternative"
  | "problem"
  | "passive"
  | "failed"
  | "cancelled";

/**
 * Priority level color tokens.
 */
export type PriorityColor = "ultra" | "high" | "medium" | "low";

/**
 * Union of all Hephaestus color scheme names.
 */
export type ColorScheme =
  BaseColor | AppColor | MeaningColor | StateColor | PriorityColor;
