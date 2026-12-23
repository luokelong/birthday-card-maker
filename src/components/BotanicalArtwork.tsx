import React from 'react';
import type { ThemeId, ThemeOption } from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp monochrome botanical line-art frame',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#222222]', 'bg-[#7A7A7A]'],
  },
  {
    id: 'botanical-jewel',
    name: 'Botanical Jewel',
    description: 'Indigo, magenta, teal & olive foliage',
    isPro: true,
    swatchClasses: ['bg-[#2D4294]', 'bg-[#C04A9C]', 'bg-[#7CA438]'],
  },
  {
    id: 'sage-garden',
    name: 'Sage Garden',
    description: 'Eucalyptus, sage & champagne botanical accents',
    isPro: true,
    swatchClasses: ['bg-[#365947]', 'bg-[#6E9075]', 'bg-[#C5A467]'],
  },
  {
    id: 'warm-terracotta',
    name: 'Warm Terracotta',
    description: 'Terracotta, ochre & olive warm foliage',
    isPro: true,
    swatchClasses: ['bg-[#C66646]', 'bg-[#D49A42]', 'bg-[#778355]'],
  },
];

export interface CardThemePalette {
  id: ThemeId;
  sheetBg: string;
  cardBg: string;
  panelFill: string;
  panelStroke: string | null;
  panelStrokeWidth: number;
  isLineArt: boolean;
  leafColors: [string, string, string, string, string, string];
  leafAccentColors: [string, string, string, string, string, string];
  stemColor: string;
  headlineFill: string;
  recipientFill: string;
  bodyFill: string;
  mutedFill: string;
  accentDotFill: string;
  guideStroke: string;
  writingLineStroke: string;
  headlineFont: string;
  headlineItalic: boolean;
  bodyFont: string;
  metaFont: string;
}

export const CARD_THEME_PALETTES: Record<ThemeId, CardThemePalette> = {
  'ink-saver': {
    id: 'ink-saver',
    sheetBg: '#FFFFFF',
    cardBg: '#FFFFFF',
    panelFill: '#FFFFFF',
    panelStroke: '#262626',
    panelStrokeWidth: 0.75,
    isLineArt: true,
    leafColors: ['#222222', '#3F3F3F', '#595959', '#2E2E2E', '#4D4D4D', '#333333'],
    leafAccentColors: ['#F6F6F6', '#FFFFFF', '#F2F2F2', '#FAFAFA', '#F5F5F5', '#FFFFFF'],
    stemColor: '#4A4A4A',
    headlineFill: '#1A1A1A',
    recipientFill: '#444444',
    bodyFill: '#262626',
    mutedFill: '#6E6E6E',
    accentDotFill: '#3A3A3A',
    guideStroke: '#9A9A9A',
    writingLineStroke: '#D4D4D4',
    headlineFont: '"Times", Georgia, serif',
    headlineItalic: true,
    bodyFont: '"Times", Georgia, serif',
    metaFont: '"Helvetica", Arial, sans-serif',
  },
  'botanical-jewel': {
    id: 'botanical-jewel',
    sheetBg: '#FFFFFF',
    cardBg: '#F6F5F1',
    panelFill: '#FFFFFF',
    panelStroke: '#EAE8E1',
    panelStrokeWidth: 0.45,
    isLineArt: false,
    // Cobalt, Cerulean, Orchid Magenta, Deep Plum, Seafoam Teal, Olive Green
    leafColors: ['#2D4294', '#3E7CB5', '#C04A9C', '#6F3682', '#6BB5A8', '#7CA438'],
    leafAccentColors: ['#435BB0', '#5894CA', '#D46EB4', '#894C9E', '#89C9BD', '#96BC52'],
    stemColor: '#5B6B4D',
    headlineFill: '#292624',
    recipientFill: '#5A5550',
    bodyFill: '#33302D',
    mutedFill: '#78736C',
    accentDotFill: '#6F3682',
    guideStroke: '#A8A39B',
    writingLineStroke: '#DCD8CF',
    headlineFont: '"Times", Georgia, serif',
    headlineItalic: true,
    bodyFont: '"Times", Georgia, serif',
    metaFont: '"Helvetica", Arial, sans-serif',
  },
  'sage-garden': {
    id: 'sage-garden',
    sheetBg: '#FFFFFF',
    cardBg: '#F4F6F2',
    panelFill: '#FFFFFF',
    panelStroke: '#E4E9E0',
    panelStrokeWidth: 0.45,
    isLineArt: false,
    // Deep Eucalyptus, Muted Sage, Misty Pine, Pale Fern, Champagne Gold, Forest Leaf
    leafColors: ['#365947', '#6E9075', '#89A89B', '#9DB894', '#C5A467', '#4B725D'],
    leafAccentColors: ['#4A705C', '#84A68B', '#A0BDB1', '#B3CCA9', '#D6B980', '#618A73'],
    stemColor: '#5A7162',
    headlineFill: '#1F352B',
    recipientFill: '#4C6457',
    bodyFill: '#2C4237',
    mutedFill: '#708479',
    accentDotFill: '#C5A467',
    guideStroke: '#9BA9A0',
    writingLineStroke: '#D6DFD8',
    headlineFont: '"Times", Georgia, serif',
    headlineItalic: false,
    bodyFont: '"Times", Georgia, serif',
    metaFont: '"Helvetica", Arial, sans-serif',
  },
  'warm-terracotta': {
    id: 'warm-terracotta',
    sheetBg: '#FFFFFF',
    cardBg: '#FAF5EE',
    panelFill: '#FFFFFF',
    panelStroke: '#EDE3D5',
    panelStrokeWidth: 0.45,
    isLineArt: false,
    // Terracotta, Burnt Sienna, Sunlit Ochre, Muted Olive, Warm Blush, Deep Rust
    leafColors: ['#C66646', '#9E4731', '#D49A42', '#778355', '#DCA38C', '#B85A3A'],
    leafAccentColors: ['#D87E5F', '#B55D47', '#E2AE5D', '#8E9B6B', '#E7B9A6', '#CC7050'],
    stemColor: '#7C6552',
    headlineFill: '#3A261E',
    recipientFill: '#6B4E42',
    bodyFill: '#432E25',
    mutedFill: '#8A7064',
    accentDotFill: '#C66646',
    guideStroke: '#B5A394',
    writingLineStroke: '#E4D8CA',
    headlineFont: '"Times", Georgia, serif',
    headlineItalic: true,
    bodyFont: '"Times", Georgia, serif',
    metaFont: '"Helvetica", Arial, sans-serif',
  },
};

