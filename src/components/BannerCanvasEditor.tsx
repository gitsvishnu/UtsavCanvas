import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState
} from 'react';
import {
  Arc,
  Circle,
  Ellipse,
  Group,
  Image as KonvaImage,
  Layer,
  Line,
  Rect,
  Ring,
  Stage,
  Star,
  Text,
  Transformer,
  Wedge
} from 'react-konva';
import type Konva from 'konva';
import {
  ASPECT_RATIOS,
  type ActiveStickerItem,
  type AspectRatioKey,
  type BannerEditorState,
  type BannerLayoutId,
  type BannerTemplate,
  type BgPatternStyle,
  type EventStickerId,
  type MotifStyle,
  type OccasionCategory,
  type WisherPhotoSlot
} from '../types/banner';
import { getBannerLanguageMeta } from '../i18n/uiStrings';
import { loadHtmlImage } from '../services/bgRemovalService';

export interface BannerCanvasEditorHandle {
  exportHighResPng: () => Promise<string>;
}

interface BannerCanvasEditorProps {
  template: BannerTemplate;
  state: BannerEditorState;
  selectedStickerId?: string | null;
  onSelectSticker?: (id: string | null) => void;
  onTapPhotoSlot?: () => void;
  onTapTopLeaderSlot?: (leaderId: string) => void;
  onTapWisherSlot?: (wisherId: string) => void;
  onStickerMove?: (id: string, x: number, y: number) => void;
  onStickerScaleChange?: (id: string, scale: number) => void;
}

interface LayoutMetrics {
  width: number;
  height: number;
  padX: number;
  topLeadersY: number;
  topLeadersH: number;
  showTopLeaders: boolean;
  badgeY: number;
  headlineY: number;
  headlineX: number;
  headlineW: number;
  headlineMaxH: number;
  photoCenterX: number;
  photoCenterY: number;
  photoWidth: number;
  photoHeight: number;
  recipientX: number;
  recipientY: number;
  recipientW: number;
  wishX: number;
  wishY: number;
  wishWidth: number;
  wishMaxH: number;
  metaY: number;
  wishersY: number;
  wishersHeight: number;
  showWishers: boolean;
  isCollage: boolean;
  isArch: boolean;
  isPoster: boolean;
  isHierarchy: boolean;
  footerH: number;
  footerY: number;
  isCompactSquare: boolean;
}

