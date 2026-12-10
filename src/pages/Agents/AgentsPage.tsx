/**
 * PROTOTYPE — throwaway (issue #2025).
 * The "Automate with agents" destination: install the skill and MCP server, build a data
 * story, publish it to Data stories. Tabbed per coding harness, because only Claude Code has a
 * plugin system — everywhere else the skill is a rules file and MCP is hand-edited config.
 *
 * Every command here is illustrative. See the warning in Agents.harnesses.ts.
 */
import { Box, Paper, Tab, Tabs, Typography } from '@mui/material';
import { PrototypeNotice } from 'pages/Hub/components/HubPrimitives';
import { useState } from 'react';
import { HARNESSES, HarnessStep } from './Agents.harnesses';

const CodeBlock: React.FC<{ children: string; filename?: string }> = ({ children, filename }) => (
    <Box sx={{ margin: '0.6rem 0 0' }}>
        {filename && (
            <Typography
                sx={{
                    fontFamily: 'monospace',
                    fontSize: '0.74rem',
                    color: 'text.secondary',
                    backgroundColor: 'rgba(0,0,0,0.04)',
                    border: '1px solid rgba(0,0,0,0.08)',
                    borderBottom: 'none',
                    borderRadius: '8px 8px 0 0',
                    padding: '0.35rem 0.8rem',
                }}
            >
                {filename}
            </Typography>
        )}
        <Box
            component="pre"
            sx={{
                backgroundColor: '#111827',
                color: '#e5e7eb',
                padding: '0.9rem 1.1rem',
                borderRadius: filename ? '0 0 8px 8px' : '8px',
                fontSize: '0.84rem',
                lineHeight: 1.6,
                overflowX: 'auto',
                margin: 0,
            }}
        >
            <code>{children}</code>
        </Box>
    </Box>
);

const Step: React.FC<{ index: number; title: string; step: HarnessStep }> = ({ index, title, step }) => (
    <Paper
        elevation={0}
        sx={{ border: '1px solid rgba(0,0,0,0.1)', borderRadius: '12px', padding: '1.25rem 1.5rem', marginBottom: '1rem' }}
    >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.35rem' }}>
            <Box
                sx={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '50%',
                    backgroundColor: '#c1446b',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    flexShrink: 0,
                }}
            >
                {index}
            </Box>
            <Typography sx={{ fontWeight: 700, fontSize: '1.05rem' }}>{title}</Typography>
        </Box>
        <Typography sx={{ fontSize: '0.9rem', color: 'text.secondary', lineHeight: 1.55 }}>{step.body}</Typography>
        <CodeBlock filename={step.filename}>{step.code}</CodeBlock>
    </Paper>
);

const AgentsPage = () => {
    const [active, setActive] = useState(0);
    const harness = HARNESSES[active];

    return (
        <Box sx={{ maxWidth: '820px', margin: '0 auto', paddingBottom: '4rem' }}>
            <PrototypeNotice text="Stub for the 'Automate with agents' destination. Every command below is illustrative — the plugin name, the MCP endpoint and each harness's config path all need checking against that tool's own docs." />

            <Box sx={{ paddingBottom: '1.25rem' }}>
                <Typography sx={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
                    Automate with agents
                </Typography>
                <Typography sx={{ fontSize: '1rem', color: 'text.secondary', marginTop: '0.3rem', maxWidth: '62ch' }}>
                    Every study, coordinate and annotation in Neurostore is reachable from an MCP server. Point an agent
                    at it and have it build you a dashboard, then publish that dashboard to Data stories for everyone else.
                </Typography>
            </Box>

            <Tabs
                value={active}
                onChange={(_event, value) => setActive(value)}
                variant="scrollable"
                scrollButtons="auto"
                sx={{ borderBottom: '1px solid rgba(0,0,0,0.1)', marginBottom: '1.25rem' }}
            >
                {HARNESSES.map((item) => (
                    <Tab
                        key={item.id}
                        label={item.label}
                        sx={{ textTransform: 'none', fontWeight: 600, fontSize: '0.92rem', minHeight: '44px' }}
                    />
                ))}
            </Tabs>

            <Typography sx={{ fontSize: '0.88rem', color: 'text.secondary', lineHeight: 1.55, marginBottom: '1.25rem' }}>
                {harness.tagline}
            </Typography>

            <Step index={1} title="Install the Neurosynth skill" step={harness.skill} />
            <Step index={2} title="Connect the MCP server" step={harness.mcp} />
            <Step index={3} title="Ask for a data story" step={harness.ask} />

            {/* Step 4 is the same everywhere: publishing is our CLI, not the harness's. */}
            <Step
                index={4}
                title="Publish it to Data stories"
                step={{
                    body: 'Same for every harness — this is our command, not theirs. Upload the generated HTML with a slug and it appears in the community section of Data stories, labelled as yours, with the data sources it queried recorded on the card.',
                    code: 'neurosynth data-stories publish ./index.html --slug amygdala-anxiety',
                }}
            />
        </Box>
    );
};

export default AgentsPage;