type SprigVariant = 'arch' | 'cluster' | 'trail' | 'fork';

interface LeafSpec {
  x: number;
  y: number;
  angle: number;
  len: number;
  wid: number;
  curve: number;
  useAccent?: boolean;
}

interface SprigPlacement {
  /** Normalized x along panel edge (-0.5..0.5 relative to panelW, where 0 is card center) */
  px: number;
  /** Normalized y along panel edge (-0.5..0.5 relative to panelH, where 0 is card center) */
  py: number;
  /** Rotation in degrees (0 = pointing straight up) */
  angle: number;
  /** Uniform scale multiplier */
  scale: number;
  /** Horizontal mirror */
  flipX?: boolean;
  /** Variant silhouette */
  variant: SprigVariant;
  /** Primary palette index (0..5) */
  colorIdx: number;
  /** Optional secondary palette index for organic multi-tone depth */
  secondaryColorIdx?: number;
}

const SPRIG_LEAVES: Record<SprigVariant, { stemPath: string; leaves: LeafSpec[] }> = {
  arch: {
    stemPath: 'M 0 6 Q 3 -14 1 -36',
    leaves: [
      { x: 1, y: -4, angle: -56, len: 18, wid: 6.2, curve: -2.2 },
      { x: 2, y: -11, angle: 48, len: 17, wid: 5.8, curve: 2.0, useAccent: true },
      { x: 2, y: -18, angle: -44, len: 17, wid: 5.6, curve: -1.8 },
      { x: 2, y: -24, angle: 38, len: 15.5, wid: 5.2, curve: 1.6 },
      { x: 1.5, y: -30, angle: -30, len: 14, wid: 4.8, curve: -1.2, useAccent: true },
      { x: 1, y: -36, angle: 4, len: 15, wid: 5.0, curve: 0.8 },
    ],
  },
  cluster: {
    stemPath: 'M 0 6 Q -2 -10 -1 -28',
    leaves: [
      { x: -1, y: -3, angle: -64, len: 16, wid: 6.8, curve: -2.5 },
      { x: 0, y: -6, angle: 62, len: 15.5, wid: 6.5, curve: 2.3, useAccent: true },
      { x: -1, y: -14, angle: -36, len: 18, wid: 6.6, curve: -1.6 },
      { x: 0, y: -16, angle: 34, len: 17, wid: 6.2, curve: 1.8 },
      { x: -1, y: -26, angle: -4, len: 16.5, wid: 5.8, curve: -0.6, useAccent: true },
    ],
  },
  trail: {
    stemPath: 'M 0 8 C 4 -6 -3 -22 2 -40',
    leaves: [
      { x: 2, y: -2, angle: -68, len: 19, wid: 5.8, curve: -2.4 },
      { x: 1, y: -10, angle: 56, len: 18, wid: 5.6, curve: 2.1 },
      { x: -0.5, y: -17, angle: -52, len: 18, wid: 5.5, curve: -2.0, useAccent: true },
      { x: -0.5, y: -24, angle: 44, len: 16.5, wid: 5.2, curve: 1.7 },
      { x: 0.5, y: -31, angle: -34, len: 15, wid: 4.9, curve: -1.3 },
      { x: 1.5, y: -36, angle: 28, len: 13.5, wid: 4.5, curve: 1.0, useAccent: true },
      { x: 2, y: -40, angle: -2, len: 14, wid: 4.6, curve: 0.5 },
    ],
  },
  fork: {
    stemPath: 'M 0 5 Q -1 -8 -8 -22 M 0 2 Q 4 -10 9 -24',
    leaves: [
      { x: -3, y: -8, angle: -68, len: 15, wid: 5.6, curve: -1.8 },
      { x: -8, y: -21, angle: -30, len: 16, wid: 5.8, curve: -1.2, useAccent: true },
      { x: 4, y: -10, angle: 64, len: 15, wid: 5.4, curve: 1.8 },
      { x: 9, y: -23, angle: 26, len: 16.5, wid: 5.8, curve: 1.4 },
      { x: 1, y: -16, angle: -4, len: 16, wid: 5.5, curve: 0.6 },
    ],
  },
};

