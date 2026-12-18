import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp} from '../kit';
import {theme} from '../theme';
import type {Palette} from '../theme';
import type {TerminalScene as TerminalSceneType} from '../types';

const GREEN = '#6CFF8E';
const GREEN_BRIGHT = '#C8FFD6';
const GREEN_DIM = '#2F9B55';
const GREEN_DARK = '#0B3A1E';

/**
 * Code-drawn CRT terminal. The title and lines are typed character by
 * character; an optional Morse strip pulses dots and dashes in sequence.
 * Pair it with look: "crt" for the full monochrome green monitor treatment.
 */
export const TerminalScene: React.FC<{scene: TerminalSceneType; palette: Palette}> = ({scene, palette}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const cfg = scene.config;
  const prompt = cfg.prompt ?? '> ';
  const charSeconds = cfg.charSeconds ?? 0.045;
  const lineGap = cfg.lineGap ?? 0.4;
  const typeColor = scene.look === 'crt' ? GREEN : palette.accent;

  // Title typing starts right away; lines follow one after another.
  const title = cfg.title ?? '';
  const titleChars = Math.floor(t / (charSeconds * 1.15));
  const titleDoneAt = title.length * charSeconds * 1.15 + 0.25;

  let cursor = titleDoneAt;
  const lines = cfg.lines.map((line) => {
    const start = cursor;
    const dur = line.length * charSeconds;
    cursor = start + dur + lineGap;
    return {text: line, start, dur, end: cursor};
  });
  const allDoneAt = cursor;

  // Show the last lines that fit the screen if there are many.
  const maxLines = 9;
  const visible = lines.slice(Math.max(0, lines.length - maxLines));

  const morse = cfg.morse ?? '';
  const morseItems = morse.split(' ').flatMap((group, gi) =>
    group.split('').map((ch) => ({ch, group: gi})),
  ).filter((m) => m.ch === '.' || m.ch === '-');
  const morseStep = 0.24;
  const morseStart = allDoneAt + 0.2;
  const morseIndex = Math.floor((t - morseStart) / morseStep);
  const morseOn = t >= morseStart;

  const blinkOn = Math.floor(t * 2.4) % 2 === 0;
  const linesTop = 528;

  return (
    <AbsoluteFill style={{background: '#010603', overflow: 'hidden'}}>
      {/* terminal chassis */}
      <div
        style={{
          position: 'absolute',
          left: 34,
          right: 34,
          top: 236,
          bottom: 150,
          borderRadius: 28,
          background: 'linear-gradient(180deg, #04150B 0%, #020C06 100%)',
          border: `3px solid ${GREEN_DIM}`,
          boxShadow: `0 0 0 10px #020604, 0 0 70px ${typeColor}33, inset 0 0 90px rgba(0,0,0,0.65)`,
          overflow: 'hidden',
        }}
      >
        {/* header bar */}
        <div
          style={{
            height: 78,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 34px',
            borderBottom: `2px solid ${GREEN_DARK}`,
            background: 'rgba(40,220,110,0.08)',
            fontFamily: theme.fonts.mono,
            fontWeight: 700,
            fontSize: 27,
            letterSpacing: 3,
            color: typeColor,
          }}
        >
          <span style={{display: 'inline-flex', alignItems: 'center', gap: 14}}>
            <span
              style={{
                width: 16,
                height: 16,
                borderRadius: 8,
                background: typeColor,
                opacity: 0.55 + 0.45 * Math.abs(Math.sin(t * 4)),
                boxShadow: `0 0 18px ${typeColor}`,
              }}
            />
            {(cfg.kicker ?? 'MORSE-NET // TTY-01').toUpperCase()}
          </span>
          <span style={{color: GREEN_DIM, fontSize: 23}}>ONLINE</span>
        </div>

        {/* big typed title */}
        <div
          style={{
            padding: '30px 36px 0',
            fontFamily: theme.fonts.display,
            fontSize: title.length > 26 ? 62 : 78,
            lineHeight: 1.02,
            letterSpacing: 2,
            textTransform: 'uppercase',
            color: GREEN_BRIGHT,
            textShadow: `0 0 26px ${typeColor}88`,
            minHeight: 180,
          }}
        >
          {title.slice(0, Math.max(0, titleChars))}
          {titleChars < title.length + 6 && blinkOn ? (
            <span style={{display: 'inline-block', width: 34, height: 60, marginLeft: 8, background: typeColor, verticalAlign: 'middle'}} />
          ) : null}
        </div>

        {/* typed lines */}
        <div
          style={{
            position: 'absolute',
            left: 36,
            right: 30,
            top: linesTop,
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
          }}
        >
          {visible.map((line, i) => {
            if (t < line.start - 0.02) return null;
            const shown = Math.floor(clamp((t - line.start) / charSeconds, 0, line.text.length));
            const done = shown >= line.text.length;
            const isCurrent = t >= line.start && t < line.end;
            const highlight = line.text.startsWith('!');
            const text = highlight ? line.text.slice(1) : line.text;
            const shownText = text.slice(0, highlight ? Math.min(shown, text.length) : shown);
            return (
              <div
                key={i}
                style={{
                  fontFamily: theme.fonts.mono,
                  fontWeight: highlight ? 800 : 700,
                  fontSize: text.length > 34 ? 29 : 33,
                  lineHeight: 1.36,
                  letterSpacing: 0.4,
                  color: highlight ? GREEN_BRIGHT : typeColor,
                  textShadow: `0 0 16px ${typeColor}55`,
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                }}
              >
                <span style={{color: GREEN_DIM}}>{prompt}</span>
                {shownText}
                {isCurrent || (done && i === visible.length - 1 && !morseOn && blinkOn) ? (
                  <span style={{display: 'inline-block', width: 18, height: 32, marginLeft: 4, background: typeColor, verticalAlign: 'middle', opacity: blinkOn ? 1 : 0.25}} />
                ) : null}
              </div>
            );
          })}
        </div>

        {/* Morse strip or footer */}
        {morse ? (
          <div
            style={{
              position: 'absolute',
              left: 30,
              right: 30,
              bottom: 78,
              paddingTop: 26,
              borderTop: `2px dashed ${GREEN_DARK}`,
            }}
          >
            <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '26px 24px', minHeight: 110}}>
              {morseItems.map((m, i) => {
                const active = morseOn && i === morseIndex;
                const passed = morseOn && i < morseIndex;
                const pulse = active ? 0.75 + 0.25 * Math.abs(Math.sin((t - morseStart - i * morseStep) * 18)) : 0;
                return m.ch === '.' ? (
                  <span
                    key={i}
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 38,
                      background: active ? GREEN_BRIGHT : passed ? typeColor : GREEN_DARK,
                      boxShadow: active ? `0 0 ${30 + 30 * pulse}px ${typeColor}` : undefined,
                      transform: `scale(${active ? 1.22 : 1})`,
                      display: 'inline-block',
                    }}
                  />
                ) : (
                  <span
                    key={i}
                    style={{
                      width: 104,
                      height: 38,
                      borderRadius: 20,
                      background: active ? GREEN_BRIGHT : passed ? typeColor : GREEN_DARK,
                      boxShadow: active ? `0 0 ${30 + 30 * pulse}px ${typeColor}` : undefined,
                      transform: `scale(${active ? 1.12 : 1})`,
                      display: 'inline-block',
                    }}
                  />
                );
              })}
            </div>
            <div
              style={{
                marginTop: 22,
                textAlign: 'center',
                fontFamily: theme.fonts.mono,
                fontWeight: 700,
                fontSize: 28,
                letterSpacing: 3,
                color: GREEN_DIM,
                textTransform: 'uppercase',
              }}
            >
              {cfg.morseLabel ?? 'DOTS AND DASHES = ON AND OFF'}
            </div>
          </div>
        ) : (
          <div
            style={{
              position: 'absolute',
              left: 30,
              right: 30,
              bottom: 60,
              paddingTop: 22,
              borderTop: `2px dashed ${GREEN_DARK}`,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontFamily: theme.fonts.mono,
              fontWeight: 700,
              fontSize: 27,
              letterSpacing: 2,
              color: GREEN_DIM,
              textTransform: 'uppercase',
            }}
          >
            <span>{cfg.footer ?? 'NO CARRIER'}</span>
            <span style={{color: typeColor}}>{String(Math.max(0, Math.floor(t * 10) % 1000)).padStart(3, '0')} BAUD</span>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
