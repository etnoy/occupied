import type { Config, LoadContext, Plugin } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";
import type { PrismTheme } from "prism-react-renderer";

const siteUrl =
  process.env.DOCS_SITE_URL ?? "https://occupied-docs.jogenfors.workers.dev";

const codeTheme: PrismTheme = {
  plain: { color: "#e1e1e1", backgroundColor: "#1c1c1c" },
  styles: [
    {
      types: ["comment", "prolog", "doctype", "cdata"],
      style: { color: "#8a8a8a", fontStyle: "italic" },
    },
    { types: ["punctuation", "operator"], style: { color: "#a8a8a8" } },
    {
      types: ["property", "tag", "atrule", "keyword", "selector"],
      style: { color: "#6fc8f5" },
    },
    {
      types: ["string", "char", "attr-value", "inserted", "builtin"],
      style: { color: "#f2c45a" },
    },
    {
      types: ["number", "boolean", "constant", "symbol"],
      style: { color: "#f59e6b" },
    },
    {
      types: ["function", "class-name", "attr-name"],
      style: { color: "#9fd88f" },
    },
  ],
};

function generatedFilesAsAutoModules({
  generatedFilesDir,
}: LoadContext): Plugin {
  return {
    name: "generated-files-as-auto-modules",
    configureWebpack() {
      return {
        module: {
          rules: [
            {
              test: /\.js$/,
              include: generatedFilesDir,
              type: "javascript/auto",
            },
          ],
        },
      };
    },
  };
}

const config: Config = {
  title: "Occupied",
  tagline: "Occupancy simulation for Home Assistant",
  favicon: "img/icon.svg",
  url: siteUrl,
  baseUrl: "/",
  organizationName: "etnoy",
  projectName: "occupied",
  trailingSlash: false,
  onBrokenLinks: "throw",
  onBrokenAnchors: "throw",
  markdown: { hooks: { onBrokenMarkdownLinks: "throw" } },
  i18n: { defaultLocale: "en", locales: ["en"] },
  plugins: [generatedFilesAsAutoModules],
  presets: [
    [
      "@docusaurus/preset-classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          routeBasePath: "/",
          showLastUpdateTime: true,
          editUrl: "https://github.com/etnoy/occupied/tree/main/docs/",
        },
        blog: false,
        theme: { customCss: "./src/css/custom.css" },
      } satisfies Preset.Options,
    ],
  ],
  themeConfig: {
    colorMode: {
      defaultMode: "dark",
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "Occupied",
      logo: { alt: "", src: "img/icon.svg" },
      items: [
        {
          href: "https://github.com/etnoy/occupied",
          label: "GitHub",
          position: "right",
        },
      ],
    },
    footer: {
      copyright:
        "Occupied is free software under the GNU Affero General Public License v3.0.",
    },
    prism: {
      additionalLanguages: ["bash", "yaml"],
      theme: codeTheme,
      darkTheme: codeTheme,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