/**
 * Curated perimeter wreath placements anchored organically just inside the central
 * white rectangle edges so stems emerge naturally from behind all four sides.
 */
const WREATH_PLACEMENTS: SprigPlacement[] = [
  // Top edge (left to right)
  { px: -0.44, py: -0.46, angle: -48, scale: 0.96, variant: 'arch', colorIdx: 5, secondaryColorIdx: 0 },
  { px: -0.27, py: -0.48, angle: -20, scale: 0.94, variant: 'cluster', colorIdx: 0, secondaryColorIdx: 5 },
  { px: -0.06, py: -0.48, angle: -6, scale: 1.0, variant: 'cluster', colorIdx: 2, secondaryColorIdx: 1 },
  { px: 0.14, py: -0.48, angle: 16, scale: 0.88, variant: 'fork', colorIdx: 1, secondaryColorIdx: 2 },
  { px: 0.34, py: -0.47, angle: 26, scale: 0.96, variant: 'arch', colorIdx: 5, secondaryColorIdx: 3 },
  { px: 0.48, py: -0.43, angle: 50, scale: 0.94, variant: 'cluster', colorIdx: 3, secondaryColorIdx: 0 },

  // Right edge (top to bottom)
  { px: 0.48, py: -0.28, angle: 72, scale: 0.95, variant: 'arch', colorIdx: 0, secondaryColorIdx: 3 },
  { px: 0.48, py: -0.10, angle: 86, scale: 1.0, variant: 'trail', colorIdx: 2, secondaryColorIdx: 0 },
  { px: 0.48, py: 0.08, angle: 96, scale: 0.94, variant: 'cluster', colorIdx: 4, secondaryColorIdx: 2 },
  { px: 0.48, py: 0.24, angle: 102, scale: 0.92, variant: 'fork', colorIdx: 5, secondaryColorIdx: 4 },
  { px: 0.48, py: 0.38, angle: 112, scale: 0.96, variant: 'arch', colorIdx: 0, secondaryColorIdx: 1 },
  { px: 0.45, py: 0.47, angle: 136, scale: 0.98, variant: 'trail', colorIdx: 0, secondaryColorIdx: 1 },

  // Bottom edge (right to left)
  { px: 0.26, py: 0.48, angle: 158, scale: 0.94, variant: 'cluster', colorIdx: 1, secondaryColorIdx: 3 },
  { px: 0.06, py: 0.48, angle: 176, scale: 0.92, variant: 'fork', colorIdx: 3, secondaryColorIdx: 1 },
  { px: -0.10, py: 0.48, angle: -168, scale: 0.95, variant: 'arch', colorIdx: 5, secondaryColorIdx: 4 },
  { px: -0.28, py: 0.48, angle: -154, scale: 0.92, variant: 'cluster', colorIdx: 4, secondaryColorIdx: 5 },
  { px: -0.45, py: 0.46, angle: -134, scale: 0.96, variant: 'arch', colorIdx: 3, secondaryColorIdx: 5 },

  // Left edge (bottom to top)
  { px: -0.48, py: 0.32, angle: -108, scale: 0.96, variant: 'fork', colorIdx: 5, secondaryColorIdx: 0 },
  { px: -0.48, py: 0.16, angle: -94, scale: 1.02, variant: 'trail', colorIdx: 0, secondaryColorIdx: 5 },
  { px: -0.48, py: -0.02, angle: -84, scale: 0.98, variant: 'arch', colorIdx: 0, secondaryColorIdx: 3 },
  { px: -0.48, py: -0.18, angle: -76, scale: 0.96, variant: 'cluster', colorIdx: 1, secondaryColorIdx: 3 },
  { px: -0.48, py: -0.34, angle: -66, scale: 0.94, variant: 'fork', colorIdx: 4, secondaryColorIdx: 5 },

  // Secondary tucked depth layer for rich botanical fullness around corners
  { px: -0.36, py: -0.48, angle: -34, scale: 0.82, flipX: true, variant: 'fork', colorIdx: 0 },
  { px: 0.24, py: -0.48, angle: 8, scale: 0.8, flipX: true, variant: 'cluster', colorIdx: 5 },
  { px: 0.48, py: -0.20, angle: 62, scale: 0.82, flipX: true, variant: 'fork', colorIdx: 3 },
  { px: 0.48, py: 0.16, angle: 82, scale: 0.8, flipX: true, variant: 'cluster', colorIdx: 2 },
  { px: -0.48, py: 0.06, angle: -104, scale: 0.82, flipX: true, variant: 'cluster', colorIdx: 3 },
  { px: -0.48, py: 0.26, angle: -86, scale: 0.84, flipX: true, variant: 'arch', colorIdx: 0 },
];

