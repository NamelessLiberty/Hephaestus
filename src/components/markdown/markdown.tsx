"use client";

import * as React from "react";
import ReactMarkdown from "react-markdown";
import type {
  Components,
  Options as ReactMarkdownOptions,
} from "react-markdown";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";
import { CodeBlock } from "../code-block/code-block";
import { CodeBlockActions } from "../code-block/code-block-actions";
import { CodeBlockContent } from "../code-block/code-block-content";
import { CodeBlockCopyButton } from "../code-block/code-block-copy-button";
import { CodeBlockHeader } from "../code-block/code-block-header";
import { CodeBlockTitle } from "../code-block/code-block-title";
import { Separator } from "../separator/separator";

/**
 * Supported size presets for {@link Markdown}.
 */
export type MarkdownSize = "xs" | "s" | "m" | "l";

/**
 * Supported visual variants for {@link Markdown}.
 */
export type MarkdownVariant = "default" | "muted";

/**
 * Class-variance-authority definition for {@link Markdown}.
 */
export const markdownVariants = cva(
  [
    "min-w-0 break-words leading-relaxed",
    "[&>*:first-child]:mt-0 [&>*:last-child]:mb-0",
  ].join(" "),
  {
    variants: {
      variant: {
        default: "text-(--foreground)",
        muted: "text-(--foreground)/80",
      },
      size: {
        xs: "text-xs",
        s: "text-sm",
        m: "text-base",
        l: "text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "s",
    },
  },
);

/**
 * Props accepted by {@link Markdown}.
 */
export type MarkdownProps = Omit<
  React.ComponentPropsWithoutRef<"div">,
  "children"
> &
  VariantProps<typeof markdownVariants> & {
    /** Markdown source string to render. */
    content?: string | null;
    /** Markdown source string passed as children (alternative to `content`). */
    children?: string | null;
    /** Fallback content rendered when the markdown source is empty or whitespace-only. */
    emptyText?: React.ReactNode;
    /** Visual text tone. Defaults to `"default"`. */
    variant?: MarkdownVariant;
    /** Base typography size preset. Defaults to `"s"`. */
    size?: MarkdownSize;
    /** Converts single line breaks into `<br>` elements via `remark-breaks`. Defaults to `true`. */
    breaks?: boolean;
    /** Preserves consecutive spaces inside text blocks. Defaults to `false`. */
    preserveSpaces?: boolean;
    /** Custom `react-markdown` element overrides merged on top of the default Hephaestus renderers. */
    components?: Components;
    /** Additional `remark` plugins appended after the built-in plugins. */
    remarkPlugins?: ReactMarkdownOptions["remarkPlugins"];
    /** Additional `rehype` plugins. */
    rehypePlugins?: ReactMarkdownOptions["rehypePlugins"];
  };

function isExternalHref(href?: string): boolean {
  if (!href) return false;
  return /^https?:\/\//i.test(href);
}

function extractTextContent(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractTextContent).join("");
  }
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractTextContent(node.props.children);
  }
  return "";
}

function createHeadingComponents(): Partial<Components> {
  return {
    h1: ({ className, ...props }) => (
      <h1
        data-slot="markdown-h1"
        className={cn(
          "mt-6 mb-3 pb-1.5 leading-tight font-bold tracking-tight border-b border-(--border) font-heading text-[1.65em] text-(--foreground)",
          className,
        )}
        {...props}
      />
    ),
    h2: ({ className, ...props }) => (
      <h2
        data-slot="markdown-h2"
        className={cn(
          "mt-5 mb-2.5 pb-1 leading-snug font-semibold tracking-tight border-b border-(--border)/60 font-heading text-[1.35em] text-(--foreground)",
          className,
        )}
        {...props}
      />
    ),
    h3: ({ className, ...props }) => (
      <h3
        data-slot="markdown-h3"
        className={cn(
          "mt-4 mb-2 leading-snug font-semibold font-heading text-[1.15em] text-(--foreground)",
          className,
        )}
        {...props}
      />
    ),
    h4: ({ className, ...props }) => (
      <h4
        data-slot="markdown-h4"
        className={cn(
          "mt-3.5 mb-1.5 leading-snug font-semibold font-heading text-[1.05em] text-(--foreground)",
          className,
        )}
        {...props}
      />
    ),
    h5: ({ className, ...props }) => (
      <h5
        data-slot="markdown-h5"
        className={cn(
          "mt-3 mb-1 leading-snug font-semibold text-[0.95em] text-(--foreground)",
          className,
        )}
        {...props}
      />
    ),
    h6: ({ className, ...props }) => (
      <h6
        data-slot="markdown-h6"
        className={cn(
          "mt-3 mb-1 leading-snug font-semibold text-[0.9em] text-(--color-grey-vibrant)",
          className,
        )}
        {...props}
      />
    ),
  };
}