function computeLayout(ratio: AspectRatioKey, layoutId: BannerLayoutId): LayoutMetrics {
  const spec = ASPECT_RATIOS[ratio];
  const w = spec.stageWidth;
  const h = spec.stageHeight;

  const footerH = ratio === '9:16' ? 42 : 34;
  const footerY = h - footerH;
  const isArch = layoutId === 'royal-arch';
  const isPoster = layoutId === 'celebration-poster';
  const isCollage = layoutId === 'multi-collage';
  const isHierarchy = layoutId === 'leader-hierarchy';

  const showWishers =
    isHierarchy ||
    layoutId === 'wishers-strip' ||
    isCollage ||
    isArch ||
    isPoster;

  // 0. LEADER HIERARCHY (Superior Leaders Top -> Me/Hero Center -> Team/Junior Leaders Bottom)
  if (isHierarchy) {
    if (ratio === '9:16') {
      return {
        width: w,
        height: h,
        padX: 18,
        topLeadersY: 14,
        topLeadersH: 94,
        showTopLeaders: true,
        badgeY: 114,
        headlineX: 18,
        headlineW: w - 36,
        headlineY: 136,
        headlineMaxH: 48,
        photoCenterX: w / 2,
        photoCenterY: 256,
        photoWidth: 144,
        photoHeight: 144,
        recipientX: 22,
        recipientY: 334,
        recipientW: w - 44,
        wishX: 22,
        wishY: 376,
        wishWidth: w - 44,
        wishMaxH: 76,
        metaY: 456,
        wishersY: 474,
        wishersHeight: 112,
        showWishers: true,
        isCollage: false,
        isArch: false,
        isPoster: false,
        isHierarchy: true,
        footerH,
        footerY,
        isCompactSquare: false
      };
    }
    if (ratio === '4:5') {
      return {
        width: w,
        height: h,
        padX: 16,
        topLeadersY: 10,
        topLeadersH: 76,
        showTopLeaders: true,
        badgeY: 90,
        headlineX: 16,
        headlineW: w - 32,
        headlineY: 110,
        headlineMaxH: 36,
        photoCenterX: 88,
        photoCenterY: 222,
        photoWidth: 114,
        photoHeight: 118,
        recipientX: 156,
        recipientY: 152,
        recipientW: 188,
        wishX: 156,
        wishY: 192,
        wishWidth: 188,
        wishMaxH: 106,
        metaY: 300,
        wishersY: 316,
        wishersHeight: 88,
        showWishers: true,
        isCollage: false,
        isArch: false,
        isPoster: false,
        isHierarchy: true,
        footerH,
        footerY,
        isCompactSquare: true
      };
    }
    // 1:1 Leader Hierarchy
    return {
      width: w,
      height: h,
      padX: 14,
      topLeadersY: 8,
      topLeadersH: 64,
      showTopLeaders: true,
      badgeY: 75,
      headlineX: 16,
      headlineW: w - 32,
      headlineY: 94,
      headlineMaxH: 28,
      photoCenterX: 78,
      photoCenterY: 184,
      photoWidth: 96,
      photoHeight: 102,
      recipientX: 140,
      recipientY: 132,
      recipientW: 204,
      wishX: 140,
      wishY: 170,
      wishWidth: 204,
      wishMaxH: 72,
      metaY: 244,
      wishersY: 250,
      wishersHeight: 68,
      showWishers: true,
      isCollage: false,
      isArch: false,
      isPoster: false,
      isHierarchy: true,
      footerH,
      footerY,
      isCompactSquare: true
    };
  }

  // 1. MULTI-COLLAGE
  if (isCollage) {
    if (ratio === '9:16') {
      return {
        width: w,
        height: h,
        padX: 20,
        topLeadersY: 0,
        topLeadersH: 0,
        showTopLeaders: false,
        badgeY: 22,
        headlineX: 20,
        headlineW: w - 40,
        headlineY: 50,
        headlineMaxH: 56,
        photoCenterX: w / 2,
        photoCenterY: 194,
        photoWidth: 160,
        photoHeight: 160,
        recipientX: 24,
        recipientY: 288,
        recipientW: w - 48,
        wishX: 24,
        wishY: 328,
        wishWidth: w - 48,
        wishMaxH: 76,
        metaY: 408,
        wishersY: 436,
        wishersHeight: 142,
        showWishers: true,
        isCollage: true,
        isArch: false,
        isPoster: false,
        isHierarchy: false,
        footerH,
        footerY,
        isCompactSquare: false
      };
    }
    if (ratio === '4:5') {
      return {
        width: w,
        height: h,
        padX: 18,
        topLeadersY: 0,
        topLeadersH: 0,
        showTopLeaders: false,
        badgeY: 14,
        headlineX: 18,
        headlineW: w - 36,
        headlineY: 38,
        headlineMaxH: 44,
        photoCenterX: 98,
        photoCenterY: 160,
        photoWidth: 128,
        photoHeight: 134,
        recipientX: 174,
        recipientY: 94,
        recipientW: 166,
        wishX: 174,
        wishY: 132,
        wishWidth: 166,
        wishMaxH: 100,
        metaY: 238,
        wishersY: 268,
        wishersHeight: 134,
        showWishers: true,
        isCollage: true,
        isArch: false,
        isPoster: false,
        isHierarchy: false,
        footerH,
        footerY,
        isCompactSquare: true
      };
    }
    return {
      width: w,
      height: h,
      padX: 16,
      topLeadersY: 0,
      topLeadersH: 0,
      showTopLeaders: false,
      badgeY: 12,
      headlineX: 16,
      headlineW: w - 32,
      headlineY: 36,
      headlineMaxH: 38,
      photoCenterX: 86,
      photoCenterY: 148,
      photoWidth: 110,
      photoHeight: 116,
      recipientX: 156,
      recipientY: 82,
      recipientW: 186,
      wishX: 156,
      wishY: 120,
      wishWidth: 186,
      wishMaxH: 86,
      metaY: 212,
      wishersY: 232,
      wishersHeight: 86,
      showWishers: true,
      isCollage: true,
      isArch: false,
      isPoster: false,
      isHierarchy: false,
      footerH,
      footerY,
      isCompactSquare: true
    };
  }

  // 2. GRAND POSTER
  if (isPoster) {
    if (ratio === '9:16') {
      return {
        width: w,
        height: h,
        padX: 20,
        topLeadersY: 14,
        topLeadersH: 90,
        showTopLeaders: true,
        badgeY: 110,
        headlineX: 20,
        headlineW: w - 40,
        headlineY: 134,
        headlineMaxH: 50,
        photoCenterX: w / 2,
        photoCenterY: 256,
        photoWidth: 152,
        photoHeight: 152,
        recipientX: 22,
        recipientY: 340,
        recipientW: w - 44,
        wishX: 22,
        wishY: 382,
        wishWidth: w - 44,
        wishMaxH: 74,
        metaY: 460,
        wishersY: 480,
        wishersHeight: 104,
        showWishers: true,
        isCollage: false,
        isArch: false,
        isPoster: true,
        isHierarchy: false,
        footerH,
        footerY,
        isCompactSquare: false
      };
    }
    return {
      width: w,
      height: h,
      padX: 16,
      topLeadersY: 10,
      topLeadersH: 68,
      showTopLeaders: true,
      badgeY: 82,
      headlineX: 18,
      headlineW: w - 36,
      headlineY: 102,
      headlineMaxH: 34,
      photoCenterX: 88,
      photoCenterY: ratio === '4:5' ? 216 : 186,
      photoWidth: 108,
      photoHeight: 112,
      recipientX: 156,
      recipientY: ratio === '4:5' ? 148 : 136,
      recipientW: 186,
      wishX: 156,
      wishY: ratio === '4:5' ? 188 : 174,
      wishWidth: 186,
      wishMaxH: ratio === '4:5' ? 92 : 68,
      metaY: ratio === '4:5' ? 290 : 244,
      wishersY: ratio === '4:5' ? 314 : 250,
      wishersHeight: ratio === '4:5' ? 88 : 68,
      showWishers: true,
      isCollage: false,
      isArch: false,
      isPoster: true,
      isHierarchy: false,
      footerH,
      footerY,
      isCompactSquare: true
    };
  }

  // 3. WISHERS STRIP / ROYAL ARCH
  if (showWishers) {
    if (ratio === '9:16') {
      return {
        width: w,
        height: h,
        padX: 22,
        topLeadersY: 0,
        topLeadersH: 0,
        showTopLeaders: false,
        badgeY: 24,
        headlineX: 22,
        headlineW: w - 44,
        headlineY: 50,
        headlineMaxH: 60,
        photoCenterX: w / 2,
        photoCenterY: 204,
        photoWidth: isArch ? 158 : 164,
        photoHeight: isArch ? 168 : 164,
        recipientX: 24,
        recipientY: 300,
        recipientW: w - 48,
        wishX: 24,
        wishY: 342,
        wishWidth: w - 48,
        wishMaxH: 88,
        metaY: 436,
        wishersY: 464,
        wishersHeight: 116,
        showWishers: true,
        isCollage: false,
        isArch,
        isPoster: false,
        isHierarchy: false,
        footerH,
        footerY,
        isCompactSquare: false
      };
    }
    if (ratio === '4:5') {
      return {
        width: w,
        height: h,
        padX: 18,
        topLeadersY: 0,
        topLeadersH: 0,
        showTopLeaders: false,
        badgeY: 14,
        headlineX: 18,
        headlineW: w - 36,
        headlineY: 38,
        headlineMaxH: 46,
        photoCenterX: 94,
        photoCenterY: 164,
        photoWidth: 122,
        photoHeight: 132,
        recipientX: 168,
        recipientY: 94,
        recipientW: 174,
        wishX: 168,
        wishY: 134,
        wishWidth: 174,
        wishMaxH: 98,
        metaY: 240,
        wishersY: 272,
        wishersHeight: 130,
        showWishers: true,
        isCollage: false,
        isArch,
        isPoster: false,
        isHierarchy: false,
        footerH,
        footerY,
        isCompactSquare: true
      };
    }
    return {
      width: w,
      height: h,
      padX: 16,
      topLeadersY: 0,
      topLeadersH: 0,
      showTopLeaders: false,
      badgeY: 12,
      headlineX: 16,
      headlineW: w - 32,
      headlineY: 36,
      headlineMaxH: 38,
      photoCenterX: 84,
      photoCenterY: 144,
      photoWidth: 108,
      photoHeight: 112,
      recipientX: 152,
      recipientY: 82,
      recipientW: 192,
      wishX: 152,
      wishY: 120,
      wishWidth: 192,
      wishMaxH: 82,
      metaY: 206,
      wishersY: 228,
      wishersHeight: 88,
      showWishers: true,
      isCollage: false,
      isArch,
      isPoster: false,
      isHierarchy: false,
      footerH,
      footerY,
      isCompactSquare: true
    };
  }

  // 4. SPLIT EDITORIAL
  if (layoutId === 'split-editorial') {
    if (ratio === '9:16') {
      return {
        width: w,
        height: h,
        padX: 20,
        topLeadersY: 0,
        topLeadersH: 0,
        showTopLeaders: false,
        badgeY: 28,
        headlineX: 20,
        headlineW: w - 40,
        headlineY: 60,
        headlineMaxH: 68,
        photoCenterX: 98,
        photoCenterY: 276,
        photoWidth: 144,
        photoHeight: 210,
        recipientX: 180,
        recipientY: 162,
        recipientW: 160,
        wishX: 180,
        wishY: 206,
        wishWidth: 160,
        wishMaxH: 200,
        metaY: 448,
        wishersY: 0,
        wishersHeight: 0,
        showWishers: false,
        isCollage: false,
        isArch: false,
        isPoster: false,
        isHierarchy: false,
        footerH,
        footerY,
        isCompactSquare: true
      };
    }
    return {
      width: w,
      height: h,
      padX: 18,
      topLeadersY: 0,
      topLeadersH: 0,
      showTopLeaders: false,
      badgeY: 16,
      headlineX: 18,
      headlineW: w - 36,
      headlineY: 42,
      headlineMaxH: 48,
      photoCenterX: 96,
      photoCenterY: ratio === '4:5' ? 236 : 204,
      photoWidth: 136,
      photoHeight: ratio === '4:5' ? 186 : 150,
      recipientX: 174,
      recipientY: ratio === '4:5' ? 122 : 112,
      recipientW: 166,
      wishX: 174,
      wishY: ratio === '4:5' ? 164 : 154,
      wishWidth: 166,
      wishMaxH: ratio === '4:5' ? 156 : 120,
      metaY: ratio === '4:5' ? 366 : 292,
      wishersY: 0,
      wishersHeight: 0,
      showWishers: false,
      isCollage: false,
      isArch: false,
      isPoster: false,
      isHierarchy: false,
      footerH,
      footerY,
      isCompactSquare: true
    };
  }

  // 5. CLASSIC CENTER
  if (ratio === '9:16') {
    return {
      width: w,
      height: h,
      padX: 24,
      topLeadersY: 0,
      topLeadersH: 0,
      showTopLeaders: false,
      badgeY: 28,
      headlineX: 24,
      headlineW: w - 48,
      headlineY: 62,
      headlineMaxH: 74,
      photoCenterX: w / 2,
      photoCenterY: 262,
      photoWidth: 186,
      photoHeight: 192,
      recipientX: 24,
      recipientY: 374,
      recipientW: w - 48,
      wishX: 28,
      wishY: 418,
      wishWidth: w - 56,
      wishMaxH: 112,
      metaY: 546,
      wishersY: 0,
      wishersHeight: 0,
      showWishers: false,
      isCollage: false,
      isArch: false,
      isPoster: false,
      isHierarchy: false,
      footerH,
      footerY,
      isCompactSquare: false
    };
  }

  if (ratio === '4:5') {
    return {
      width: w,
      height: h,
      padX: 22,
      topLeadersY: 0,
      topLeadersH: 0,
      showTopLeaders: false,
      badgeY: 18,
      headlineX: 22,
      headlineW: w - 44,
      headlineY: 46,
      headlineMaxH: 54,
      photoCenterX: w / 2,
      photoCenterY: 200,
      photoWidth: 144,
      photoHeight: 144,
      recipientX: 22,
      recipientY: 282,
      recipientW: w - 44,
      wishX: 24,
      wishY: 320,
      wishWidth: w - 48,
      wishMaxH: 64,
      metaY: 388,
      wishersY: 0,
      wishersHeight: 0,
      showWishers: false,
      isCollage: false,
      isArch: false,
      isPoster: false,
      isHierarchy: false,
      footerH,
      footerY,
      isCompactSquare: false
    };
  }

  return {
    width: w,
    height: h,
    padX: 20,
    topLeadersY: 0,
    topLeadersH: 0,
    showTopLeaders: false,
    badgeY: 16,
    headlineX: 20,
    headlineW: w - 40,
    headlineY: 42,
    headlineMaxH: 48,
    photoCenterX: 94,
    photoCenterY: 206,
    photoWidth: 132,
    photoHeight: 146,
    recipientX: 172,
    recipientY: 126,
    recipientW: 168,
    wishX: 172,
    wishY: 168,
    wishWidth: 168,
    wishMaxH: 112,
    metaY: 288,
    wishersY: 0,
    wishersHeight: 0,
    showWishers: false,
    isCollage: false,
    isArch: false,
    isPoster: false,
    isHierarchy: false,
    footerH,
    footerY,
    isCompactSquare: true
  };
}

