import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebars: SidebarsConfig = {
  guides: [
    "index",
    {
      type: "category",
      label: "Installation",
      collapsed: false,
      items: ["install/requirements", "install/installation"],
    },
    {
      type: "category",
      label: "Usage",
      collapsed: false,
      items: [
        "usage/steps",
        "usage/random-events",
        "usage/preview",
        "usage/run-condition",
        "usage/controllers",
      ],
    },
    {
      type: "category",
      label: "YAML",
      items: [
        "yaml/index",
        "yaml/steps",
        "yaml/random-events",
        "yaml/actions",
        "yaml/run-condition",
        "yaml/managed-files",
      ],
    },
    {
      type: "category",
      label: "Reference",
      items: ["reference/cli", "reference/runtime", "reference/compatibility"],
    },
    {
      type: "category",
      label: "Development",
      items: ["development/index", "development/docs-site"],
    },
  ],
};

export default sidebars;
