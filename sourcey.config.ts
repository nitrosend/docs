import { defineConfig, markdown, mcp, openapi } from "sourcey";

export default defineConfig({
  name: "Nitrosend",
  siteUrl: "https://docs.nitrosend.com",
  publicDir: "public",
  prettyUrls: "strip",
  theme: {
    colors: {
      primary: "#FF4D00",
      light: "#FF6B2C",
      dark: "#CC3D00",
    },
  },
  logo: {
    light: "./logo/light.png",
    dark: "./logo/dark.png",
    href: "https://nitrosend.com",
  },
  favicon: "./favicon.svg",
  repo: "https://github.com/nitrosend/docs",
  editBranch: "main",
  search: {
    featured: ["introduction", "quickstart", "authentication"],
  },
  navigation: {
    tabs: [
      {
        tab: "Documentation",
        slug: "",
        source: markdown({
          groups: [
            {
              group: "Getting Started",
              pages: ["introduction", "quickstart", "agent-onboarding", "authentication", "pricing", "faq"],
            },
            {
              group: "MCP Integrations",
              pages: [
                "integrations/overview",
                "integrations/claude-desktop",
                "integrations/claude-cowork",
                "integrations/claude-code",
                "integrations/cursor",
                "integrations/chatgpt",
                "integrations/codex",
                "integrations/gemini",
                "integrations/antigravity",
                "integrations/vscode",
                "integrations/microsoft-copilot",
                "integrations/windsurf",
                "integrations/zed",
                "integrations/v0",
                "integrations/mcp-brand-kit-memory",
              ],
            },
            {
              group: "API Integrations",
              pages: ["integrations/rest-api", "integrations/events-api", "integrations/webhooks", "integrations/api-reference", { page: "cli/overview", tab: "cli" }, "integrations/vercel-ai-sdk", "integrations/vercel-marketplace", "integrations/stripe-projects", "integrations/aws-marketplace"],
            },
            {
              group: "Email Providers",
              pages: [
                "integrations/email-providers",
                "integrations/sendgrid",
                "integrations/postmark",
                "integrations/resend",
                "integrations/mailgun",
                "integrations/ses",
              ],
            },
            {
              group: "Data & Commerce",
              pages: [
                "integrations/providers",
                "integrations/mailchimp",
                "integrations/attio",
                "integrations/hubspot",
                "integrations/shopify",
                "integrations/stripe",
              ],
            },
            {
              group: "Guides",
              pages: [
                "guides/agent-payments",
                "guides/mcp-examples",
                "guides/sending-emails",
                "guides/sending-domains",
                "guides/microsoft-delivery",
                "guides/managing-contacts",
                "guides/verifying-your-list",
                "guides/website-signup-forms",
                "guides/building-flows",
                "guides/creating-campaigns",
                "guides/images-and-gifs",
                "guides/agent-inbox",
                "guides/inbox-coexist",
                "guides/inbox-storage",
                "guides/outreach",
              ],
            },
            {
              group: "Concepts",
              pages: [
                "concepts/glossary",
                "concepts/dashboard-urls",
                "concepts/payment-lifecycle",
                "concepts/contacts",
                "concepts/templates",
                "concepts/flows",
                "concepts/campaigns",
                "concepts/segments",
                "concepts/agent-inbox",
                "concepts/outreach",
              ],
            },
          ],
        }),
      },
      {
        tab: "MCP Tools",
        slug: "mcp",
        source: mcp("./nitrosend.mcp.json"),
      },
      {
        tab: "CLI",
        slug: "cli",
        source: markdown({
          groups: [
            {
              group: "Get Started",
              pages: ["cli/overview", "cli/install"],
            },
            {
              group: "Operating",
              pages: ["cli/agent-mode", "cli/project-config", "cli/recipes"],
            },
            {
              group: "Reference",
              pages: ["cli/reference"],
            },
          ],
        }),
      },
      {
        tab: "API Reference",
        slug: "api",
        source: openapi(process.env.NITROSEND_OPENAPI_SOURCE || "https://api.nitrosend.com/openapi.yaml"),
      },
    ],
  },
  navbar: {
    primary: {
      type: "button",
      label: "Dashboard",
      href: "https://app.nitrosend.com",
    },
  },
  footer: {
    links: [
      { type: "github", href: "https://github.com/nitrosend" },
    ],
  },
});