function buildLeafPath(len: number, wid: number, curve: number): string {
  const halfLen = len * 0.46;
  const tipX = curve;
  const tipY = -len;
  const leftCtrlX = -wid + curve * 0.25;
  const rightCtrlX = wid + curve * 0.25;
  return `M 0 0 C ${leftCtrlX.toFixed(2)} ${(-halfLen * 0.65).toFixed(2)} ${(leftCtrlX * 0.85).toFixed(2)} ${(-len * 0.72).toFixed(2)} ${tipX.toFixed(2)} ${tipY.toFixed(2)} C ${(rightCtrlX * 0.85).toFixed(2)} ${(-len * 0.72).toFixed(2)} ${rightCtrlX.toFixed(2)} ${(-halfLen * 0.65).toFixed(2)} 0 0 Z`;
}

function buildVeinPath(len: number, curve: number): string {
  return `M 0 -1 Q ${(curve * 0.35).toFixed(2)} ${(-len * 0.45).toFixed(2)} ${(curve * 0.78).toFixed(2)} ${(-len * 0.82).toFixed(2)}`;
}

interface BotanicalSprigProps {
  variant: SprigVariant;
  x: number;
  y: number;
  angle: number;
  scale: number;
  flipX?: boolean;
  palette: CardThemePalette;
  colorIdx: number;
  secondaryColorIdx?: number;
}

export function BotanicalSprig({
  variant,
  x,
  y,
  angle,
  scale,
  flipX = false,
  palette,
  colorIdx,
  secondaryColorIdx,
}: BotanicalSprigProps) {
  const spec = SPRIG_LEAVES[variant];
  const primaryColor = palette.leafColors[colorIdx % palette.leafColors.length];
  const primaryAccent = palette.leafAccentColors[colorIdx % palette.leafAccentColors.length];
  const altColor =
    secondaryColorIdx !== undefined
      ? palette.leafColors[secondaryColorIdx % palette.leafColors.length]
      : primaryAccent;

  const scaleX = flipX ? -scale : scale;
  const transform = `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${angle.toFixed(1)}) scale(${scaleX.toFixed(3)} ${scale.toFixed(3)})`;

  return (
    <g transform={transform}>
      <path
        d={spec.stemPath}
        fill="none"
        stroke={palette.isLineArt ? primaryColor : palette.stemColor}
        strokeWidth={palette.isLineArt ? 0.85 : 1.05}
        strokeLinecap="round"
      />
      {spec.leaves.map((leaf, idx) => {
        const fillCol = leaf.useAccent
          ? palette.isLineArt
            ? primaryAccent
            : altColor
          : palette.isLineArt
            ? '#FFFFFF'
            : primaryColor;
        const veinStroke = palette.isLineArt ? primaryColor : palette.cardBg;

        return (
          <g
            key={idx}
            transform={`translate(${leaf.x.toFixed(2)} ${leaf.y.toFixed(2)}) rotate(${leaf.angle.toFixed(1)})`}
          >
            <path
              d={buildLeafPath(leaf.len, leaf.wid, leaf.curve)}
              fill={fillCol}
              stroke={palette.isLineArt ? primaryColor : 'none'}
              strokeWidth={palette.isLineArt ? 0.85 : 0}
              strokeLinejoin="round"
            />
            <path
              d={buildVeinPath(leaf.len, leaf.curve)}
              fill="none"
              stroke={veinStroke}
              strokeWidth={palette.isLineArt ? 0.45 : 0.4}
              strokeLinecap="round"
            />
          </g>
        );
      })}
    </g>
  );
}

