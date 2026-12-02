import { Highlight, themes, type Language } from "prism-react-renderer";
import { Indicator } from "@gem-org/gem-system";
import { useGemTheme } from "../hooks/useGemTheme.ts";

export type CodeLanguage =
  | "tsx"
  | "typescript"
  | "javascript"
  | "html"
  | "css"
  | "shell"
  | "json";

type CodeViewerProps = {
  code: string;
  language?: CodeLanguage;
};

const languageLabels: Record<CodeLanguage, string> = {
  tsx: "TSX",
  typescript: "TypeScript",
  javascript: "JavaScript",
  html: "HTML",
  css: "CSS",
  shell: "Shell",
  json: "JSON",
};

/** Map docs languages to Prism ids. */
const prismLanguage = (language: CodeLanguage): Language => {
  if (language === "html") return "markup";
  if (language === "shell") return "bash";
  return language;
};

export function CodeViewer({ code, language = "tsx" }: CodeViewerProps) {
  const theme = useGemTheme();
  const prismTheme = theme === "dark" ? themes.vsDark : themes.github;

  return (
    <Indicator
      block
      tone="primary"
      variant="flag"
      size="sm"
      radius="lg"
      placement="bottom-end"
      label={languageLabels[language]}
      textStyle="caption"
      icon={null}
      classNames={{ mark: "docs-code-viewer__badge" }}
    >
      <div className="docs-code-viewer">
        <Highlight
          theme={prismTheme}
          code={code.replace(/\n$/, "")}
          language={prismLanguage(language)}
        >
          {({ className, style, tokens, getLineProps, getTokenProps }) => (
            <pre
              className={`docs-code-viewer__pre ${className}`}
              style={{
                ...style,
                background: "transparent",
                backgroundColor: "transparent",
              }}
            >
              <code className="docs-code-viewer__code">
                {tokens.map((line, i) => (
                  <div key={i} {...getLineProps({ line })}>
                    {line.map((token, key) => (
                      <span key={key} {...getTokenProps({ token })} />
                    ))}
                  </div>
                ))}
              </code>
            </pre>
          )}
        </Highlight>
      </div>
    </Indicator>
  );
}
