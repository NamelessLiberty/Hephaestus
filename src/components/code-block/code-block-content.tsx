"use client";

import * as React from "react";
import type { BundledLanguage, BundledTheme, ThemedToken } from "shiki";

import { cn } from "../../lib/utils";
import { CodeBlockLine } from "./code-block-line";
import type { CodeBlockLineVariant } from "./code-block-line";

const DEFAULT_LIGHT_THEME: BundledTheme = "github-light-default";
const DEFAULT_DARK_THEME: BundledTheme = "github-dark-default";

/**
 * Dual-theme Shiki configuration for {@link CodeBlockContent}.
 */
export type CodeBlockThemes = {
  /** Shiki theme used when the active Hephaestus theme is `light`. */
  light: BundledTheme;
  /** Shiki theme used when the active Hephaestus theme is `dark` or `amoled`. */
  dark: BundledTheme;
};

/**
 * Props accepted by {@link CodeBlockContent}.
 */
export type CodeBlockContentProps = React.ComponentPropsWithoutRef<"pre"> & {
  /** Source code string to highlight via Shiki (alternative to passing string `children`). */
  code?: string;
  /** Shiki language identifier (e.g. `"tsx"`, `"typescript"`, `"json"`, `"bash"`). Defaults to `"text"`. */
  language?: BundledLanguage | (string & {});
  /** Optional single Shiki theme override. */
  theme?: BundledTheme;
  /** Dual light/dark Shiki themes. Defaults to `github-light-default` and `github-dark-default`. */
  themes?: CodeBlockThemes;
  /** Wraps long lines instead of horizontal scrolling. Defaults to `false`. */
  wrap?: boolean;
  /** Displays CSS counter line numbers in the start gutter. Defaults to `false`. */
  lineNumbers?: boolean;
  /** Starting line number when `lineNumbers` is enabled. Defaults to `1`. */
  startLine?: number;
  /** One-based line numbers rendered with the `"highlighted"` variant. */
  highlightedLines?: number[];
  /** One-based line numbers rendered with the `"added"` diff variant. */
  addedLines?: number[];
  /** One-based line numbers rendered with the `"removed"` diff variant. */
  removedLines?: number[];
};

function getLineVariant(
  lineNumber: number,
  added?: number[],
  removed?: number[],
  highlighted?: number[],
): CodeBlockLineVariant {
  if (added?.includes(lineNumber)) {
    return "added";
  }
  if (removed?.includes(lineNumber)) {
    return "removed";
  }
  if (highlighted?.includes(lineNumber)) {
    return "highlighted";
  }
  return "default";
}

function useShikiTokens(
  source: string | null,
  language: string,
  theme?: BundledTheme,
  themes?: CodeBlockThemes,
): ThemedToken[][] | null {
  const [tokens, setTokens] = React.useState<ThemedToken[][] | null>(null);
  const lightTheme = themes?.light ?? DEFAULT_LIGHT_THEME;
  const darkTheme = themes?.dark ?? DEFAULT_DARK_THEME;

  React.useEffect(() => {
    if (
      source === null ||
      language === "text" ||
      language === "plaintext" ||
      language === ""
    ) {
      setTokens(null);
      return;
    }

    let cancelled = false;
    const cleanSource = source.replace(/\n$/, "");

    const run = async () => {
      try {
        const { codeToTokens } = await import("shiki");
        const result =
          theme !== undefined
            ? await codeToTokens(cleanSource, {
                lang: language as BundledLanguage,
                theme,
              })
            : await codeToTokens(cleanSource, {
                lang: language as BundledLanguage,
                themes: { light: lightTheme, dark: darkTheme },
                defaultColor: false,
              });

        if (!cancelled) {
          setTokens(result.tokens);
        }
      } catch {
        if (!cancelled) {
          setTokens(null);
        }
      }
    };

    void run();

    return () => {
      cancelled = true;
    };
  }, [source, language, theme, lightTheme, darkTheme]);

  return tokens;
}

function renderTokenLines(
  tokens: ThemedToken[][],
  startLine: number,
  addedLines?: number[],
  removedLines?: number[],
  highlightedLines?: number[],
) {
  return tokens.map((lineTokens, index) => {
    const lineNumber = startLine + index;
    const variant = getLineVariant(
      lineNumber,
      addedLines,
      removedLines,
      highlightedLines,
    );
    return (
      <CodeBlockLine key={lineNumber} variant={variant}>
        {lineTokens.map((token, tokenIdx) => (
          <span
            key={tokenIdx}
            style={
              (token.htmlStyle as React.CSSProperties | undefined) ??
              (token.color !== undefined ? { color: token.color } : undefined)
            }
          >
            {token.content}
          </span>
        ))}
      </CodeBlockLine>
    );
  });
}

function renderPlainLines(
  source: string,
  startLine: number,
  addedLines?: number[],
  removedLines?: number[],
  highlightedLines?: number[],
) {
  return source
    .replace(/\n$/, "")
    .split("\n")
    .map((line, index) => {
      const lineNumber = startLine + index;
      const variant = getLineVariant(
        lineNumber,
        addedLines,
        removedLines,
        highlightedLines,
      );
      return (
        <CodeBlockLine key={lineNumber} variant={variant}>
          {line}
        </CodeBlockLine>
      );
    });
}

/**
 * Scrollable `<pre>`/`<code>` body for {@link CodeBlock} with async Shiki syntax highlighting, line numbers, and diff lines.
 */
export function CodeBlockContent({
  className,
  children,
  code,
  language = "text",
  theme,
  themes,
  style,
  wrap = false,
  lineNumbers = false,
  startLine = 1,
  highlightedLines,
  addedLines,
  removedLines,
  ...props
}: CodeBlockContentProps) {
  const sourceText =
    code !== undefined ? code : typeof children === "string" ? children : null;

  const tokens = useShikiTokens(sourceText, language, theme, themes);

  const renderedBody = React.useMemo(() => {
    if (sourceText === null) {
      return children;
    }
    if (tokens !== null) {
      return renderTokenLines(
        tokens,
        startLine,
        addedLines,
        removedLines,
        highlightedLines,
      );
    }
    return renderPlainLines(
      sourceText,
      startLine,
      addedLines,
      removedLines,
      highlightedLines,
    );
  }, [
    sourceText,
    children,
    tokens,
    startLine,
    addedLines,
    removedLines,
    highlightedLines,
  ]);

  return (
    <pre
      data-slot="code-block-content"
      data-language={language}
      data-wrap={wrap ? "true" : undefined}
      data-numbered={lineNumbers ? "true" : undefined}
      dir="ltr"
      tabIndex={0}
      style={{ counterReset: `line ${startLine - 1}`, ...style }}
      className={cn(
        "min-h-0 min-w-0 px-4 py-3.5 leading-relaxed overflow-auto text-start font-mono outline-none",
        "group-data-[size=s]/code-block:px-3 group-data-[size=s]/code-block:py-2.5",
        "data-wrap:wrap-break-word data-wrap:whitespace-pre-wrap",
        className,
      )}
      {...props}
    >
      <code
        data-slot="code-block-code"
        className="in-data-wrap:min-w-0 grid min-h-lh min-w-max content-start in-data-numbered:grid-cols-[auto_1fr]"
      >
        {renderedBody}
      </code>
    </pre>
  );
}
