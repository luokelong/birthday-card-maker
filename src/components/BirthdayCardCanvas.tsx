import React from 'react';
import type {
  HostTier,
  PaperConfig,
  ThemeId,
} from '../types/print';
import {
  BotanicalWreathFrame,
  CARD_THEME_PALETTES,
  CornerBotanicalAccent,
  MiniBotanicalFlourish,
  THEME_OPTIONS,
  type CardThemePalette,
} from './BotanicalArtwork';

export interface BirthdayCardCanvasProps {
  headline: string;
  recipient: string;
  insideMessage: string;
  sender: string;
  showGuides: boolean;
  showWritingLines: boolean;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

function wrapHeadline(raw: string): { lines: string[]; fontSize: number; lineHeight: number } {
  const cleaned = raw.trim().replace(/\s+/g, ' ');
  if (!cleaned) {
    return { lines: [], fontSize: 22, lineHeight: 28 };
  }

  const words = cleaned.split(' ');
  let lines: string[] = [];

  if (words.length === 2 && words[0].length <= 12 && words[1].length <= 12) {
    lines = [words[0], words[1]];
  } else {
    const maxCharsPerLine = 12;
    let current = '';
    for (const word of words) {
      if (!current) {
        current = word;
      } else if (current.length + 1 + word.length <= maxCharsPerLine) {
        current = `${current} ${word}`;
      } else {
        lines.push(current);
        current = word;
      }
      if (lines.length === 2) {
        break;
      }
    }
    if (current) {
      const remainingStart = lines.join(' ').length;
      const leftover = cleaned.slice(remainingStart).trim();
      if (lines.length === 2 && leftover.length > current.length) {
        lines.push(leftover.slice(0, 18));
      } else {
        lines.push(current);
      }
    }
    lines = lines.slice(0, 3);
  }

  const maxLen = Math.max(...lines.map((l) => l.length), 1);
  let fontSize = 23;
  let lineHeight = 29;
  if (maxLen > 14) {
    fontSize = 14;
    lineHeight = 19;
  } else if (maxLen > 11) {
    fontSize = 16.5;
    lineHeight = 22;
  } else if (maxLen > 8) {
    fontSize = 20;
    lineHeight = 26;
  }

  return { lines, fontSize, lineHeight };
}

function wrapMessageLines(raw: string, maxCharsPerLine: number, maxLines: number): string[] {
  const paragraphs = raw.replace(/\r\n/g, '\n').split('\n');
  const result: string[] = [];

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      if (result.length > 0 && result.length < maxLines) {
        result.push('');
      }
      continue;
    }

    const words = trimmed.split(/\s+/);
    let current = '';

    for (const word of words) {
      const safeWord =
        word.length > maxCharsPerLine ? word.slice(0, maxCharsPerLine) : word;
      if (!current) {
        current = safeWord;
      } else if (current.length + 1 + safeWord.length <= maxCharsPerLine) {
        current = `${current} ${safeWord}`;
      } else {
        result.push(current);
        current = safeWord;
        if (result.length >= maxLines) {
          break;
        }
      }
    }

    if (current && result.length < maxLines) {
      result.push(current);
    }
    if (result.length >= maxLines) {
      break;
    }
  }

  return result.slice(0, maxLines);
}

function formatCoverRecipient(raw: string): string {
  const cleaned = raw.trim();
  if (!cleaned) return '';
  if (/^(for|to|dear)\b/i.test(cleaned)) {
    return cleaned;
  }
  return `For ${cleaned}`;
}

function formatInsideSalutation(raw: string): string {
  const cleaned = raw.trim();
  if (!cleaned) return '';
  const hasEndPunct = /[,!:]$/.test(cleaned);
  if (/^(dear|to|for|happy)\b/i.test(cleaned)) {
    return hasEndPunct ? cleaned : `${cleaned},`;
  }
  return hasEndPunct ? `Dear ${cleaned}` : `Dear ${cleaned},`;
}

interface CropMarksProps {
  x: number;
  y: number;
  w: number;
  h: number;
  stroke: string;
}

function CropMarks({ x, y, w, h, stroke }: CropMarksProps) {
  const gap = 3.5;
  const len = 8.5;
  const x2 = x + w;
  const y2 = y + h;

  return (
    <g stroke={stroke} strokeWidth={0.55} strokeLinecap="butt">
      {/* Top-Left */}
      <line x1={x - gap - len} y1={y} x2={x - gap} y2={y} />
      <line x1={x} y1={y - gap - len} x2={x} y2={y - gap} />
      {/* Top-Right */}
      <line x1={x2 + gap} y1={y} x2={x2 + gap + len} y2={y} />
      <line x1={x2} y1={y - gap - len} x2={x2} y2={y - gap} />
      {/* Bottom-Left */}
      <line x1={x - gap - len} y1={y2} x2={x - gap} y2={y2} />
      <line x1={x} y1={y2 + gap} x2={x} y2={y2 + gap + len} />
      {/* Bottom-Right */}
      <line x1={x2 + gap} y1={y2} x2={x2 + gap + len} y2={y2} />
      <line x1={x2} y1={y2 + gap} x2={x2} y2={y2 + gap + len} />
    </g>
  );
}