function createCodeComponents(size: MarkdownSize): Partial<Components> {
  const codeBlockSize = size === "xs" || size === "s" ? "s" : "m";

  return {
    pre: ({ children }) => {
      const childArray = React.Children.toArray(children);
      const codeElement = childArray[0];

      if (
        React.isValidElement<{
          className?: string;
          children?: React.ReactNode;
        }>(codeElement)
      ) {
        const className = codeElement.props.className ?? "";
        const match = /language-([\w-]+)/.exec(className);
        const language = match?.[1] ?? "text";
        const rawCode = extractTextContent(codeElement.props.children).replace(
          /\n$/,
          "",
        );

        return (
          <CodeBlock
            data-slot="markdown-code-block"
            size={codeBlockSize}
            className="my-3"
          >
            <CodeBlockHeader>
              <CodeBlockTitle>
                <span className="font-mono uppercase">{language}</span>
              </CodeBlockTitle>
              <CodeBlockActions>
                <CodeBlockCopyButton value={rawCode} />
              </CodeBlockActions>
            </CodeBlockHeader>
            <CodeBlockContent code={rawCode} language={language} />
          </CodeBlock>
        );
      }

      return (
        <pre
          data-slot="markdown-pre"
          className="my-3 p-3 overflow-x-auto rounded-(--radius-md) border border-(--border) bg-(--surface) font-mono text-[0.9em]"
        >
          {children}
        </pre>
      );
    },
    code: ({ className, children, ...props }) => {
      const isBlockCode =
        typeof className === "string" && /\blanguage-/.test(className);
      if (isBlockCode) {
        return (
          <code className={cn("font-mono", className)} {...props}>
            {children}
          </code>
        );
      }

      return (
        <code
          data-slot="markdown-inline-code"
          className={cn(
            "px-1.5 py-0.5 rounded-(--radius-sm) border border-(--border)/60 bg-(--accent) font-mono text-[0.875em] text-(--foreground)",
            className,
          )}
          {...props}
        >
          {children}
        </code>
      );
    },
  };
}

function createTableComponents(): Partial<Components> {
  return {
    table: ({ className, ...props }) => (
      <div
        data-slot="markdown-table-wrapper"
        className="my-3 w-full overflow-x-auto rounded-(--radius-md) border border-(--border)"
      >
        <table
          data-slot="markdown-table"
          className={cn(
            "w-full border-collapse text-start text-[0.92em]",
            className,
          )}
          {...props}
        />
      </div>
    ),
    thead: ({ className, ...props }) => (
      <thead
        data-slot="markdown-thead"
        className={cn(
          "border-b border-(--border) bg-(--accent)/60 text-(--foreground)",
          className,
        )}
        {...props}
      />
    ),
    tbody: ({ className, ...props }) => (
      <tbody
        data-slot="markdown-tbody"
        className={cn("divide-y divide-(--border)/60", className)}
        {...props}
      />
    ),
    tr: ({ className, ...props }) => (
      <tr
        data-slot="markdown-tr"
        className={cn("transition-colors hover:bg-(--accent)/30", className)}
        {...props}
      />
    ),
    th: ({ className, ...props }) => (
      <th
        data-slot="markdown-th"
        className={cn("px-3 py-2 font-semibold text-start", className)}
        {...props}
      />
    ),
    td: ({ className, ...props }) => (
      <td
        data-slot="markdown-td"
        className={cn("px-3 py-2 align-top", className)}
        {...props}
      />
    ),
  };
}

