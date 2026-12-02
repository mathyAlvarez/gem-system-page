import { useMemo } from "react";
import { Button, Select, type SelectValue } from "@gem-org/gem-system";
import { toggleTheme } from "@gem-org/gem-system/tokens";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { useProjectLocale } from "../context/ProjectLocaleContext.tsx";
import { resolveProduct } from "../data/products.ts";
import { versionsFor } from "../data/versions.ts";
import { useGemTheme } from "../hooks/useGemTheme.ts";
import { type SupportedLanguage } from "../locales/index.ts";
import { Moon, Sun } from "./ThemeIcons.tsx";

function languageLabel(
  code: string,
  t: (key: `language.${SupportedLanguage}`) => string,
  description?: string,
) {
  if (code === "es" || code === "en") {
    const labeled = t(`language.${code}`);
    if (labeled && labeled !== `language.${code}`) return labeled;
  }
  if (description) return `${code.toUpperCase()} — ${description}`;
  return code.toUpperCase();
}

export function LanguageSelect() {
  const { t } = useTranslation();
  const { languages, locale, setLocale, loadingLanguages } = useProjectLocale();

  const options = useMemo(
    () =>
      languages.map((item) => ({
        value: item.language,
        label: languageLabel(item.language, t, item.description),
      })),
    [languages, t],
  );

  const handleChange = (value: SelectValue) => {
    if (typeof value === "string") setLocale(value);
  };

  return (
    <Select
      aria-label={t("language.label")}
      size="sm"
      options={options}
      value={locale ?? undefined}
      onChange={handleChange}
      searchable={false}
      isDisabled={loadingLanguages && options.length === 0}
      isLoading={loadingLanguages && options.length === 0}
      wrapperClassName="docs-navbar__language"
    />
  );
}

/** Version select for the active product zone. Hidden on the ecosystem home. */
export function VersionSelect() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const product = resolveProduct(pathname);
  if (!product) return null;

  const { currentId, versions } = versionsFor(product);
  const options = versions.map((version) => ({ value: version.id, label: version.label }));

  const handleChange = (value: SelectValue) => {
    const target = versions.find((version) => version.id === value);
    if (!target || target.id === currentId || !target.url) return;
    const { pathname: path, search, hash } = window.location;
    window.location.href = `${target.url}${path}${search}${hash}`;
  };

  return (
    <Select
      key={product}
      aria-label={t("version.label")}
      size="sm"
      options={options}
      value={currentId}
      onChange={handleChange}
      searchable={false}
      wrapperClassName="docs-navbar__version"
    />
  );
}

export function ThemeToggle() {
  const { t } = useTranslation();
  const theme = useGemTheme();
  const isDark = theme === "dark";

  return (
    <Button
      variant="secondary"
      size="sm"
      leftIcon={isDark ? <Moon size="sm" /> : <Sun size="sm" />}
      aria-label={isDark ? t("theme.toLight") : t("theme.toDark")}
      onClick={() => toggleTheme()}
    >
      {t("theme.label")}
    </Button>
  );
}
