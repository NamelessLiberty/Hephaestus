export interface PlayerChapter {
  title: string;
  startSec: number;
  endSec: number;
}

export interface PlayerAudioTrack {
  index: number;
  label: string;
  language?: string;
  codec?: string;
}

export interface PlayerSubtitleTrack {
  index: number;
  label: string;
  language?: string;
  codec: string;
  src: string;
}

export interface MediaCapabilityResult {
  supported: boolean;
  smooth: boolean;
  powerEfficient: boolean;
  reason?: string;
}

export interface PlayerStateSnapshot {
  playing: boolean;
  paused: boolean;
  buffering: boolean;
  ended: boolean;
  currentTime: number;
  duration: number;
  bufferedEnd: number;
  volume: number;
  muted: boolean;
  playbackRate: number;
  audioNormalization: boolean;
  hasLoadedMetadata: boolean;
  videoWidth: number;
  videoHeight: number;
  error: string | null;
}

export type PlayerEventMap = {
  statechange: PlayerStateSnapshot;
  timeupdate: number;
  ended: void;
  error: string;
};

export interface PlayerAdapter {
  readonly kind: "html5" | "mpv";
  load(src: string, startSec?: number): Promise<void>;
  play(): Promise<void>;
  pause(): void;
  seek(timeSec: number): void;
  setVolume(volume: number): void;
  setMuted(muted: boolean): void;
  setPlaybackRate(rate: number): void;
  setAudioNormalization?(enabled: boolean): void;
  promptRemotePlayback?(): Promise<void>;
  getState(): PlayerStateSnapshot;
  on<K extends keyof PlayerEventMap>(
    event: K,
    listener: (payload: PlayerEventMap[K]) => void,
  ): () => void;
  destroy(): void;
}

/**
 * Checks whether the current browser / WebView can decode a video MIME+codec string
 * using `navigator.mediaCapabilities.decodingInfo()` (with a `<video>.canPlayType` fallback).
 */
export async function probeVideoCodecSupport(
  mimeCodec: string | null | undefined,
  width?: number | null,
  height?: number | null,
): Promise<MediaCapabilityResult> {
  if (!mimeCodec || typeof window === "undefined") {
    return { supported: true, smooth: true, powerEfficient: false };
  }

  if (navigator.mediaCapabilities?.decodingInfo) {
    try {
      const info = await navigator.mediaCapabilities.decodingInfo({
        type: "file",
        video: {
          contentType: mimeCodec,
          width: width && width > 0 ? width : 1920,
          height: height && height > 0 ? height : 1080,
          bitrate: 8_000_000,
          framerate: 24,
        },
      });
      return {
        supported: info.supported,
        smooth: info.smooth,
        powerEfficient: info.powerEfficient,
        reason: info.supported
          ? undefined
          : `Device does not support decoding ${mimeCodec}`,
      };
    } catch {
      /* fall through to canPlayType */
    }
  }

  const probeEl = document.createElement("video");
  const canPlay = probeEl.canPlayType(mimeCodec);
  return {
    supported: canPlay === "probably" || canPlay === "maybe",
    smooth: canPlay === "probably",
    powerEfficient: false,
    reason:
      canPlay === ""
        ? `Device does not support decoding ${mimeCodec}`
        : undefined,
  };
}

export class Html5VideoAdapter implements PlayerAdapter {
  public readonly kind = "html5" as const;
  private video: HTMLVideoElement;
  private listeners: {
    [K in keyof PlayerEventMap]: Set<(payload: PlayerEventMap[K]) => void>;
  } = {
    statechange: new Set(),
    timeupdate: new Set(),
    ended: new Set(),
    error: new Set(),
  };
  private pendingStartSec: number | null = null;
  private buffering = false;
  private lastError: string | null = null;
  private cleanupFns: Array<() => void> = [];
  private logicalVolume = 1;
  private audioNormalization = false;
  private audioCtx: AudioContext | null = null;
  private gainNode: GainNode | null = null;
  private compressorNode: DynamicsCompressorNode | null = null;
  private sourceNode: MediaElementAudioSourceNode | null = null;

  constructor(videoEl: HTMLVideoElement) {
    this.video = videoEl;
    this.logicalVolume = videoEl.volume ?? 1;
    this.bindEvents();
  }

  private ensureAudioGraph() {
    if (this.audioCtx || typeof window === "undefined") return;
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return;
    try {
      const ctx = new Ctx();
      const source = ctx.createMediaElementSource(this.video);
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -24;
      compressor.knee.value = 30;
      compressor.ratio.value = 12;
      compressor.attack.value = 0.003;
      compressor.release.value = 0.25;

      const gain = ctx.createGain();
      gain.gain.value = this.logicalVolume > 1 ? this.logicalVolume : 1;

      if (this.audioNormalization) {
        source.connect(compressor);
        compressor.connect(gain);
      } else {
        source.connect(gain);
      }
      gain.connect(ctx.destination);

      this.audioCtx = ctx;
      this.sourceNode = source;
      this.compressorNode = compressor;
      this.gainNode = gain;
    } catch {
      /* CORS or already connected */
    }
  }