interface BotanicalWreathFrameProps {
  panelX: number;
  panelY: number;
  panelW: number;
  panelH: number;
  palette: CardThemePalette;
  sprigScale?: number;
}

/**
 * Renders the lush botanical leaf wreath behind a crisp centered white greeting rectangle.
 * Uses pure inline SVG flat paths and strokes for 100% svg2pdf.js fidelity.
 */
export function BotanicalWreathFrame({
  panelX,
  panelY,
  panelW,
  panelH,
  palette,
  sprigScale = 0.82,
}: BotanicalWreathFrameProps) {
  const centerX = panelX + panelW / 2;
  const centerY = panelY + panelH / 2;

  return (
    <g>
      {/* Back botanical foliage layer emerging from all four sides */}
      {WREATH_PLACEMENTS.map((item, index) => (
        <BotanicalSprig
          key={index}
          variant={item.variant}
          x={centerX + item.px * panelW}
          y={centerY + item.py * panelH}
          angle={item.angle}
          scale={item.scale * sprigScale}
          flipX={item.flipX}
          palette={palette}
          colorIdx={item.colorIdx}
          secondaryColorIdx={item.secondaryColorIdx}
        />
      ))}

      {/* Crisp central white greeting panel layered cleanly over the stems */}
      <rect
        x={panelX}
        y={panelY}
        width={panelW}
        height={panelH}
        fill={palette.panelFill}
        stroke={palette.panelStroke ?? 'none'}
        strokeWidth={palette.panelStroke ? palette.panelStrokeWidth : 0}
      />
    </g>
  );
}

interface MiniBotanicalFlourishProps {
  cx: number;
  cy: number;
  scale?: number;
  palette: CardThemePalette;
}

/**
 * Delicate symmetrical botanical spray for back covers and inside headers.
 */
export function MiniBotanicalFlourish({
  cx,
  cy,
  scale = 0.56,
  palette,
}: MiniBotanicalFlourishProps) {
  return (
    <g>
      <BotanicalSprig
        variant="arch"
        x={cx - 4 * scale}
        y={cy + 2 * scale}
        angle={-68}
        scale={scale}
        palette={palette}
        colorIdx={0}
        secondaryColorIdx={4}
      />
      <BotanicalSprig
        variant="arch"
        x={cx + 4 * scale}
        y={cy + 2 * scale}
        angle={68}
        scale={scale}
        flipX
        palette={palette}
        colorIdx={5}
        secondaryColorIdx={2}
      />
      <circle
        cx={cx}
        cy={cy + 1 * scale}
        r={2.4 * scale}
        fill={palette.isLineArt ? '#FFFFFF' : palette.accentDotFill}
        stroke={palette.isLineArt ? palette.headlineFill : 'none'}
        strokeWidth={palette.isLineArt ? 0.7 : 0}
      />
    </g>
  );
}

interface CornerBotanicalAccentProps {
  x: number;
  y: number;
  scale?: number;
  palette: CardThemePalette;
}

/**
 * Quiet corner leaf spray for the inside left spread of folded cards.
 */
export function CornerBotanicalAccent({
  x,
  y,
  scale = 0.62,
  palette,
}: CornerBotanicalAccentProps) {
  return (
    <g>
      <BotanicalSprig
        variant="trail"
        x={x}
        y={y}
        angle={32}
        scale={scale}
        palette={palette}
        colorIdx={4}
        secondaryColorIdx={5}
      />
      <BotanicalSprig
        variant="fork"
        x={x + 6 * scale}
        y={y + 2 * scale}
        angle={64}
        scale={scale * 0.85}
        palette={palette}
        colorIdx={0}
        secondaryColorIdx={2}
      />
    </g>
  );
}
