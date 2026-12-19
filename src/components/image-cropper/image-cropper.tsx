"use client";

import * as React from "react";
import {
  IconFlipHorizontal,
  IconFlipVertical,
  IconPhoto,
  IconRotate,
  IconRotate2,
  IconRotateClockwise,
} from "../../icons";
import { cn } from "../../lib/utils";
import { Button } from "../button/button";
import { Dialog } from "../dialog/dialog";
import { DialogContent } from "../dialog/dialog-content";
import { DialogFooter } from "../dialog/dialog-footer";
import { DialogHeader } from "../dialog/dialog-header";
import { DialogTitle } from "../dialog/dialog-title";
import { Slider } from "../slider/slider";

/**
 * Supported aspect ratio presets for {@link ImageCropper}.
 */
export type ImageCropperAspectRatio = "square" | "banner" | "sidebar";

/**
 * Props accepted by {@link ImageCropper}.
 */
export interface ImageCropperProps {
  /** Controlled open state of the cropper dialog. */
  open: boolean;
  /** Callback fired when the dialog open state changes. */
  onOpenChange: (open: boolean) => void;
  /** Source image file to crop. */
  imageFile: File | null;
  /** Target aspect ratio and output resolution preset. Defaults to `"square"`. */
  aspectRatio?: ImageCropperAspectRatio;
  /** Optional dialog title. Defaults to `"Crop Image"`. */
  title?: string;
  /** Callback invoked with the cropped WebP `File` upon confirmation. */
  onCropComplete: (croppedFile: File) => void;
}

interface Dimensions {
  width: number;
  height: number;
}

interface Point {
  x: number;
  y: number;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.02;
const WHEEL_ZOOM_STEP = 0.08;
const WEBP_QUALITY = 0.92;

const ASPECT_PRESETS: Record<
  ImageCropperAspectRatio,
  { ratio: number; outWidth: number; outHeight: number }
> = {
  square: { ratio: 1, outWidth: 512, outHeight: 512 },
  banner: { ratio: 6, outWidth: 1536, outHeight: 256 },
  sidebar: { ratio: 2, outWidth: 800, outHeight: 400 },
};

function getEffectiveDimensions(
  size: Dimensions,
  rotation: number,
): Dimensions {
  const isRotated = rotation === 90 || rotation === 270;
  return isRotated
    ? { width: size.height, height: size.width }
    : { width: size.width, height: size.height };
}

function clampPosition(
  pos: Point,
  naturalSize: Dimensions | null,
  cropBox: Dimensions,
  minScale: number,
  zoom: number,
  rotation: number,
): Point {
  if (!naturalSize || cropBox.width === 0 || cropBox.height === 0) {
    return { x: 0, y: 0 };
  }

  const effective = getEffectiveDimensions(naturalSize, rotation);
  const dispW = effective.width * minScale * zoom;
  const dispH = effective.height * minScale * zoom;

  const maxX = Math.max(0, (dispW - cropBox.width) / 2);
  const maxY = Math.max(0, (dispH - cropBox.height) / 2);

  return {
    x: Math.min(Math.max(pos.x, -maxX), maxX),
    y: Math.min(Math.max(pos.y, -maxY), maxY),
  };
}

function computeCropBoxSize(
  container: Dimensions,
  targetRatio: number,
): Dimensions {
  let width = container.width * 0.92;
  let height = width / targetRatio;

  if (height > container.height * 0.82) {
    height = container.height * 0.82;
    width = height * targetRatio;
  }

  return { width, height };
}

function mapPositionToCanvas(
  pos: Point,
  scaleToCanvas: number,
  rotation: number,
  flipH: boolean,
  flipV: boolean,
): Point {
  let x = pos.x * scaleToCanvas;
  let y = pos.y * scaleToCanvas;

  if (rotation === 90) {
    [x, y] = [y, -x];
  } else if (rotation === 180) {
    [x, y] = [-x, -y];
  } else if (rotation === 270) {
    [x, y] = [-y, x];
  }

  return {
    x: flipH ? -x : x,
    y: flipV ? -y : y,
  };
}

async function renderCroppedBlob(params: {
  image: HTMLImageElement;
  naturalSize: Dimensions;
  cropBoxSize: Dimensions;
  outWidth: number;
  outHeight: number;
  minScale: number;
  zoom: number;
  rotation: number;
  flipH: boolean;
  flipV: boolean;
  position: Point;
}): Promise<Blob> {
  const {
    image,
    naturalSize,
    cropBoxSize,
    outWidth,
    outHeight,
    minScale,
    zoom,
    rotation,
    flipH,
    flipV,
    position,
  } = params;

  const canvas = document.createElement("canvas");
  canvas.width = outWidth;
  canvas.height = outHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not initialize canvas context.");

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.translate(outWidth / 2, outHeight / 2);
  ctx.rotate((rotation * Math.PI) / 180);
  ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);