function autoFitFontSize(
  text: string,
  baseSize: number,
  minSize: number,
  maxCharsBeforeShrink: number
): number {
  const len = text.trim().length;
  if (len <= maxCharsBeforeShrink) return baseSize;
  const excess = len - maxCharsBeforeShrink;
  const shrunk = baseSize - Math.floor(excess / 8);
  return Math.max(minSize, shrunk);
}

function getTouchDistance(t1: Touch, t2: Touch): number {
  return Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
}

/**
 * Reusable vector sticker icon renderer for both fixed Event Icons and draggable Stickers.
 */
const StickerVectorArt: React.FC<{
  stickerId: EventStickerId;
  accentPrimary: string;
  accentSecondary: string;
}> = ({ stickerId, accentPrimary, accentSecondary }) => {
  switch (stickerId) {
    case 'cake':
      return (
        <Group>
          <Rect x={-17} y={12} width={34} height={4} cornerRadius={2} fill={accentPrimary} />
          <Rect x={-14} y={2} width={28} height={10} cornerRadius={3} fill={accentSecondary} />
          <Rect x={-10} y={-6} width={20} height={8} cornerRadius={3} fill="#FFF3D6" />
          <Circle x={-5} y={2} radius={2} fill={accentPrimary} />
          <Circle x={0} y={2} radius={2} fill={accentPrimary} />
          <Circle x={5} y={2} radius={2} fill={accentPrimary} />
          <Rect x={-5} y={-13} width={2.5} height={7} fill={accentPrimary} />
          <Rect x={2.5} y={-13} width={2.5} height={7} fill={accentSecondary} />
          <Circle x={-3.8} y={-16} radius={2.4} fill="#FFE066" />
          <Circle x={3.8} y={-16} radius={2.4} fill="#FFE066" />
        </Group>
      );
    case 'balloons':
      return (
        <Group>
          <Line points={[-7, 0, -9, 18]} stroke="#FFFFFF" strokeWidth={1.1} opacity={0.8} />
          <Line points={[7, 2, 8, 19]} stroke="#FFFFFF" strokeWidth={1.1} opacity={0.8} />
          <Ellipse x={-7} y={-7} radiusX={7.5} radiusY={9.5} fill={accentSecondary} />
          <Ellipse x={7} y={-4} radiusX={7} radiusY={9} fill={accentPrimary} />
          <Circle x={-9} y={-10} radius={2} fill="#FFFFFF" opacity={0.55} />
          <Circle x={5} y={-7} radius={1.8} fill="#FFFFFF" opacity={0.55} />
        </Group>
      );
    case 'party-popper':
      return (
        <Group>
          <Line points={[-12, 12, 2, -6, 8, 4]} closed fill={accentPrimary} />
          <Star x={10} y={-12} numPoints={5} innerRadius={2.5} outerRadius={6} fill={accentSecondary} />
          <Circle x={14} y={-3} radius={2.5} fill="#FFE066" />
          <Circle x={2} y={-14} radius={2.2} fill="#06D6A0" />
        </Group>
      );
    case 'crown':
      return (
        <Group>
          <Line
            points={[-14, 8, -14, -6, -6, 1, 0, -10, 6, 1, 14, -6, 14, 8]}
            closed
            fill={accentPrimary}
          />
          <Circle x={-14} y={-8} radius={2.5} fill={accentSecondary} />
          <Circle x={0} y={-12} radius={3} fill="#FFF3D6" />
          <Circle x={14} y={-8} radius={2.5} fill={accentSecondary} />
        </Group>
      );
    case 'kalash':
      return (
        <Group>
          <Ellipse x={0} y={5} radiusX={10.5} radiusY={9} fill={accentPrimary} />
          <Rect x={-6} y={-6} width={12} height={4} cornerRadius={2} fill={accentSecondary} />
          <Line points={[-9, -6, -13, -13, -3, -8]} closed fill="#38B000" />
          <Line points={[9, -6, 13, -13, 3, -8]} closed fill="#38B000" />
          <Circle x={0} y={-10} radius={5} fill="#7F4F24" />
        </Group>
      );
    case 'rings':
      return (
        <Group>
          <Ring x={-5.5} y={0} innerRadius={6.5} outerRadius={9.2} fill={accentPrimary} />
          <Ring x={5.5} y={0} innerRadius={6.5} outerRadius={9.2} fill={accentSecondary} />
          <Star x={0} y={-12} numPoints={4} innerRadius={2} outerRadius={4.5} fill="#FFF8DC" />
        </Group>
      );
    case 'diya':
      return (
        <Group>
          <Circle x={0} y={-6} radius={9} fill="#FF9F1C" opacity={0.3} />
          <Ellipse x={0} y={-6} radiusX={3.4} radiusY={5.8} fill="#FFE066" />
          <Line points={[-12, 1, 12, 1, 7, 10, -7, 10]} closed fill={accentPrimary} />
          <Rect x={-9} y={1} width={18} height={2.5} fill={accentSecondary} />
        </Group>
      );
    case 'garland':
      return (
        <Group>
          <Arc
            innerRadius={11}
            outerRadius={16}
            angle={180}
            rotation={0}
            fill={accentPrimary}
          />
          <Circle x={-12} y={5} radius={3.5} fill={accentSecondary} />
          <Circle x={0} y={14} radius={4} fill="#38B000" />
          <Circle x={12} y={5} radius={3.5} fill={accentSecondary} />
        </Group>
      );
    case 'lotus':
      return (
        <Group>
          <Ellipse x={0} y={0} radiusX={5} radiusY={12} fill={accentSecondary} />
          <Ellipse x={-7} y={2} radiusX={4.5} radiusY={10} rotation={-28} fill={accentPrimary} />
          <Ellipse x={7} y={2} radiusX={4.5} radiusY={10} rotation={28} fill={accentPrimary} />
          <Rect x={-10} y={9} width={20} height={3} cornerRadius={1.5} fill="#38B000" />
        </Group>
      );
    case 'ribbon-badge':
    default:
      return (
        <Group>
          <Line points={[-6, 4, -9, 17, -2, 13]} closed fill={accentSecondary} />
          <Line points={[6, 4, 9, 17, 2, 13]} closed fill={accentSecondary} />
          <Star x={0} y={-2} numPoints={8} innerRadius={7} outerRadius={11} fill={accentPrimary} />
          <Circle x={0} y={-2} radius={5} fill="#FFF3D6" />
        </Group>
      );
  }
};