interface CardFrontPanelProps {
  x: number;
  y: number;
  w: number;
  h: number;
  headline: string;
  recipient: string;
  palette: CardThemePalette;
  sprigScale: number;
}

function CardFrontPanel({
  x,
  y,
  w,
  h,
  headline,
  recipient,
  palette,
  sprigScale,
}: CardFrontPanelProps) {
  const panelW = w * 0.515;
  const panelH = h * 0.495;
  const panelX = x + (w - panelW) / 2;
  const panelY = y + (h - panelH) / 2;
  const centerX = x + w / 2;
  const centerY = y + h / 2;

  const { lines, fontSize, lineHeight } = wrapHeadline(headline);
  const coverRecipient = formatCoverRecipient(recipient);
  const hasRecipient = coverRecipient.length > 0;

  // Vertical block centering inside the white rectangle
  const textBlockH = lines.length > 0 ? (lines.length - 1) * lineHeight : 0;
  const recipientOffset = hasRecipient ? 24 : 0;
  const startY =
    centerY -
    textBlockH / 2 -
    (hasRecipient ? 8 : 0) +
    fontSize * 0.3;

  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={palette.cardBg} />

      <BotanicalWreathFrame
        panelX={panelX}
        panelY={panelY}
        panelW={panelW}
        panelH={panelH}
        palette={palette}
        sprigScale={sprigScale}
      />

      {lines.map((line, idx) => (
        <text
          key={idx}
          x={centerX}
          y={startY + idx * lineHeight}
          fill={palette.headlineFill}
          fontFamily={palette.headlineFont}
          fontSize={fontSize}
          fontStyle={palette.headlineItalic ? 'italic' : 'normal'}
          fontWeight={400}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {line}
        </text>
      ))}

      {hasRecipient ? (
        <g>
          {lines.length > 0 ? (
            <line
              x1={centerX - 14}
              y1={startY + textBlockH + 11}
              x2={centerX + 14}
              y2={startY + textBlockH + 11}
              stroke={palette.accentDotFill}
              strokeWidth={0.65}
            />
          ) : null}
          <text
            x={centerX}
            y={
              lines.length > 0
                ? startY + textBlockH + recipientOffset + 3
                : centerY + 3
            }
            fill={palette.recipientFill}
            fontFamily={palette.bodyFont}
            fontSize={coverRecipient.length > 22 ? 8.5 : 10}
            fontStyle="italic"
            fontWeight={400}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {coverRecipient}
          </text>
        </g>
      ) : null}
    </g>
  );
}

interface CardMessagePanelProps {
  x: number;
  y: number;
  w: number;
  h: number;
  recipient: string;
  insideMessage: string;
  sender: string;
  showWritingLines: boolean;
  palette: CardThemePalette;
}

function CardMessagePanel({
  x,
  y,
  w,
  h,
  recipient,
  insideMessage,
  sender,
  showWritingLines,
  palette,
}: CardMessagePanelProps) {
  const padX = Math.round(w * 0.125);
  const contentX = x + padX;
  const contentW = w - padX * 2;
  const centerX = x + w / 2;

  const salutation = formatInsideSalutation(recipient);
  const maxChars = Math.max(24, Math.floor(contentW / 5.4));
  const lineSpacing = 18.5;
  const maxLines = 8;
  const wrappedLines = wrapMessageLines(insideMessage, maxChars, maxLines);

  const flourishY = y + 48;
  const salutationY = y + 92;
  const messageStartY = salutation ? y + 120 : y + 102;
  const ruledLineCount = 8;
  const senderY = y + h - 46;

  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={palette.cardBg} />

      <MiniBotanicalFlourish
        cx={centerX}
        cy={flourishY}
        scale={0.48}
        palette={palette}
      />

      {salutation ? (
        <text
          x={contentX}
          y={salutationY}
          fill={palette.headlineFill}
          fontFamily={palette.headlineFont}
          fontSize={12}
          fontStyle="italic"
          fontWeight={400}
          textAnchor="start"
          dominantBaseline="alphabetic"
        >
          {salutation}
        </text>
      ) : null}

      {showWritingLines
        ? Array.from({ length: ruledLineCount }, (_, idx) => {
            const lineY = messageStartY + idx * lineSpacing + 4.5;
            if (lineY >= senderY - 20) return null;
            return (
              <line
                key={`rule-${idx}`}
                x1={contentX}
                y1={lineY}
                x2={contentX + contentW}
                y2={lineY}
                stroke={palette.writingLineStroke}
                strokeWidth={0.5}
              />
            );
          })
        : null}

      {wrappedLines.map((line, idx) => {
        const baselineY = messageStartY + idx * lineSpacing;
        if (!line || baselineY >= senderY - 18) return null;
        return (
          <text
            key={`msg-${idx}`}
            x={contentX}
            y={baselineY}
            fill={palette.bodyFill}
            fontFamily={palette.bodyFont}
            fontSize={10}
            fontWeight={400}
            textAnchor="start"
            dominantBaseline="alphabetic"
          >
            {line}
          </text>
        );
      })}

      {sender.trim() ? (
        <text
          x={contentX + contentW}
          y={senderY}
          fill={palette.headlineFill}
          fontFamily={palette.headlineFont}
          fontSize={11}
          fontStyle="italic"
          fontWeight={400}
          textAnchor="end"
          dominantBaseline="alphabetic"
        >
          {sender.trim()}
        </text>
      ) : null}
    </g>
  );
}