  private bindEvents() {
    const emitState = () => {
      const state = this.getState();
      for (const fn of this.listeners.statechange) fn(state);
    };

    const onPlay = () => {
      this.buffering = false;
      emitState();
    };
    const onPause = () => emitState();
    const onWaiting = () => {
      this.buffering = true;
      emitState();
    };
    const onCanPlay = () => {
      this.buffering = false;
      if (this.pendingStartSec !== null && this.pendingStartSec > 0) {
        const target = this.pendingStartSec;
        this.pendingStartSec = null;
        if (Math.abs(this.video.currentTime - target) > 1) {
          this.video.currentTime = target;
        }
      }
      emitState();
    };
    const onTimeUpdate = () => {
      const t = this.video.currentTime || 0;
      for (const fn of this.listeners.timeupdate) fn(t);
      emitState();
    };
    const onProgress = () => emitState();
    const onVolumeChange = () => emitState();
    const onRateChange = () => emitState();
    const onEnded = () => {
      for (const fn of this.listeners.ended) fn();
      emitState();
    };
    const onError = () => {
      const code = this.video.error?.code;
      const msg =
        code === 3
          ? "Video decode error: codec may not be supported on this device."
          : code === 4
            ? "Media format or stream source is not supported."
            : "Playback error occurred.";
      this.lastError = msg;
      this.buffering = false;
      for (const fn of this.listeners.error) fn(msg);
      emitState();
    };

    const pairs: Array<[string, EventListener]> = [
      ["play", onPlay],
      ["playing", onPlay],
      ["pause", onPause],
      ["waiting", onWaiting],
      ["canplay", onCanPlay],
      ["loadedmetadata", onCanPlay],
      ["timeupdate", onTimeUpdate],
      ["progress", onProgress],
      ["volumechange", onVolumeChange],
      ["ratechange", onRateChange],
      ["ended", onEnded],
      ["error", onError],
    ];

    for (const [ev, fn] of pairs) {
      this.video.addEventListener(ev, fn);
      this.cleanupFns.push(() => this.video.removeEventListener(ev, fn));
    }
  }

  public async load(src: string, startSec?: number): Promise<void> {
    this.lastError = null;
    this.buffering = true;
    this.pendingStartSec = startSec && startSec > 0 ? startSec : null;
    if (this.video.src !== src) {
      this.video.src = src;
      this.video.load();
    } else if (this.pendingStartSec !== null) {
      this.video.currentTime = this.pendingStartSec;
      this.pendingStartSec = null;
    }
  }

  public async play(): Promise<void> {
    if (this.audioCtx?.state === "suspended") {
      await this.audioCtx.resume().catch(() => {});
    }
    await this.video.play();
  }

  public pause(): void {
    this.video.pause();
  }

  public seek(timeSec: number): void {
    const dur = Number.isFinite(this.video.duration)
      ? this.video.duration
      : Infinity;
    this.video.currentTime = Math.max(0, Math.min(timeSec, dur));
  }

  public setVolume(volume: number): void {
    const clamped = Math.max(0, Math.min(2, volume));
    this.logicalVolume = clamped;
    if (clamped > 1) {
      this.ensureAudioGraph();
      this.video.volume = 1;
      if (this.gainNode) this.gainNode.gain.value = clamped;
    } else {
      this.video.volume = clamped;
      if (this.gainNode) this.gainNode.gain.value = 1;
    }
    if (clamped > 0 && this.video.muted) {
      this.video.muted = false;
    }
    for (const fn of this.listeners.statechange) fn(this.getState());
  }

  public setAudioNormalization(enabled: boolean): void {
    this.audioNormalization = enabled;
    if (enabled) {
      this.ensureAudioGraph();
    }
    if (this.sourceNode && this.compressorNode && this.gainNode) {
      try {
        this.sourceNode.disconnect();
        this.compressorNode.disconnect();
        if (enabled) {
          this.sourceNode.connect(this.compressorNode);
          this.compressorNode.connect(this.gainNode);
        } else {
          this.sourceNode.connect(this.gainNode);
        }
      } catch {
        /* ignored */
      }
    }
    for (const fn of this.listeners.statechange) fn(this.getState());
  }

  public async promptRemotePlayback(): Promise<void> {
    const remote = (
      this.video as HTMLVideoElement & {
        remote?: { prompt?: () => Promise<void> };
      }
    ).remote;
    if (remote?.prompt) {
      await remote.prompt();
    } else {
      throw new Error(
        "Remote Playback / Cast is not supported in this browser.",
      );
    }
  }

  public setMuted(muted: boolean): void {
    this.video.muted = muted;
  }

  public setPlaybackRate(rate: number): void {
    this.video.playbackRate = rate;
  }

  public getState(): PlayerStateSnapshot {
    let bufferedEnd = 0;
    try {
      const b = this.video.buffered;
      if (b.length > 0) {
        bufferedEnd = b.end(b.length - 1);
      }
    } catch {
      /* ignored */
    }

    return {
      playing: !this.video.paused && !this.video.ended,
      paused: this.video.paused,
      buffering: this.buffering,
      ended: this.video.ended,
      currentTime: Number.isFinite(this.video.currentTime)
        ? this.video.currentTime
        : 0,
      duration: Number.isFinite(this.video.duration) ? this.video.duration : 0,
      bufferedEnd,
      volume: this.logicalVolume,
      muted: this.video.muted,
      playbackRate: this.video.playbackRate,
      audioNormalization: this.audioNormalization,
      hasLoadedMetadata: this.video.readyState >= 1,
      videoWidth: this.video.videoWidth || 0,
      videoHeight: this.video.videoHeight || 0,
      error: this.lastError,
    };
  }

  public on<K extends keyof PlayerEventMap>(
    event: K,
    listener: (payload: PlayerEventMap[K]) => void,
  ): () => void {
    this.listeners[event].add(listener);
    return () => {
      this.listeners[event].delete(listener);
    };
  }

  public destroy(): void {
    for (const fn of this.cleanupFns) fn();
    this.cleanupFns = [];
    this.listeners.statechange.clear();
    this.listeners.timeupdate.clear();
    this.listeners.ended.clear();
    this.listeners.error.clear();
    if (this.audioCtx) {
      void this.audioCtx.close().catch(() => {});
      this.audioCtx = null;
    }
  }
}