function createInlineAndBlockComponents(): Partial<Components> {
  return {
    p: ({ className, ...props }) => (
      <p
        data-slot="markdown-p"
        className={cn("my-2.5 leading-relaxed", className)}
        {...props}
      />
    ),
    a: ({ className, href, children, ...props }) => {
      const external = isExternalHref(href);
      return (
        <a
          data-slot="markdown-a"
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className={cn(
            "font-medium text-(--color-primary-vibrant) underline decoration-(--color-primary-vibrant)/40 underline-offset-4 transition-colors hover:decoration-(--color-primary-vibrant)",
            className,
          )}
          {...props}
        >
          {children}
        </a>
      );
    },
    strong: ({ className, ...props }) => (
      <strong
        data-slot="markdown-strong"
        className={cn("font-semibold text-(--foreground)", className)}
        {...props}
      />
    ),
    em: ({ className, ...props }) => (
      <em
        data-slot="markdown-em"
        className={cn("italic", className)}
        {...props}
      />
    ),
    del: ({ className, ...props }) => (
      <del
        data-slot="markdown-del"
        className={cn("text-(--color-grey-vibrant) line-through", className)}
        {...props}
      />
    ),
    blockquote: ({ className, ...props }) => (
      <blockquote
        data-slot="markdown-blockquote"
        className={cn(
          "my-3 px-3.5 py-2 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 rounded-e-(--radius-sm) border-s-2 border-(--color-primary-vibrant)/60 bg-(--accent)/40 text-(--foreground)/85",
          className,
        )}
        {...props}
      />
    ),
    ul: ({ className, ...props }) => (
      <ul
        data-slot="markdown-ul"
        className={cn(
          "my-2.5 space-y-1 ps-5 [&>li:has(>input[type=checkbox])]:-ms-5 list-disc [&>li:has(>input[type=checkbox])]:list-none",
          className,
        )}
        {...props}
      />
    ),
    ol: ({ className, ...props }) => (
      <ol
        data-slot="markdown-ol"
        className={cn("my-2.5 space-y-1 ps-5 list-decimal", className)}
        {...props}
      />
    ),
    li: ({ className, ...props }) => (
      <li
        data-slot="markdown-li"
        className={cn("leading-relaxed [&>p]:my-1", className)}
        {...props}
      />
    ),
    input: ({ className, type, checked, ...props }) => {
      if (type === "checkbox") {
        return (
          <input
            data-slot="markdown-checkbox"
            type="checkbox"
            checked={Boolean(checked)}
            disabled
            readOnly
            className={cn(
              "me-2 size-3.5 rounded-xs inline-block translate-y-[2px] border border-(--border) accent-(--color-primary-vibrant)",
              className,
            )}
            {...props}
          />
        );
      }
      return <input type={type} className={className} {...props} />;
    },
    hr: () => <Separator data-slot="markdown-hr" spacing="md" />,
    img: ({ className, alt, ...props }) => (
      <img
        data-slot="markdown-img"
        alt={alt ?? ""}
        loading="lazy"
        className={cn(
          "my-3 max-w-full rounded-(--radius-md) border border-(--border) object-contain",
          className,
        )}
        {...props}
      />
    ),
    sup: ({ className, ...props }) => (
      <sup
        data-slot="markdown-sup"
        className={cn("text-[0.75em] leading-none", className)}
        {...props}
      />
    ),
    sub: ({ className, ...props }) => (
      <sub
        data-slot="markdown-sub"
        className={cn("text-[0.75em] leading-none", className)}
        {...props}
      />
    ),
  };
}

function createDefaultComponents(size: MarkdownSize): Components {
  return {
    ...createHeadingComponents(),
    ...createInlineAndBlockComponents(),
    ...createCodeComponents(size),
    ...createTableComponents(),
  };
}

/**
 * Full-featured, theme-aware Markdown renderer supporting CommonMark, GitHub Flavored Markdown (tables,
 * task lists, strikethrough, footnotes, autolinks), Shiki-highlighted code blocks, and optional line breaks.
 */
export function Markdown({
  content,
  children,
  emptyText,
  variant = "default",
  size = "s",
  breaks = true,
  preserveSpaces = false,
  components,
  remarkPlugins,
  rehypePlugins,
  className,
  ...props
}: MarkdownProps) {
  const source = content ?? children ?? "";

  const mergedComponents = React.useMemo<Components>(
    () => ({
      ...createDefaultComponents(size),
      ...components,
    }),
    [size, components],
  );

  const activeRemarkPlugins = React.useMemo<
    NonNullable<ReactMarkdownOptions["remarkPlugins"]>
  >(() => {
    const plugins: NonNullable<ReactMarkdownOptions["remarkPlugins"]> = [
      remarkGfm,
    ];
    if (breaks) {
      plugins.push(remarkBreaks);
    }
    if (remarkPlugins) {
      plugins.push(...remarkPlugins);
    }
    return plugins;
  }, [breaks, remarkPlugins]);

  if (!source.trim()) {
    if (!emptyText) {
      return null;
    }

    return (
      <div
        data-slot="markdown"
        data-empty="true"
        data-variant={variant}
        data-size={size}
        className={cn(
          markdownVariants({ variant, size }),
          "text-(--color-grey-vibrant)",
          className,
        )}
        {...props}
      >
        {emptyText}
      </div>
    );
  }

  return (
    <div
      data-slot="markdown"
      data-variant={variant}
      data-size={size}
      className={cn(
        markdownVariants({ variant, size }),
        preserveSpaces && "whitespace-pre-wrap",
        className,
      )}
      {...props}
    >
      <ReactMarkdown
        remarkPlugins={activeRemarkPlugins}
        rehypePlugins={rehypePlugins}
        components={mergedComponents}
      >
        {source}
      </ReactMarkdown>
    </div>
  );
}