/**
 * Rich Event Celebration Icons rendered on both sides of the headline.
 */
const EventCelebrationIcons: React.FC<{
  occasion: OccasionCategory;
  motif: MotifStyle;
  leftX: number;
  rightX: number;
  iconY: number;
  accentPrimary: string;
  accentSecondary: string;
  scale?: number;
}> = ({
  occasion,
  motif,
  leftX,
  rightX,
  iconY,
  accentPrimary,
  accentSecondary,
  scale = 1
}) => {
  const leftId: EventStickerId =
    occasion === 'BIRTHDAY'
      ? 'cake'
      : occasion === 'WEDDING'
        ? 'kalash'
        : occasion === 'ANNIVERSARY'
          ? 'rings'
          : occasion === 'MILESTONE'
            ? 'lotus'
            : 'diya';

  const rightId: EventStickerId =
    occasion === 'BIRTHDAY'
      ? 'balloons'
      : occasion === 'WEDDING'
        ? 'rings'
        : occasion === 'ANNIVERSARY'
          ? 'garland'
          : occasion === 'MILESTONE'
            ? 'ribbon-badge'
            : motif === 'saffron-flex'
              ? 'lotus'
              : 'diya';

  return (
    <Group listening={false}>
      <Group x={leftX} y={iconY} scaleX={scale} scaleY={scale}>
        <StickerVectorArt
          stickerId={leftId}
          accentPrimary={accentPrimary}
          accentSecondary={accentSecondary}
        />
      </Group>
      <Group x={rightX} y={iconY} scaleX={scale} scaleY={scale}>
        <StickerVectorArt
          stickerId={rightId}
          accentPrimary={accentPrimary}
          accentSecondary={accentSecondary}
        />
      </Group>
    </Group>
  );
};

const BgPatternLayer: React.FC<{
  pattern: BgPatternStyle;
  width: number;
  height: number;
  centerX: number;
  centerY: number;
  accentPrimary: string;
  accentSecondary: string;
}> = ({ pattern, width, height, centerX, centerY, accentPrimary, accentSecondary }) => {
  if (pattern === 'none') return null;

  if (pattern === 'sunburst') {
    return (
      <Group x={centerX} y={centerY} opacity={0.11} listening={false}>
        {Array.from({ length: 12 }).map((_, i) => (
          <Wedge
            key={i}
            radius={Math.max(width, height)}
            angle={14}
            rotation={i * 30}
            fill={i % 2 === 0 ? accentPrimary : accentSecondary}
          />
        ))}
      </Group>
    );
  }

  if (pattern === 'mandala') {
    return (
      <Group x={centerX} y={centerY} opacity={0.14} listening={false}>
        <Ring innerRadius={58} outerRadius={61} fill={accentPrimary} />
        <Ring innerRadius={90} outerRadius={92} fill={accentSecondary} />
        <Ring innerRadius={122} outerRadius={125} fill={accentPrimary} />
        <Ring innerRadius={156} outerRadius={158} fill={accentSecondary} />
      </Group>
    );
  }

  if (pattern === 'confetti') {
    return (
      <Group opacity={0.35} listening={false}>
        {[
          [40, 90, 4],
          [width - 42, 110, 5],
          [60, height * 0.45, 3.5],
          [width - 54, height * 0.52, 4.5],
          [48, height - 120, 4],
          [width - 46, height - 110, 5],
          [width * 0.3, 140, 3],
          [width * 0.72, 160, 3.5]
        ].map(([x, y, r], i) => (
          <Star
            key={i}
            x={x}
            y={y}
            numPoints={4}
            innerRadius={r * 0.4}
            outerRadius={r}
            fill={i % 2 === 0 ? accentPrimary : accentSecondary}
          />
        ))}
      </Group>
    );
  }

  // Diagonal silk stripes
  return (
    <Group opacity={0.07} listening={false}>
      {Array.from({ length: 12 }).map((_, i) => {
        const offset = i * 48 - 120;
        return (
          <Line
            key={i}
            points={[offset, 0, offset + height * 0.5, height]}
            stroke={accentPrimary}
            strokeWidth={10}
          />
        );
      })}
    </Group>
  );
};

const CulturalMotifLayer: React.FC<{
  motif: MotifStyle;
  width: number;
  height: number;
  accentPrimary: string;
  accentSecondary: string;
  frameStroke: string;
}> = ({ motif, width, height, accentPrimary, accentSecondary, frameStroke }) => {
  const innerMargin = 8;

  return (
    <Group listening={false}>
      <Rect
        x={innerMargin}
        y={innerMargin}
        width={width - innerMargin * 2}
        height={height - innerMargin * 2}
        stroke={frameStroke}
        strokeWidth={1.5}
        opacity={0.5}
        cornerRadius={12}
      />
      <Rect
        x={innerMargin + 4}
        y={innerMargin + 4}
        width={width - (innerMargin + 4) * 2}
        height={height - (innerMargin + 4) * 2}
        stroke={accentSecondary}
        strokeWidth={0.75}
        dash={[6, 4]}
        opacity={0.4}
        cornerRadius={9}
      />

      {motif === 'saffron-flex' && (
        <Group opacity={0.22}>
          <Line
            points={[0, 0, width * 0.42, 0, 0, height * 0.12]}
            closed
            fill={accentPrimary}
          />
          <Line
            points={[width, 0, width * 0.58, 0, width, height * 0.12]}
            closed
            fill={accentSecondary}
          />
        </Group>
      )}

      {(motif === 'marigold-toran' || motif === 'haldi-floral' || motif === 'ribbon-celebration') && (
        <Group opacity={0.78}>
          {Array.from({ length: 9 }).map((_, idx) => {
            const x = 32 + idx * ((width - 64) / 8);
            const y = 12 + (idx % 2 === 0 ? 0 : 3.5);
            return (
              <Group key={idx} x={x} y={y}>
                <Circle
                  radius={idx % 2 === 0 ? 5 : 3.8}
                  fill={idx % 2 === 0 ? accentPrimary : accentSecondary}
                />
                <Circle radius={1.6} fill="#FFF7D6" />
              </Group>
            );
          })}
        </Group>
      )}

      {motif === 'mehendi-paisley' && (
        <Group opacity={0.3}>
          {[28, width - 28].map((x, i) => (
            <Group key={i} x={x} y={34}>
              <Arc
                innerRadius={8}
                outerRadius={12}
                angle={220}
                rotation={i === 0 ? 20 : 140}
                fill={accentPrimary}
              />
              <Circle radius={3.5} fill={accentSecondary} />
            </Group>
          ))}
        </Group>
      )}

      {motif === 'serene-jasmine' && (
        <Group opacity={0.45}>
          <Line
            points={[width * 0.25, 20, width * 0.75, 20]}
            stroke={accentPrimary}
            strokeWidth={1.4}
          />
          <Circle x={width * 0.5} y={20} radius={3.5} fill={accentPrimary} />
        </Group>
      )}
    </Group>
  );
};

interface PersonAvatarNodeProps {
  person: WisherPhotoSlot;
  x: number;
  y: number;
  size: number;
  isSquareCard: boolean;
  showRole: boolean;
  strokeColor: string;
  labelBg: string;
  labelColor: string;
  roleColor: string;
  bodyFont: string;
  onTap?: (id: string) => void;
}