  const scaleToCanvas = outWidth / cropBoxSize.width;
  const scaledDispW = naturalSize.width * minScale * zoom * scaleToCanvas;
  const scaledDispH = naturalSize.height * minScale * zoom * scaleToCanvas;
  const offset = mapPositionToCanvas(
    position,
    scaleToCanvas,
    rotation,
    flipH,
    flipV,
  );

  ctx.drawImage(
    image,
    -scaledDispW / 2 + offset.x,
    -scaledDispH / 2 + offset.y,
    scaledDispW,
    scaledDispH,
  );

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/webp", WEBP_QUALITY),
  );
  if (!blob) throw new Error("Failed to encode cropped image.");
  return blob;
}

/**
 * Interactive modal image cropper supporting pan, zoom, 90-degree rotation,
 * horizontal/vertical flips, and high-resolution WebP export.
 */
export function ImageCropper({
  open,
  onOpenChange,
  imageFile,
  aspectRatio = "square",
  title = "Crop Image",
  onCropComplete,
}: ImageCropperProps): React.JSX.Element {
  const [imageSrc, setImageSrc] = React.useState<string | null>(null);
  const [naturalSize, setNaturalSize] = React.useState<Dimensions | null>(null);
  const [cropBoxSize, setCropBoxSize] = React.useState<Dimensions>({
    width: 0,
    height: 0,
  });
  const [minScale, setMinScale] = React.useState(1);

  const [zoom, setZoom] = React.useState(MIN_ZOOM);
  const [rotation, setRotation] = React.useState(0);
  const [flipH, setFlipH] = React.useState(false);
  const [flipV, setFlipV] = React.useState(false);
  const [position, setPosition] = React.useState<Point>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = React.useState(false);
  const [dragStart, setDragStart] = React.useState<Point>({ x: 0, y: 0 });
  const [isProcessing, setIsProcessing] = React.useState(false);

  const containerRef = React.useRef<HTMLDivElement>(null);
  const imageRef = React.useRef<HTMLImageElement>(null);

  const preset = ASPECT_PRESETS[aspectRatio];

  React.useEffect(() => {
    if (!imageFile || !open) {
      setImageSrc(null);
      setNaturalSize(null);
      return;
    }
    const objectUrl = URL.createObjectURL(imageFile);
    setImageSrc(objectUrl);
    setZoom(MIN_ZOOM);
    setRotation(0);
    setFlipH(false);
    setFlipV(false);
    setPosition({ x: 0, y: 0 });

    return () => URL.revokeObjectURL(objectUrl);
  }, [imageFile, open]);

  const measureAndUpdate = React.useCallback(() => {
    if (!containerRef.current || !naturalSize) return;
    const { clientWidth, clientHeight } = containerRef.current;
    if (clientWidth === 0 || clientHeight === 0) return;

    const nextBox = computeCropBoxSize(
      { width: clientWidth, height: clientHeight },
      preset.ratio,
    );
    const effective = getEffectiveDimensions(naturalSize, rotation);
    const nextMinScale = Math.max(
      nextBox.width / effective.width,
      nextBox.height / effective.height,
    );

    setCropBoxSize(nextBox);
    setMinScale(nextMinScale);
    setPosition((prev) =>
      clampPosition(prev, naturalSize, nextBox, nextMinScale, zoom, rotation),
    );
  }, [naturalSize, preset.ratio, rotation, zoom]);

  React.useEffect(() => {
    if (!open || !naturalSize) return;
    measureAndUpdate();
    window.addEventListener("resize", measureAndUpdate);
    return () => window.removeEventListener("resize", measureAndUpdate);
  }, [open, naturalSize, measureAndUpdate]);

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    setNaturalSize({ width: img.naturalWidth, height: img.naturalHeight });
  };

  const updatePan = React.useCallback(
    (clientX: number, clientY: number) => {
      if (!naturalSize) return;
      const rawPos = { x: clientX - dragStart.x, y: clientY - dragStart.y };
      setPosition(
        clampPosition(
          rawPos,
          naturalSize,
          cropBoxSize,
          minScale,
          zoom,
          rotation,
        ),
      );
    },
    [naturalSize, dragStart, cropBoxSize, minScale, zoom, rotation],
  );

  React.useEffect(() => {
    if (!isDragging) return;
    const onMove = (e: MouseEvent) => updatePan(e.clientX, e.clientY);
    const onUp = () => setIsDragging(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [isDragging, updatePan]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (e.touches.length === 1 && touch) {
      setIsDragging(true);
      setDragStart({
        x: touch.clientX - position.x,
        y: touch.clientY - position.y,
      });
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!isDragging || e.touches.length !== 1 || !touch) return;
    updatePan(touch.clientX, touch.clientY);
  };

  const handleZoomChange = (nextZoom: number) => {
    const clampedZoom = Math.min(Math.max(nextZoom, MIN_ZOOM), MAX_ZOOM);
    setZoom(clampedZoom);
    if (naturalSize) {
      setPosition((prev) =>
        clampPosition(
          prev,
          naturalSize,
          cropBoxSize,
          minScale,
          clampedZoom,
          rotation,
        ),
      );
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -WHEEL_ZOOM_STEP : WHEEL_ZOOM_STEP;
    handleZoomChange(zoom + delta);
  };

  const handleRotate = (deg: number) => {
    const nextRot = (rotation + deg + 360) % 360;
    setRotation(nextRot);
    if (naturalSize) {
      setPosition((prev) =>
        clampPosition(prev, naturalSize, cropBoxSize, minScale, zoom, nextRot),
      );
    }
  };

  const handleReset = () => {
    setZoom(MIN_ZOOM);
    setRotation(0);
    setFlipH(false);
    setFlipV(false);
    setPosition({ x: 0, y: 0 });
  };

  const handleSaveCrop = async () => {
    if (!imageRef.current || !naturalSize || cropBoxSize.width === 0) return;
    setIsProcessing(true);

    try {
      const blob = await renderCroppedBlob({
        image: imageRef.current,
        naturalSize,
        cropBoxSize,
        outWidth: preset.outWidth,
        outHeight: preset.outHeight,
        minScale,
        zoom,
        rotation,
        flipH,
        flipV,
        position,
      });

      const fileName = `${imageFile?.name?.replace(/\.[^/.]+$/, "") || "asset"}-cropped.webp`;
      onCropComplete(new File([blob], fileName, { type: "image/webp" }));
      onOpenChange(false);
    } catch (err) {
      console.error("Crop error:", err);
    } finally {
      setIsProcessing(false);
    }
  };

  const baseImageWidth = naturalSize ? naturalSize.width * minScale : 0;
  const baseImageHeight = naturalSize ? naturalSize.height * minScale : 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 p-0 sm:max-w-3xl md:max-w-4xl w-[95vw] max-w-[95vw] overflow-hidden">
        <DialogHeader className="p-5 pb-3">
          <DialogTitle className="text-base font-bold text-(--foreground)">
            {title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 px-5">
          {/* Main Crop Viewport */}
          <div
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={() => setIsDragging(false)}
            onWheel={handleWheel}
            className="h-80 rounded-2xl bg-black/95 sm:h-96 md:h-105 relative isolate flex w-full cursor-grab items-center justify-center overflow-hidden border border-(--border) select-none active:cursor-grabbing"
          >
            {imageSrc && (
              <img
                ref={imageRef}
                src={imageSrc}
                alt="Crop target"
                onLoad={handleImageLoad}
                draggable={false}
                className="pointer-events-none absolute max-w-none transition-transform duration-75 select-none"
                style={{
                  width: baseImageWidth ? `${baseImageWidth}px` : "auto",
                  height: baseImageHeight ? `${baseImageHeight}px` : "auto",
                  transform: `translate(${position.x}px, ${position.y}px) rotate(${rotation}deg) scale(${flipH ? -zoom : zoom}, ${flipV ? -zoom : zoom})`,
                }}
              />
            )}

            {cropBoxSize.width > 0 && (
              <div className="inset-0 pointer-events-none absolute z-20 flex items-center justify-center">
                <div
                  className={cn(
                    "border-white/95 shadow-black/65 relative border-2 shadow-[0_0_0_9999px] transition-all",
                    aspectRatio === "square" ? "rounded-full" : "rounded-2xl",
                  )}
                  style={{
                    width: `${cropBoxSize.width}px`,
                    height: `${cropBoxSize.height}px`,
                  }}
                >
                  <div className="-top-1.5 -left-1.5 size-4 border-white absolute border-t-2 border-l-2" />
                  <div className="-top-1.5 -right-1.5 size-4 border-white absolute border-t-2 border-r-2" />
                  <div className="-bottom-1.5 -left-1.5 size-4 border-white absolute border-b-2 border-l-2" />
                  <div className="-right-1.5 -bottom-1.5 size-4 border-white absolute border-r-2 border-b-2" />
                </div>
              </div>
            )}
          </div>

          {/* Transformation Action Buttons Bar */}
          <div className="gap-2 rounded-2xl p-1.5 sm:grid-cols-4 grid grid-cols-2 border border-(--border) bg-(--background)/50">
            <Button
              type="button"
              variant="ghost"
              size="s"
              startIcon={<IconRotate className="size-4" />}
              onClick={() => handleRotate(-90)}
              className="text-(--color-grey-vibrant) hover:text-(--foreground)"
            >
              Rotate Left
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="s"
              startIcon={<IconRotateClockwise className="size-4" />}
              onClick={() => handleRotate(90)}
              className="text-(--color-grey-vibrant) hover:text-(--foreground)"
            >
              Rotate Right
            </Button>

            <Button
              type="button"
              variant={flipH ? "secondary" : "ghost"}
              size="s"
              startIcon={<IconFlipHorizontal className="size-4" />}
              onClick={() => setFlipH((prev) => !prev)}
              className={cn(
                !flipH &&
                  "text-(--color-grey-vibrant) hover:text-(--foreground)",
              )}
            >
              Flip H
            </Button>

            <Button
              type="button"
              variant={flipV ? "secondary" : "ghost"}
              size="s"
              startIcon={<IconFlipVertical className="size-4" />}
              onClick={() => setFlipV((prev) => !prev)}
              className={cn(
                !flipV &&
                  "text-(--color-grey-vibrant) hover:text-(--foreground)",
              )}
            >
              Flip V
            </Button>
          </div>

          {/* Zoom Slider Control */}
          <div className="gap-3 rounded-2xl px-3.5 py-2 flex items-center border border-(--border) bg-(--background)/40">
            <IconPhoto className="size-4 shrink-0 text-(--color-grey-vibrant)" />
            <Slider
              aria-label="Zoom"
              min={MIN_ZOOM}
              max={MAX_ZOOM}
              step={ZOOM_STEP}
              value={zoom}
              onValueChange={([next]) => handleZoomChange(next ?? MIN_ZOOM)}
              className="flex-1"
            />
            <IconPhoto className="size-5 shrink-0 text-(--color-grey-vibrant)" />

            <Button
              type="button"
              variant="ghost"
              size="xs"
              iconOnly
              onClick={handleReset}
              title="Reset transformations"
              aria-label="Reset transformations"
              className="text-(--color-grey-vibrant) hover:text-(--foreground)"
            >
              <IconRotate2 className="size-4" />
            </Button>
          </div>
        </div>

        <DialogFooter className="mt-4 p-5 pt-3 border-t border-(--border)">
          <Button
            type="button"
            variant="outline"
            size="s"
            disabled={isProcessing}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            size="s"
            loading={isProcessing}
            loadingText="Saving..."
            onClick={handleSaveCrop}
          >
            Save Crop
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
