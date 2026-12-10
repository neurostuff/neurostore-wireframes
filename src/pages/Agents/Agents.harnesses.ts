/**
 * PROTOTYPE — throwaway mock content (issue #2025).
 *
 * Install instructions per coding harness. ILLUSTRATIVE, NOT VERIFIED: the plugin name, the
 * MCP endpoint and the publish command do not exist yet, and each harness's config path is
 * written from memory. Check every one of them against that tool's own docs before any of
 * this copy ships.
 *
 * The reason the page is tabbed at all: only Claude Code has a plugin system, so "install the
 * skill" means a packaged plugin there and a rules/instructions file everywhere else. That
 * difference is the thing the tabs exist to show.
 */

export type HarnessStep = {
    body: string;
    code: string;
    /** Shown above the block when the snippet is a file rather than a command. */
    filename?: string;
};

export type Harness = {
    id: string;
    label: string;
    /** One line on what this harness is, for someone who only knows one of them. */
    tagline: string;
    skill: HarnessStep;
    mcp: HarnessStep;
    ask: HarnessStep;
};

const SKILL_BODY_FILE =
    'No plugin system here, so the skill ships as an instructions file you drop in the repo. It teaches the agent our data model, the query patterns that work, and the house style for a data story.';

const ASK_BODY = 'Describe the question, not the chart. The skill handles querying, aggregation and layout, and writes a single self-contained index.html.';

const ASK_PROMPT = `Build me a data story comparing amygdala activation
across anxiety diagnoses. Split by DSM category and
flag where the sample sizes get thin.`;

export const HARNESSES: Harness[] = [
    {
        id: 'claude-code',
        label: 'Claude Code',
        tagline: "Anthropic's CLI and desktop app. The only harness with a real plugin system, so the skill, the MCP server and the publish command all arrive together.",
        skill: {
            body: 'Installs the skill, the MCP server definition and the publish command in one step.',
            code: 'claude plugin install neurosynth@neurostuff',
        },
        mcp: {
            body: 'Already configured by the plugin. Run this only if you installed the skill some other way.',
            code: 'claude mcp add neurostore --transport http https://neurostore.org/mcp',
        },
        ask: { body: ASK_BODY, code: `> ${ASK_PROMPT}` },
    },
    {
        id: 'cursor',
        label: 'Cursor',
        tagline: 'VS Code fork with an agent built in. MCP servers are project-scoped JSON; instructions are rule files.',
        skill: {
            body: SKILL_BODY_FILE,
            code: `curl -o .cursor/rules/neurosynth.mdc \\
  https://neurostore.org/agent/neurosynth.mdc`,
        },
        mcp: {
            body: 'Add the server to your project config, then enable it in Settings → MCP.',
            filename: '.cursor/mcp.json',
            code: `{
  "mcpServers": {
    "neurostore": {
      "url": "https://neurostore.org/mcp"
    }
  }
}`,
        },
        ask: { body: ASK_BODY, code: ASK_PROMPT },
    },
    {
        id: 'vscode',
        label: 'VS Code / Copilot',
        tagline: 'GitHub Copilot agent mode. MCP lives in the workspace; instructions go in a Markdown file Copilot reads automatically.',
        skill: {
            body: SKILL_BODY_FILE,
            code: `curl -o .github/copilot-instructions.md \\
  https://neurostore.org/agent/neurosynth.md`,
        },
        mcp: {
            body: 'Add the server to the workspace config and start it from the MCP: List Servers command.',
            filename: '.vscode/mcp.json',
            code: `{
  "servers": {
    "neurostore": {
      "type": "http",
      "url": "https://neurostore.org/mcp"
    }
  }
}`,
        },
        ask: { body: ASK_BODY, code: ASK_PROMPT },
    },
    {
        id: 'codex',
        label: 'Codex CLI',
        tagline: "OpenAI's terminal agent. Configuration is a single TOML file; instructions come from AGENTS.md.",
        skill: {
            body: SKILL_BODY_FILE,
            code: `curl -o AGENTS.md https://neurostore.org/agent/neurosynth.md`,
        },
        mcp: {
            body: 'Declare the server in your Codex config.',
            filename: '~/.codex/config.toml',
            code: `[mcp_servers.neurostore]
url = "https://neurostore.org/mcp"`,
        },
        ask: { body: ASK_BODY, code: `codex "${ASK_PROMPT.replace(/\n/g, ' ')}"` },
    },
    {
        id: 'windsurf',
        label: 'Windsurf',
        tagline: "Codeium's agentic editor. MCP config is global rather than per-project.",
        skill: {
            body: SKILL_BODY_FILE,
            code: `curl -o .windsurf/rules/neurosynth.md \\
  https://neurostore.org/agent/neurosynth.md`,
        },
        mcp: {
            body: 'Add the server, then hit Refresh in the Cascade MCP panel.',
            filename: '~/.codeium/windsurf/mcp_config.json',
            code: `{
  "mcpServers": {
    "neurostore": {
      "serverUrl": "https://neurostore.org/mcp"
    }
  }
}`,
        },
        ask: { body: ASK_BODY, code: ASK_PROMPT },
    },
    {
        id: 'gemini',
        label: 'Gemini CLI',
        tagline: "Google's terminal agent. Settings are JSON; instructions come from GEMINI.md.",
        skill: {
            body: SKILL_BODY_FILE,
            code: `curl -o GEMINI.md https://neurostore.org/agent/neurosynth.md`,
        },
        mcp: {
            body: 'Add the server to your settings file and restart the CLI.',
            filename: '~/.gemini/settings.json',
            code: `{
  "mcpServers": {
    "neurostore": {
      "httpUrl": "https://neurostore.org/mcp"
    }
  }
}`,
        },
        ask: { body: ASK_BODY, code: ASK_PROMPT },
    },
    {
        id: 'other',
        label: 'Any MCP client',
        tagline: 'Everything else that speaks MCP — Cline, Zed, Continue, your own client. Only the config file moves.',
        skill: {
            body: 'Feed the instructions file to whatever your client calls system instructions, rules, or a project prompt.',
            code: `curl -O https://neurostore.org/agent/neurosynth.md`,
        },
        mcp: {
            body: 'One streamable HTTP endpoint. Read-only against the public corpus, no key needed; sign in to reach your own projects.',
            code: `https://neurostore.org/mcp`,
        },
        ask: { body: ASK_BODY, code: ASK_PROMPT },
    },
];