const PersonAvatarNode: React.FC<PersonAvatarNodeProps> = ({
  person,
  x,
  y,
  size,
  isSquareCard,
  showRole,
  strokeColor,
  labelBg,
  labelColor,
  roleColor,
  bodyFont,
  onTap
}) => {
  const [img, setImg] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    if (!person.photoUrl) {
      setImg(null);
      return;
    }
    loadHtmlImage(person.photoUrl)
      .then((loaded) => {
        if (!cancelled) setImg(loaded);
      })
      .catch(() => {
        if (!cancelled) setImg(null);
      });
    return () => {
      cancelled = true;
    };
  }, [person.photoUrl]);

  const radius = size / 2;
  const drawDims = useMemo(() => {
    if (!img) return { w: size, h: size, ox: 0, oy: 0 };
    const coverScale = Math.max(size / img.width, size / img.height);
    const w = img.width * coverScale;
    const h = img.height * coverScale;
    return { w, h, ox: (size - w) / 2, oy: (size - h) / 2 };
  }, [img, size]);

  return (
    <Group x={x} y={y} onClick={() => onTap?.(person.id)} onTap={() => onTap?.(person.id)}>
      <Group
        clipFunc={(ctx) => {
          if (isSquareCard) {
            ctx.beginPath();
            ctx.roundRect(0, 0, size, size, 9);
          } else {
            ctx.arc(radius, radius, radius, 0, Math.PI * 2, false);
          }
        }}
      >
        <Rect width={size} height={size} fill="rgba(255,255,255,0.12)" />
        {img ? (
          <KonvaImage
            image={img}
            x={drawDims.ox}
            y={drawDims.oy}
            width={drawDims.w}
            height={drawDims.h}
          />
        ) : (
          <Text
            text="+"
            width={size}
            height={size}
            align="center"
            verticalAlign="middle"
            fontSize={Math.max(14, size * 0.36)}
            fontStyle="bold"
            fill={strokeColor}
          />
        )}
      </Group>

      {isSquareCard ? (
        <Rect
          width={size}
          height={size}
          cornerRadius={9}
          stroke={strokeColor}
          strokeWidth={1.6}
          listening={false}
        />
      ) : (
        <Circle
          x={radius}
          y={radius}
          radius={radius}
          stroke={strokeColor}
          strokeWidth={1.6}
          listening={false}
        />
      )}

      <Group x={-6} y={size + 3}>
        <Rect
          width={size + 12}
          height={13}
          cornerRadius={6}
          fill={labelBg}
          opacity={0.94}
        />
        <Text
          text={person.name}
          width={size + 12}
          height={13}
          align="center"
          verticalAlign="middle"
          fontFamily={bodyFont}
          fontSize={size <= 32 ? 7.2 : 8}
          fontStyle="bold"
          fill={labelColor}
          ellipsis
          wrap="none"
        />
      </Group>

      {showRole && person.role && person.role.trim().length > 0 && (
        <Text
          text={person.role}
          x={-8}
          y={size + 17}
          width={size + 16}
          align="center"
          fontFamily={bodyFont}
          fontSize={7.2}
          fill={roleColor}
          ellipsis
          wrap="none"
        />
      )}
    </Group>
  );
};