export function BirthdayCardCanvas({
  headline,
  recipient,
  insideMessage,
  sender,
  showGuides,
  showWritingLines,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: BirthdayCardCanvasProps) {
  const palette = CARD_THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const centerX = widthPt / 2;

  // Keep crop marks strictly inside the 36 pt print-safe margin
  const cropSafeInset = 14;
  const usableW = widthPt - (marginPt + cropSafeInset) * 2;
  const spreadX = (widthPt - usableW) / 2;

  const panelW = usableW / 2;
  const cardH = Math.round(panelW * 1.48);
  const spreadY = Math.round((heightPt - cardH) / 2);

  const leftCardX = spreadX;
  const rightCardX = spreadX + panelW;

  const sprigScale = panelW / 352;

  const cardInchesW = (panelW / 72).toFixed(2);
  const cardInchesH = (cardH / 72).toFixed(2);
  const cardMmW = Math.round((panelW / 72) * 25.4);
  const cardMmH = Math.round((cardH / 72) * 25.4);
  const cardDimSummary =
    paper.id === 'a4'
      ? `${cardMmW} × ${cardMmH} mm folded card`
      : `${cardInchesW} × ${cardInchesH} in folded card`;

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  const headerLabelY = marginPt + 12;
  const footerY = heightPt - marginPt - 6;

  const pages = [
    {
      pageNumber: 1,
      ariaLabel: 'Birthday Card Exterior Spread - Page 1 of 2',
      topCaption: 'EXTERIOR SPREAD  ·  BACK COVER (LEFT) + FRONT COVER (RIGHT)',
    },
    {
      pageNumber: 2,
      ariaLabel: 'Birthday Card Interior Spread - Page 2 of 2',
      topCaption:
        'INTERIOR SPREAD  ·  DUPLEX ALIGNED (FLIP ON LONG EDGE) & FOLD AT CENTER',
    },
  ];

  return (
    <>
      {pages.map((page, pageIndex) => (
        <div
          key={`${paper.id}-${page.pageNumber}`}
          className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
        >
          <svg
            ref={(el) => onRegisterSvg(pageIndex, el)}
            xmlns="http://www.w3.org/2000/svg"
            width={widthPt}
            height={heightPt}
            viewBox={`0 0 ${widthPt} ${heightPt}`}
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-auto block"
            role="img"
            aria-label={page.ariaLabel}
          >
            {/* Clean white full-sheet backdrop */}
            <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.sheetBg} />

            {/* Quiet sheet-level spread guide outside trimmed card area */}
            <text
              x={centerX}
              y={headerLabelY}
              fill={palette.mutedFill}
              fontFamily={palette.metaFont}
              fontSize={7.2}
              fontWeight={400}
              letterSpacing={0.6}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {page.topCaption}
            </text>

            {/* PAGE 1: Exterior Spread (Back Cover + Front Cover) */}
            {page.pageNumber === 1 ? (
              <g>
                {/* Back Cover (Left Panel) */}
                <rect
                  x={leftCardX}
                  y={spreadY}
                  width={panelW}
                  height={cardH}
                  fill={palette.cardBg}
                />
                <MiniBotanicalFlourish
                  cx={leftCardX + panelW / 2}
                  cy={spreadY + cardH * 0.72}
                  scale={0.54}
                  palette={palette}
                />
                <text
                  x={leftCardX + panelW / 2}
                  y={spreadY + cardH * 0.72 + 24}
                  fill={palette.mutedFill}
                  fontFamily={palette.bodyFont}
                  fontSize={7.5}
                  fontStyle="italic"
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  Handmade with love
                </text>

                {/* Front Cover (Right Panel) */}
                <CardFrontPanel
                  x={rightCardX}
                  y={spreadY}
                  w={panelW}
                  h={cardH}
                  headline={headline}
                  recipient={recipient}
                  palette={palette}
                  sprigScale={sprigScale}
                />

                {/* Subtle Trim & Center Fold Guides */}
                {showGuides ? (
                  <g>
                    <CropMarks
                      x={spreadX}
                      y={spreadY}
                      w={usableW}
                      h={cardH}
                      stroke={palette.guideStroke}
                    />
                    <line
                      x1={centerX}
                      y1={spreadY - 12}
                      x2={centerX}
                      y2={spreadY - 3.5}
                      stroke={palette.guideStroke}
                      strokeWidth={0.55}
                    />
                    <line
                      x1={centerX}
                      y1={spreadY + cardH + 3.5}
                      x2={centerX}
                      y2={spreadY + cardH + 12}
                      stroke={palette.guideStroke}
                      strokeWidth={0.55}
                    />
                    <line
                      x1={centerX}
                      y1={spreadY}
                      x2={centerX}
                      y2={spreadY + cardH}
                      stroke={palette.guideStroke}
                      strokeWidth={0.6}
                      strokeDasharray="4 4"
                    />
                    <text
                      x={centerX}
                      y={spreadY - 16}
                      fill={palette.mutedFill}
                      fontFamily={palette.metaFont}
                      fontSize={6.5}
                      letterSpacing={0.5}
                      textAnchor="middle"
                      dominantBaseline="alphabetic"
                    >
                      FOLD
                    </text>
                  </g>
                ) : null}
              </g>
            ) : (
              /* PAGE 2: Interior Spread (Inside Left + Personalized Message Right) */
              <g>
                <rect
                  x={leftCardX}
                  y={spreadY}
                  width={panelW}
                  height={cardH}
                  fill={palette.cardBg}
                />
                <CornerBotanicalAccent
                  x={leftCardX + 24}
                  y={spreadY + cardH - 22}
                  scale={0.5}
                  palette={palette}
                />

                <CardMessagePanel
                  x={rightCardX}
                  y={spreadY}
                  w={panelW}
                  h={cardH}
                  recipient={recipient}
                  insideMessage={insideMessage}
                  sender={sender}
                  showWritingLines={showWritingLines}
                  palette={palette}
                />

                {showGuides ? (
                  <g>
                    <CropMarks
                      x={spreadX}
                      y={spreadY}
                      w={usableW}
                      h={cardH}
                      stroke={palette.guideStroke}
                    />
                    <line
                      x1={centerX}
                      y1={spreadY - 12}
                      x2={centerX}
                      y2={spreadY - 3.5}
                      stroke={palette.guideStroke}
                      strokeWidth={0.55}
                    />
                    <line
                      x1={centerX}
                      y1={spreadY + cardH + 3.5}
                      x2={centerX}
                      y2={spreadY + cardH + 12}
                      stroke={palette.guideStroke}
                      strokeWidth={0.55}
                    />
                    <line
                      x1={centerX}
                      y1={spreadY}
                      x2={centerX}
                      y2={spreadY + cardH}
                      stroke={palette.guideStroke}
                      strokeWidth={0.6}
                      strokeDasharray="4 4"
                    />
                  </g>
                ) : null}
              </g>
            )}

            {/* Sheet Footer Metadata & Conditional Centered Watermark (Free tier + Free theme ONLY) */}
            <text
              x={marginPt}
              y={footerY}
              fill={palette.mutedFill}
              fontFamily={palette.metaFont}
              fontSize={7.5}
              textAnchor="start"
              dominantBaseline="alphabetic"
            >
              {`${paper.shortLabel} · ${cardDimSummary}`}
            </text>

            {showFreeWatermark ? (
              <text
                x={centerX}
                y={footerY}
                fill="#999999"
                fontFamily={palette.metaFont}
                fontSize={7.8}
                fontWeight={400}
                letterSpacing={0.4}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                PrintReadyTool.com
              </text>
            ) : null}

            <text
              x={widthPt - marginPt}
              y={footerY}
              fill={palette.mutedFill}
              fontFamily={palette.metaFont}
              fontSize={7.5}
              fontWeight={600}
              textAnchor="end"
              dominantBaseline="alphabetic"
            >
              {`Page ${page.pageNumber} of ${pages.length}`}
            </text>
          </svg>
        </div>
      ))}
    </>
  );
}