export const BannerCanvasEditor = forwardRef<BannerCanvasEditorHandle, BannerCanvasEditorProps>(
  (
    {
      template,
      state,
      selectedStickerId,
      onSelectSticker,
      onTapPhotoSlot,
      onTapTopLeaderSlot,
      onTapWisherSlot,
      onStickerMove,
      onStickerScaleChange
    },
    ref
  ) => {
    const stageRef = useRef<Konva.Stage | null>(null);
    const photoNodeRef = useRef<Konva.Image | null>(null);
    const transformerRef = useRef<Konva.Transformer | null>(null);
    const stickerRefs = useRef<Record<string, Konva.Group | null>>({});
    const stickerTransformerRef = useRef<Konva.Transformer | null>(null);

    const [fontsReady, setFontsReady] = useState(false);
    const [loadedPhoto, setLoadedPhoto] = useState<HTMLImageElement | null>(null);
    const [photoSelected, setPhotoSelected] = useState(false);
    const [displayScale, setDisplayScale] = useState(1);

    const containerRef = useRef<HTMLDivElement | null>(null);
    const lastPinchDistRef = useRef<number | null>(null);

    const layout = useMemo(
      () => computeLayout(state.aspectRatio, state.layoutId),
      [state.aspectRatio, state.layoutId]
    );
    const ratioSpec = ASPECT_RATIOS[state.aspectRatio];
    const langMeta = getBannerLanguageMeta(state.language);

    const rawHeadlineFont = template.headlineFontByLang[state.language];
    const rawBodyFont = template.bodyFontByLang[state.language];
    const headlineFont = rawHeadlineFont
      ? `"${rawHeadlineFont}", ${langMeta.headlineFont}`
      : langMeta.headlineFont;
    const bodyFont = rawBodyFont
      ? `"${rawBodyFont}", ${langMeta.fontFamily}`
      : langMeta.fontFamily;
    const palette = state.customPalette ?? template.palette;

    const activePhotoUrl = useMemo(() => {
      if (state.cutoutMode === 'feathered') {
        return state.photoFeatheredUrl || state.photoCutoutUrl || state.photoOriginalUrl;
      }
      if (state.cutoutMode === 'ai-cutout') {
        return state.photoCutoutUrl || state.photoOriginalUrl;
      }
      return state.photoOriginalUrl;
    }, [
      state.cutoutMode,
      state.photoOriginalUrl,
      state.photoCutoutUrl,
      state.photoFeatheredUrl
    ]);

    useEffect(() => {
      let cancelled = false;
      setFontsReady(false);

      const waitForFonts = async () => {
        try {
          if (typeof document !== 'undefined' && 'fonts' in document) {
            await Promise.allSettled([
              document.fonts.load(`700 28px ${headlineFont}`),
              document.fonts.load(`500 16px ${bodyFont}`),
              document.fonts.ready
            ]);
          }
        } catch {
          // Proceed offline
        } finally {
          if (!cancelled) setFontsReady(true);
        }
      };

      void waitForFonts();
      return () => {
        cancelled = true;
      };
    }, [headlineFont, bodyFont, state.language]);

    useEffect(() => {
      let cancelled = false;
      if (!activePhotoUrl) {
        setLoadedPhoto(null);
        return;
      }
      loadHtmlImage(activePhotoUrl)
        .then((img) => {
          if (!cancelled) setLoadedPhoto(img);
        })
        .catch(() => {
          if (!cancelled) setLoadedPhoto(null);
        });
      return () => {
        cancelled = true;
      };
    }, [activePhotoUrl]);

    useEffect(() => {
      if (photoSelected && photoNodeRef.current && transformerRef.current) {
        transformerRef.current.nodes([photoNodeRef.current]);
        transformerRef.current.getLayer()?.batchDraw();
      } else if (transformerRef.current) {
        transformerRef.current.nodes([]);
        transformerRef.current.getLayer()?.batchDraw();
      }
    }, [photoSelected, loadedPhoto, state.aspectRatio, state.layoutId]);

    useEffect(() => {
      if (!stickerTransformerRef.current) return;
      const targetNode = selectedStickerId ? stickerRefs.current[selectedStickerId] : null;
      if (targetNode) {
        stickerTransformerRef.current.nodes([targetNode]);
      } else {
        stickerTransformerRef.current.nodes([]);
      }
      stickerTransformerRef.current.getLayer()?.batchDraw();
    }, [selectedStickerId, state.stickers]);

    useEffect(() => {
      if (!photoNodeRef.current || !loadedPhoto) return;
      const fitScale = Math.min(
        layout.photoWidth / loadedPhoto.width,
        layout.photoHeight / loadedPhoto.height
      );
      const renderedW = loadedPhoto.width * fitScale;
      const renderedH = loadedPhoto.height * fitScale;

      photoNodeRef.current.position({
        x: layout.photoCenterX - renderedW / 2,
        y: layout.photoCenterY - renderedH / 2
      });
      photoNodeRef.current.scale({
        x: state.photoZoomMultiplier,
        y: state.photoZoomMultiplier
      });
      photoNodeRef.current.rotation(0);
    }, [
      loadedPhoto,
      layout.photoCenterX,
      layout.photoCenterY,
      layout.photoWidth,
      layout.photoHeight,
      state.photoZoomMultiplier
    ]);

    useEffect(() => {
      const updateScale = () => {
        if (!containerRef.current) return;
        const availW = Math.max(240, containerRef.current.clientWidth - 16);
        const availH = Math.max(260, window.innerHeight * 0.5);
        const scale = Math.min(availW / layout.width, availH / layout.height, 1.12);
        setDisplayScale(scale);
      };
      updateScale();
      window.addEventListener('resize', updateScale);
      return () => window.removeEventListener('resize', updateScale);
    }, [layout.width, layout.height]);

    useImperativeHandle(ref, () => ({
      exportHighResPng: async () => {
        if (!stageRef.current) {
          throw new Error('Banner canvas is not ready yet.');
        }

        const wasPhotoSelected = photoSelected;
        const prevStickerId = selectedStickerId ?? null;
        if (wasPhotoSelected || prevStickerId) {
          if (wasPhotoSelected) setPhotoSelected(false);
          if (prevStickerId) onSelectSticker?.(null);
          await new Promise((r) => requestAnimationFrame(() => r(undefined)));
        }

        const dataUrl = stageRef.current.toDataURL({
          pixelRatio: ratioSpec.pixelRatio,
          mimeType: 'image/png',
          quality: 1
        });

        if (wasPhotoSelected) setPhotoSelected(true);
        if (prevStickerId) onSelectSticker?.(prevStickerId);
        return dataUrl;
      }
    }));

    const headlineFontSize = Math.max(
      13,
      autoFitFontSize(
        state.headline,
        layout.isHierarchy ? (layout.isCompactSquare ? 16 : 21) : layout.isCompactSquare ? 19 : 24,
        13,
        18
      ) + state.fontScaleOffset
    );
    const recipientFontSize = autoFitFontSize(
      state.recipientName,
      layout.isCompactSquare ? 13 : 16,
      10.5,
      20
    );
    const wishFontSize = Math.max(
      9,
      autoFitFontSize(
        state.wishText,
        layout.isCompactSquare ? 10.5 : 12.5,
        9,
        90
      ) + Math.round(state.fontScaleOffset * 0.5)
    );

    const photoDrawDims = useMemo(() => {
      if (!loadedPhoto) return { w: layout.photoWidth, h: layout.photoHeight };
      const scale = Math.min(
        layout.photoWidth / loadedPhoto.width,
        layout.photoHeight / loadedPhoto.height
      );
      return {
        w: loadedPhoto.width * scale,
        h: loadedPhoto.height * scale
      };
    }, [loadedPhoto, layout.photoWidth, layout.photoHeight]);

    const handleTouchMove = (e: Konva.KonvaEventObject<TouchEvent>) => {
      const touches = e.evt.touches;
      if (touches.length !== 2 || !photoNodeRef.current) {
        lastPinchDistRef.current = null;
        return;
      }
      e.evt.preventDefault();
      const dist = getTouchDistance(touches[0], touches[1]);
      if (lastPinchDistRef.current !== null && lastPinchDistRef.current > 0) {
        const ratio = dist / lastPinchDistRef.current;
        const node = photoNodeRef.current;
        const nextScale = Math.max(0.45, Math.min(3.0, node.scaleX() * ratio));
        node.scale({ x: nextScale, y: nextScale });
        node.getLayer()?.batchDraw();
      }
      lastPinchDistRef.current = dist;
    };

    const handleTouchEnd = () => {
      lastPinchDistRef.current = null;
    };

    const isCutoutMode = state.cutoutMode === 'ai-cutout' || state.cutoutMode === 'feathered';

    const visibleTopLeaders = state.topLeaders.slice(0, 5);
    const topCount = Math.max(1, visibleTopLeaders.length);
    const topLeaderSize =
      state.aspectRatio === '9:16'
        ? topCount >= 5
          ? 40
          : 44
        : state.aspectRatio === '4:5'
          ? 34
          : 30;
    const stripRowWidth = layout.width - 32;
    const topLeaderGap =
      topCount > 1
        ? (stripRowWidth - topCount * topLeaderSize) / (topCount + 1)
        : (stripRowWidth - topLeaderSize) / 2;

    const visibleWishers = state.wishers.slice(0, 5);
    const wisherCount = Math.max(1, visibleWishers.length);
    const wisherSize = useMemo(() => {
      if (!layout.showWishers) return 44;
      if (layout.isCollage && state.aspectRatio === '9:16') return wisherCount >= 4 ? 54 : 62;
      if (state.aspectRatio === '9:16') return wisherCount >= 5 ? 42 : 48;
      if (state.aspectRatio === '4:5') return wisherCount >= 5 ? 36 : 40;
      return wisherCount >= 5 ? 30 : 34;
    }, [layout.showWishers, layout.isCollage, state.aspectRatio, wisherCount]);

    const wisherGap =
      wisherCount > 1
        ? (stripRowWidth - wisherCount * wisherSize) / (wisherCount + 1)
        : (stripRowWidth - wisherSize) / 2;

    const recipientBoxH = state.recipientRole.trim().length > 0 ? 36 : 26;
    const effectiveShape = state.heroFrameShape;

    return (
      <div
        ref={containerRef}
        className="canvas-stage-wrapper"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%'
        }}
      >
        {!fontsReady ? (
          <div
            style={{
              width: layout.width * displayScale,
              height: layout.height * displayScale,
              borderRadius: 16,
              background: `linear-gradient(160deg, ${palette.bgGradientStart}, ${palette.bgGradientEnd})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: palette.headlineColor,
              fontSize: 14,
              fontWeight: 600
            }}
          >
            Loading regional calligraphy fonts...
          </div>
        ) : (
          <div
            style={{
              width: Math.round(layout.width * displayScale),
              height: Math.round(layout.height * displayScale),
              borderRadius: 14,
              overflow: 'hidden',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.35)'
            }}
          >
            <div
              style={{
                width: layout.width,
                height: layout.height,
                transform: `scale(${displayScale})`,
                transformOrigin: 'top left'
              }}
            >
              <Stage
                ref={stageRef}
                width={layout.width}
                height={layout.height}
                onMouseDown={(e) => {
                  if (e.target === e.target.getStage()) {
                    setPhotoSelected(false);
                    onSelectSticker?.(null);
                  }
                }}
                onTouchStart={(e) => {
                  if (e.target === e.target.getStage()) {
                    setPhotoSelected(false);
                    onSelectSticker?.(null);
                  }
                }}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                <Layer>
                  {/* 1. Background Gradient */}
                  <Rect
                    x={0}
                    y={0}
                    width={layout.width}
                    height={layout.height}
                    fillLinearGradientStartPoint={{ x: 0, y: 0 }}
                    fillLinearGradientEndPoint={{ x: layout.width, y: layout.height }}
                    fillLinearGradientColorStops={[
                      0,
                      palette.bgGradientStart,
                      0.52,
                      palette.bgGradientMid,
                      1,
                      palette.bgGradientEnd
                    ]}
                    listening={false}
                  />

                  {/* 2. Background Pattern Overlay (Sunburst / Mandala / Confetti / Stripes) */}
                  <BgPatternLayer
                    pattern={state.bgPattern}
                    width={layout.width}
                    height={layout.height}
                    centerX={layout.photoCenterX}
                    centerY={layout.photoCenterY}
                    accentPrimary={palette.accentPrimary}
                    accentSecondary={palette.accentSecondary}
                  />

                  {/* Radial Glow behind Hero Photo */}
                  <Circle
                    x={layout.photoCenterX}
                    y={layout.photoCenterY}
                    radius={layout.photoWidth * 0.72}
                    fillRadialGradientStartPoint={{ x: 0, y: 0 }}
                    fillRadialGradientEndPoint={{ x: 0, y: 0 }}
                    fillRadialGradientStartRadius={0}
                    fillRadialGradientEndRadius={layout.photoWidth * 0.72}
                    fillRadialGradientColorStops={[
                      0,
                      `${palette.accentPrimary}55`,
                      0.65,
                      `${palette.accentSecondary}22`,
                      1,
                      'rgba(0,0,0,0)'
                    ]}
                    listening={false}
                  />

                  {/* 3. Cultural Motif Border */}
                  <CulturalMotifLayer
                    motif={template.motif}
                    width={layout.width}
                    height={layout.height}
                    accentPrimary={palette.accentPrimary}
                    accentSecondary={palette.accentSecondary}
                    frameStroke={palette.frameStrokeColor}
                  />

                  {/* 4. TOP SUPERIOR LEADERS STRIP (BEFORE YOU) */}
                  {layout.showTopLeaders && visibleTopLeaders.length > 0 && (
                    <Group x={16} y={layout.topLeadersY}>
                      <Rect
                        width={stripRowWidth}
                        height={layout.topLeadersH - 2}
                        cornerRadius={10}
                        fill="rgba(0, 0, 0, 0.28)"
                        stroke={`${palette.accentPrimary}66`}
                        strokeWidth={1}
                      />
                      <Text
                        text={state.topLeadersHeading || 'Senior Leaders'}
                        width={stripRowWidth}
                        y={3}
                        align="center"
                        fontFamily={bodyFont}
                        fontSize={8.5}
                        fontStyle="bold"
                        fill={palette.accentPrimary}
                      />
                      {visibleTopLeaders.map((leader, idx) => {
                        const lx = topLeaderGap + idx * (topLeaderSize + topLeaderGap);
                        const ly = state.aspectRatio === '9:16' ? 16 : 13;
                        return (
                          <PersonAvatarNode
                            key={leader.id}
                            person={leader}
                            x={lx}
                            y={ly}
                            size={topLeaderSize}
                            isSquareCard={false}
                            showRole={state.aspectRatio !== '1:1'}
                            strokeColor={palette.frameStrokeColor}
                            labelBg={palette.badgeBgColor}
                            labelColor={palette.badgeTextColor}
                            roleColor={palette.bodyTextColor}
                            bodyFont={bodyFont}
                            onTap={onTapTopLeaderSlot}
                          />
                        );
                      })}
                    </Group>
                  )}

                  {/* 5. Sub-Occasion Badge */}
                  <Group x={layout.width / 2 - 92} y={layout.badgeY} listening={false}>
                    <Rect
                      width={184}
                      height={19}
                      cornerRadius={9.5}
                      fill={palette.badgeBgColor}
                      shadowColor="#000000"
                      shadowBlur={5}
                      shadowOpacity={0.22}
                    />
                    <Text
                      text={state.subHeadline || template.subOccasion}
                      width={184}
                      height={19}
                      align="center"
                      verticalAlign="middle"
                      fontFamily={bodyFont}
                      fontSize={9.5}
                      fontStyle="bold"
                      fill={palette.badgeTextColor}
                    />
                  </Group>

                  {/* 6. Event Celebration Icons */}
                  {state.showCelebrationIcons && (
                    <EventCelebrationIcons
                      occasion={template.occasion}
                      motif={template.motif}
                      leftX={34}
                      rightX={layout.width - 34}
                      iconY={layout.headlineY + layout.headlineMaxH * 0.45}
                      accentPrimary={palette.accentPrimary}
                      accentSecondary={palette.accentSecondary}
                      scale={layout.isCompactSquare ? 0.78 : 0.95}
                    />
                  )}

                  {/* 7. Headline */}
                  <Text
                    draggable
                    x={layout.headlineX + 28}
                    y={layout.headlineY}
                    width={layout.headlineW - 56}
                    height={layout.headlineMaxH}
                    text={state.headline}
                    align="center"
                    verticalAlign="middle"
                    fontFamily={headlineFont}
                    fontSize={headlineFontSize}
                    fontStyle="bold"
                    lineHeight={1.1}
                    fill={palette.headlineColor}
                    shadowColor="#000000"
                    shadowBlur={6}
                    shadowOpacity={0.32}
                    shadowOffsetY={1.5}
                  />

                  {/* 8. Royal Arch Halo */}
                  {(layout.isArch || effectiveShape === 'arch') && (
                    <Group
                      x={layout.photoCenterX - layout.photoWidth / 2 - 7}
                      y={layout.photoCenterY - layout.photoHeight / 2 - 8}
                      listening={false}
                    >
                      <Rect
                        width={layout.photoWidth + 14}
                        height={layout.photoHeight + 14}
                        cornerRadius={[
                          (layout.photoWidth + 14) / 2,
                          (layout.photoWidth + 14) / 2,
                          14,
                          14
                        ]}
                        stroke={palette.accentPrimary}
                        strokeWidth={2}
                        fill={`${palette.accentPrimary}14`}
                      />
                    </Group>
                  )}

                  {/* 9. Hero Photo Slot (You / Honoree) */}
                  {loadedPhoto ? (
                    <Group>
                      {(!isCutoutMode || effectiveShape === 'circle') && (
                        <Ring
                          x={layout.photoCenterX}
                          y={layout.photoCenterY}
                          innerRadius={Math.min(layout.photoWidth, layout.photoHeight) * 0.48}
                          outerRadius={Math.min(layout.photoWidth, layout.photoHeight) * 0.51}
                          fill={palette.frameStrokeColor}
                          opacity={isCutoutMode ? 0.45 : 0.9}
                          listening={false}
                        />
                      )}

                      <Group
                        clipFunc={
                          !isCutoutMode && effectiveShape === 'circle'
                            ? (ctx) => {
                                const r = Math.min(layout.photoWidth, layout.photoHeight) * 0.48;
                                ctx.arc(
                                  layout.photoCenterX,
                                  layout.photoCenterY,
                                  r,
                                  0,
                                  Math.PI * 2,
                                  false
                                );
                              }
                            : !isCutoutMode && effectiveShape === 'rounded'
                              ? (ctx) => {
                                  const x = layout.photoCenterX - layout.photoWidth / 2;
                                  const y = layout.photoCenterY - layout.photoHeight / 2;
                                  ctx.beginPath();
                                  ctx.roundRect(x, y, layout.photoWidth, layout.photoHeight, 14);
                                }
                              : !isCutoutMode && effectiveShape === 'arch'
                                ? (ctx) => {
                                    const x = layout.photoCenterX - layout.photoWidth / 2;
                                    const y = layout.photoCenterY - layout.photoHeight / 2;
                                    const r = layout.photoWidth / 2;
                                    ctx.beginPath();
                                    ctx.roundRect(
                                      x,
                                      y,
                                      layout.photoWidth,
                                      layout.photoHeight,
                                      [r, r, 10, 10]
                                    );
                                  }
                                : undefined
                        }
                      >
                        <KonvaImage
                          ref={photoNodeRef}
                          image={loadedPhoto}
                          x={layout.photoCenterX - photoDrawDims.w / 2}
                          y={layout.photoCenterY - photoDrawDims.h / 2}
                          width={photoDrawDims.w}
                          height={photoDrawDims.h}
                          draggable
                          onClick={() => setPhotoSelected(true)}
                          onTap={() => setPhotoSelected(true)}
                          shadowColor="#000000"
                          shadowBlur={isCutoutMode ? 14 : 6}
                          shadowOpacity={isCutoutMode ? 0.4 : 0.22}
                        />
                      </Group>

                      <Transformer
                        ref={transformerRef}
                        rotateEnabled
                        enabledAnchors={[
                          'top-left',
                          'top-right',
                          'bottom-left',
                          'bottom-right'
                        ]}
                        borderStroke={palette.accentPrimary}
                        anchorStroke={palette.accentPrimary}
                        anchorFill="#FFFFFF"
                        anchorSize={9}
                      />
                    </Group>
                  ) : (
                    <Group
                      x={layout.photoCenterX - layout.photoWidth / 2}
                      y={layout.photoCenterY - layout.photoHeight / 2}
                      onClick={onTapPhotoSlot}
                      onTap={onTapPhotoSlot}
                    >
                      <Rect
                        width={layout.photoWidth}
                        height={layout.photoHeight}
                        cornerRadius={
                          effectiveShape === 'circle' ? layout.photoWidth / 2 : 16
                        }
                        fill={`${palette.accentPrimary}18`}
                        stroke={palette.frameStrokeColor}
                        strokeWidth={1.6}
                        dash={[6, 4]}
                      />
                      <Text
                        text={
                          layout.isHierarchy
                            ? '+\nYour Photo\n(Main Member)'
                            : '+\nMain Photo\n(AI Cutout Ready)'
                        }
                        width={layout.photoWidth}
                        height={layout.photoHeight}
                        align="center"
                        verticalAlign="middle"
                        fontSize={10.5}
                        fontStyle="bold"
                        lineHeight={1.35}
                        fill={palette.headlineColor}
                      />
                    </Group>
                  )}

                  {/* 10. Honoree / Member Name & Designation Ribbon */}
                  <Group draggable x={layout.recipientX} y={layout.recipientY}>
                    <Rect
                      width={layout.recipientW}
                      height={recipientBoxH}
                      cornerRadius={8}
                      fill={`${palette.accentPrimary}28`}
                      stroke={palette.accentPrimary}
                      strokeWidth={1}
                    />
                    <Text
                      text={state.recipientName}
                      width={layout.recipientW - 8}
                      x={4}
                      y={state.recipientRole.trim().length > 0 ? 3 : 0}
                      height={state.recipientRole.trim().length > 0 ? 18 : recipientBoxH}
                      align="center"
                      verticalAlign="middle"
                      fontFamily={bodyFont}
                      fontSize={recipientFontSize}
                      fontStyle="bold"
                      fill={palette.headlineColor}
                      ellipsis
                      wrap="none"
                    />
                    {state.recipientRole.trim().length > 0 && (
                      <Text
                        text={state.recipientRole}
                        width={layout.recipientW - 8}
                        x={4}
                        y={20}
                        height={14}
                        align="center"
                        verticalAlign="middle"
                        fontFamily={bodyFont}
                        fontSize={9.5}
                        fontStyle="bold"
                        fill={palette.bodyTextColor}
                        ellipsis
                        wrap="none"
                      />
                    )}
                  </Group>

                  {/* 11. Cultural Wish Card */}
                  <Group draggable x={layout.wishX} y={layout.wishY}>
                    <Rect
                      width={layout.wishWidth}
                      height={layout.wishMaxH}
                      cornerRadius={10}
                      fill="rgba(0, 0, 0, 0.16)"
                    />
                    <Text
                      x={8}
                      y={4}
                      width={layout.wishWidth - 16}
                      height={layout.wishMaxH - 8}
                      text={state.wishText}
                      align="center"
                      verticalAlign="middle"
                      fontFamily={bodyFont}
                      fontSize={wishFontSize}
                      lineHeight={1.3}
                      fill={palette.bodyTextColor}
                      wrap="word"
                    />
                  </Group>

                  {/* 12. Event Date / Meta */}
                  {state.eventMeta.trim().length > 0 && !layout.isCompactSquare && (
                    <Text
                      draggable
                      x={layout.padX}
                      y={layout.metaY}
                      width={layout.width - layout.padX * 2}
                      text={state.eventMeta}
                      align="center"
                      fontFamily={bodyFont}
                      fontSize={9.5}
                      fontStyle="bold"
                      fill={palette.accentPrimary}
                    />
                  )}

                  {/* 13. BOTTOM WISHERS / LOWER LEADERS STRIP (AFTER YOU) */}
                  {layout.showWishers && visibleWishers.length > 0 && (
                    <Group x={16} y={layout.wishersY}>
                      <Rect
                        width={stripRowWidth}
                        height={layout.wishersHeight - 4}
                        cornerRadius={11}
                        fill="rgba(0, 0, 0, 0.28)"
                        stroke={`${palette.accentPrimary}60`}
                        strokeWidth={1}
                      />
                      <Text
                        text={state.wishersHeading || 'Warm Wishes From'}
                        width={stripRowWidth}
                        y={3}
                        align="center"
                        fontFamily={bodyFont}
                        fontSize={8.5}
                        fontStyle="bold"
                        fill={palette.accentPrimary}
                      />
                      {visibleWishers.map((wisher, idx) => {
                        const wx = wisherGap + idx * (wisherSize + wisherGap);
                        const wy = state.aspectRatio === '9:16' ? 17 : 14;
                        return (
                          <PersonAvatarNode
                            key={wisher.id}
                            person={wisher}
                            x={wx}
                            y={wy}
                            size={wisherSize}
                            isSquareCard={layout.isCollage}
                            showRole={state.aspectRatio !== '1:1'}
                            strokeColor={palette.frameStrokeColor}
                            labelBg={palette.badgeBgColor}
                            labelColor={palette.badgeTextColor}
                            roleColor={palette.bodyTextColor}
                            bodyFont={bodyFont}
                            onTap={onTapWisherSlot}
                          />
                        );
                      })}
                    </Group>
                  )}

                  {/* 14. Draggable & Resizable Event Stickers */}
                  {state.stickers.map((st: ActiveStickerItem) => (
                    <Group
                      key={st.id}
                      ref={(node) => {
                        stickerRefs.current[st.id] = node;
                      }}
                      x={st.x}
                      y={st.y}
                      scaleX={st.scale}
                      scaleY={st.scale}
                      draggable
                      onClick={() => {
                        setPhotoSelected(false);
                        onSelectSticker?.(st.id);
                      }}
                      onTap={() => {
                        setPhotoSelected(false);
                        onSelectSticker?.(st.id);
                      }}
                      onDragEnd={(e) => {
                        onStickerMove?.(st.id, e.target.x(), e.target.y());
                      }}
                      onTransformEnd={(e) => {
                        const node = e.target;
                        const nextScale = Math.max(0.4, Math.min(4.0, node.scaleX()));
                        onStickerScaleChange?.(st.id, nextScale);
                      }}
                    >
                      {/* Invisible touch hit-target for easy mobile drag & resize */}
                      <Circle radius={20} fill="rgba(0,0,0,0.001)" />
                      <StickerVectorArt
                        stickerId={st.stickerId}
                        accentPrimary={palette.accentPrimary}
                        accentSecondary={palette.accentSecondary}
                      />
                    </Group>
                  ))}
                  <Transformer
                    ref={stickerTransformerRef}
                    rotateEnabled
                    keepRatio
                    enabledAnchors={[
                      'top-left',
                      'top-right',
                      'bottom-left',
                      'bottom-right'
                    ]}
                    borderStroke={palette.accentPrimary}
                    anchorStroke={palette.accentPrimary}
                    anchorFill="#FFFFFF"
                    anchorSize={8}
                  />

                  {/* 15. Watermark Pill */}
                  {!state.watermarkRemoved && (
                    <Group x={layout.width - 128} y={layout.footerY - 19} listening={false}>
                      <Rect
                        width={116}
                        height={15}
                        cornerRadius={7.5}
                        fill="rgba(0, 0, 0, 0.5)"
                      />
                      <Text
                        text="Made with UtsavCanvas"
                        width={116}
                        height={15}
                        align="center"
                        verticalAlign="middle"
                        fontSize={8.2}
                        fontStyle="bold"
                        fill="#FFF8E7"
                      />
                    </Group>
                  )}

                  {/* 16. Auto-Filled Sender Footer */}
                  <Group x={0} y={layout.footerY} listening={false}>
                    <Rect
                      width={layout.width}
                      height={layout.footerH}
                      fill={palette.footerBgColor}
                    />
                    <Text
                      text={state.senderFooter || 'From: Your Family'}
                      width={layout.width - 24}
                      x={12}
                      height={layout.footerH}
                      align="center"
                      verticalAlign="middle"
                      fontFamily={bodyFont}
                      fontSize={layout.isCompactSquare ? 10.5 : 12}
                      fontStyle="bold"
                      fill={palette.footerTextColor}
                    />
                  </Group>
                </Layer>
              </Stage>
            </div>
          </div>
        )}
      </div>
    );
  }
);

BannerCanvasEditor.displayName = 'BannerCanvasEditor';
