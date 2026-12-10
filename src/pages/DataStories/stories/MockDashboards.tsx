/**
 * PROTOTYPE — throwaway (issue #2025).
 * Two fake user-generated data stories, standing in for what an agent would produce.
 * Hand-rolled SVG rather than a chart dependency: this is throwaway.
 */
import { Box, Paper, Typography } from '@mui/material';

const StatTile: React.FC<{ value: string; label: string; note?: string; accent: string }> = ({
    value,
    label,
    note,
    accent,
}) => (
    <Paper
        elevation={0}
        sx={{ padding: '1rem 1.15rem', border: '1px solid rgba(0,0,0,0.09)', borderRadius: '10px', flex: 1 }}
    >
        <Typography sx={{ fontSize: '1.7rem', fontWeight: 800, color: accent, lineHeight: 1.1 }}>{value}</Typography>
        <Typography sx={{ fontSize: '0.82rem', fontWeight: 600 }}>{label}</Typography>
        {note && <Typography sx={{ fontSize: '0.74rem', color: 'text.secondary' }}>{note}</Typography>}
    </Paper>
);

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <Typography sx={{ fontWeight: 700, fontSize: '1.05rem', margin: '2rem 0 0.75rem' }}>{children}</Typography>
);

const HBar: React.FC<{ label: string; value: number; max: number; accent: string; suffix?: string }> = ({
    label,
    value,
    max,
    accent,
    suffix = '',
}) => (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.45rem' }}>
        <Typography sx={{ fontSize: '0.82rem', width: '190px', flexShrink: 0, textAlign: 'right' }}>{label}</Typography>
        <Box sx={{ flex: 1, height: '20px', backgroundColor: 'rgba(0,0,0,0.04)', borderRadius: '4px' }}>
            <Box
                sx={{
                    width: `${(value / max) * 100}%`,
                    height: '100%',
                    borderRadius: '4px',
                    backgroundColor: accent,
                    opacity: 0.8,
                }}
            />
        </Box>
        <Typography sx={{ fontSize: '0.8rem', width: '66px', fontFamily: 'monospace', color: 'text.secondary' }}>
            {value}
            {suffix}
        </Typography>
    </Box>
);

const NarrativeBlock: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <Typography sx={{ fontSize: '0.95rem', lineHeight: 1.65, color: 'text.primary', maxWidth: '68ch' }}>
        {children}
    </Typography>
);

/**
 * The story's own masthead. Deliberately part of the story, not of Hub chrome: a published
 * data story is a standalone document and has to introduce itself.
 */
const StoryMasthead: React.FC<{ title: string; byline: string }> = ({ title, byline }) => (
    <Box sx={{ marginBottom: '1.5rem' }}>
        <Typography sx={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
            {title}
        </Typography>
        <Typography sx={{ fontSize: '0.88rem', color: 'text.secondary', marginTop: '0.3rem' }}>{byline}</Typography>
    </Box>
);

export const AmygdalaAnxietyStory = () => {
    const accent = '#c1446b';
    const byDiagnosis = [
        { label: 'Generalised anxiety', value: 41 },
        { label: 'Panic disorder', value: 29 },
        { label: 'Social anxiety', value: 52 },
        { label: 'PTSD', value: 47 },
        { label: 'Specific phobia', value: 19 },
    ];
    return (
        <Box sx={{ padding: '2rem 2.5rem 4rem' }}>
            <StoryMasthead
                title="Amygdala activation across anxiety disorders"
                byline="R. Okonkwo · KCL · built with the Neurosynth agent skill · updated 5 days ago"
            />
            <NarrativeBlock>
                The claim that anxiety disorders are characterised by amygdala hyperactivation is usually made about
                anxiety in general. Pooling 188 case-control studies and splitting by diagnosis, the effect is not
                uniform: social anxiety and PTSD carry it, while panic disorder contributes far less than its share of
                the literature would suggest.
            </NarrativeBlock>

            <Box sx={{ display: 'flex', gap: '0.9rem', marginTop: '1.5rem' }}>
                <StatTile value="188" label="Studies" note="1998–2024" accent={accent} />
                <StatTile value="4,912" label="Participants" note="2,604 cases" accent={accent} />
                <StatTile value="0.42" label="Pooled Hedges' g" note="95% CI 0.31–0.53" accent={accent} />
                <StatTile value="61%" label="I² heterogeneity" note="Substantial" accent={accent} />
            </Box>

            <SectionTitle>Studies by diagnosis</SectionTitle>
            {byDiagnosis.map((row) => (
                <HBar key={row.label} label={row.label} value={row.value} max={52} accent={accent} />
            ))}

            <SectionTitle>Peak coordinates</SectionTitle>
            <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                <Box component="thead">
                    <Box component="tr" sx={{ '& th': { textAlign: 'left', padding: '0.4rem 0.6rem', borderBottom: '2px solid rgba(0,0,0,0.1)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'text.secondary' } }}>
                        <th>Region</th>
                        <th>x</th>
                        <th>y</th>
                        <th>z</th>
                        <th>Z</th>
                        <th>Studies</th>
                    </Box>
                </Box>
                <Box component="tbody">
                    {[
                        ['R amygdala', 22, -4, -18, 5.81, 96],
                        ['L amygdala', -20, -6, -16, 5.34, 88],
                        ['R anterior insula', 36, 20, -6, 4.92, 71],
                        ['dACC', 4, 22, 34, 4.11, 54],
                        ['L hippocampus', -26, -18, -14, 3.78, 33],
                    ].map((row) => (
                        <Box
                            component="tr"
                            key={row[0] as string}
                            sx={{ '& td': { padding: '0.4rem 0.6rem', borderBottom: '1px solid rgba(0,0,0,0.06)', fontFamily: 'monospace' } }}
                        >
                            <td style={{ fontFamily: 'inherit' }}>{row[0]}</td>
                            <td>{row[1]}</td>
                            <td>{row[2]}</td>
                            <td>{row[3]}</td>
                            <td>{row[4]}</td>
                            <td>{row[5]}</td>
                        </Box>
                    ))}
                </Box>
            </Box>

            <SectionTitle>Caveat</SectionTitle>
            <NarrativeBlock>
                Diagnosis labels come from the studies' own reporting and were not harmonised across DSM editions.
                Comorbidity is common and mostly unreported, so the per-diagnosis split should be read as a description
                of the literature rather than of the disorders.
            </NarrativeBlock>
        </Box>
    );
};

/* ------------------------------------------------------------------------------------------
 * The second mock story, deliberately sharing NOTHING with the first one.
 *
 * Its whole job in the prototype is to show that a published story is the author's document,
 * not a Neurosynth template with their numbers poured in: dark, full-bleed, monospace, its own
 * palette, bars drawn as blocks rather than rounded rectangles. If both mocks looked like the
 * platform, a reviewer would reasonably assume authors get one house style.
 *
 * It also sets the ceiling for what has to be sandboxed: this is what "an agent writes you a
 * dashboard" actually means in terms of the CSS we are agreeing to host.
 * ---------------------------------------------------------------------------------------- */

const TERM = {
    bg: '#07090f',
    panel: '#0d1119',
    line: 'rgba(120, 255, 214, 0.14)',
    dim: 'rgba(226, 232, 240, 0.45)',
    text: '#e2e8f0',
    neon: '#4ade9b',
    cyan: '#38bdf8',
    amber: '#fbbf24',
};

const MONO = '"SFMono-Regular", "SF Mono", Menlo, Consolas, monospace';

const TermLabel: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = TERM.dim }) => (
    <Box component="div" sx={{ fontFamily: MONO, fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', color }}>
        {children}
    </Box>
);

/** Bars as filled blocks on a track of dots — the opposite of the rounded bars in story one. */
const BlockBar: React.FC<{ label: string; value: number; max: number; color: string }> = ({
    label,
    value,
    max,
    color,
}) => {
    const cells = 36;
    const filled = Math.max(1, Math.round((value / max) * cells));

    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem', fontFamily: MONO }}>
            <Box sx={{ width: '230px', flexShrink: 0, fontSize: '0.8rem', color: TERM.text }}>{label}</Box>
            <Box sx={{ display: 'flex', gap: '2px', flex: 1 }}>
                {Array.from({ length: cells }, (_, cell) => (
                    <Box
                        key={cell}
                        sx={{
                            flex: 1,
                            height: '14px',
                            backgroundColor: cell < filled ? color : 'rgba(255,255,255,0.05)',
                            boxShadow: cell < filled ? `0 0 8px ${color}55` : 'none',
                        }}
                    />
                ))}
            </Box>
            <Box sx={{ width: '70px', textAlign: 'right', fontSize: '0.8rem', color }}>
                {value.toLocaleString()}
            </Box>
        </Box>
    );
};

const TermPanel: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <Box
        sx={{
            border: `1px solid ${TERM.line}`,
            backgroundColor: TERM.panel,
            padding: '1.1rem 1.25rem 1.3rem',
            marginTop: '1.5rem',
        }}
    >
        <Box sx={{ marginBottom: '1rem' }}>
            <TermLabel color={TERM.neon}>{title}</TermLabel>
        </Box>
        {children}
    </Box>
);

export const InstitutionContributionsStory = () => {
    const institutions = [
        { label: 'University of Texas', value: 1842 },
        { label: 'Stanford University', value: 1317 },
        { label: 'MPI Leipzig', value: 1104 },
        { label: 'University College London', value: 968 },
        { label: 'McGill University', value: 742 },
        { label: 'Karolinska Institutet', value: 611 },
        { label: 'NTNU', value: 489 },
        { label: "King's College London", value: 437 },
    ];
    const cumulative = [120, 480, 1100, 2300, 4100, 6400, 9200, 11800, 13500, 14371];
    const stats = [
        { value: '1,204', label: 'contributors', color: TERM.neon },
        { value: '14,371', label: 'studies curated', color: TERM.cyan },
        { value: '507,842', label: 'coordinates', color: TERM.amber },
        { value: '212', label: 'institutions', color: TERM.text },
    ];

    return (
        <Box
            sx={{
                minHeight: '100%',
                backgroundColor: TERM.bg,
                color: TERM.text,
                fontFamily: MONO,
                padding: '2.25rem 2.5rem 4rem',
                backgroundImage: `linear-gradient(${TERM.line} 1px, transparent 1px), linear-gradient(90deg, ${TERM.line} 1px, transparent 1px)`,
                backgroundSize: '64px 64px',
            }}
        >
            <Box sx={{ maxWidth: '1180px', margin: '0 auto' }}>
                {/* Masthead as a shell invocation rather than a headline. */}
                <Box sx={{ borderBottom: `1px solid ${TERM.line}`, paddingBottom: '1.25rem' }}>
                    <Box sx={{ fontSize: '0.8rem', color: TERM.neon }}>
                        $ neurostore query --group-by institution --all-time
                    </Box>
                    <Box
                        sx={{
                            fontSize: '2.4rem',
                            fontWeight: 700,
                            letterSpacing: '-0.02em',
                            marginTop: '0.7rem',
                            lineHeight: 1.1,
                        }}
                    >
                        WHO IS BUILDING
                        <Box component="span" sx={{ color: TERM.neon }}> NEUROSTORE</Box>?
                    </Box>
                    <Box sx={{ fontSize: '0.8rem', color: TERM.dim, marginTop: '0.6rem' }}>
                        M. HALVORSEN · NTNU · GENERATED BY AGENT · LAST RUN 03:12 UTC
                    </Box>
                </Box>

                <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', marginTop: '1.5rem', backgroundColor: TERM.line }}>
                    {stats.map((stat) => (
                        <Box key={stat.label} sx={{ backgroundColor: TERM.panel, padding: '1.1rem 1.25rem' }}>
                            <Box sx={{ fontSize: '1.9rem', fontWeight: 700, color: stat.color, letterSpacing: '-0.02em' }}>
                                {stat.value}
                            </Box>
                            <Box sx={{ marginTop: '0.2rem' }}>
                                <TermLabel>{stat.label}</TermLabel>
                            </Box>
                        </Box>
                    ))}
                </Box>

                <Box sx={{ fontSize: '0.92rem', lineHeight: 1.75, color: 'rgba(226,232,240,0.78)', maxWidth: '76ch', marginTop: '1.75rem' }}>
                    Neurostore is only as good as what people put into it. Eight institutions account for just under
                    half of every curated study in the database, and a single lab accounts for one study in eight.
                    That is a concentration worth knowing about before you read any meta-analysis built on this corpus.
                </Box>

                <TermPanel title="studies curated · by institution">
                    {institutions.map((row, index) => (
                        <BlockBar
                            key={row.label}
                            label={row.label}
                            value={row.value}
                            max={1842}
                            color={index === 0 ? TERM.neon : index < 3 ? TERM.cyan : 'rgba(56,189,248,0.55)'}
                        />
                    ))}
                </TermPanel>

                <TermPanel title="corpus growth · cumulative studies">
                    <svg viewBox="0 0 600 190" width="100%" height="200">
                        <defs>
                            <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor={TERM.neon} stopOpacity="0.45" />
                                <stop offset="100%" stopColor={TERM.neon} stopOpacity="0" />
                            </linearGradient>
                        </defs>
                        {[0, 1, 2, 3, 4].map((line) => (
                            <line
                                key={line}
                                x1={0}
                                y1={14 + line * 36}
                                x2={600}
                                y2={14 + line * 36}
                                stroke="rgba(120,255,214,0.12)"
                                strokeDasharray="3 6"
                            />
                        ))}
                        <polygon
                            points={`0,170 ${cumulative
                                .map((value, index) => `${(index / (cumulative.length - 1)) * 600},${170 - (value / 14371) * 150}`)
                                .join(' ')} 600,170`}
                            fill="url(#growthFill)"
                        />
                        <polyline
                            points={cumulative
                                .map((value, index) => `${(index / (cumulative.length - 1)) * 600},${170 - (value / 14371) * 150}`)
                                .join(' ')}
                            fill="none"
                            stroke={TERM.neon}
                            strokeWidth={2}
                        />
                        {['2015', '2018', '2021', '2024'].map((year, index) => (
                            <text
                                key={year}
                                x={index * 196}
                                y={186}
                                fontSize={10}
                                letterSpacing={2}
                                fill="rgba(226,232,240,0.4)"
                                fontFamily={MONO}
                            >
                                {year}
                            </text>
                        ))}
                    </svg>
                </TermPanel>

                <TermPanel title="top contributors">
                    <Box sx={{ fontSize: '0.82rem' }}>
                        <Box sx={{ display: 'grid', gridTemplateColumns: '1.1fr 1.6fr 0.7fr 1.4fr', gap: '0.5rem', paddingBottom: '0.6rem', borderBottom: `1px solid ${TERM.line}` }}>
                            {['user', 'institution', 'count', 'role'].map((heading) => (
                                <TermLabel key={heading}>{heading}</TermLabel>
                            ))}
                        </Box>
                        {[
                            ['jdkent', 'University of Texas', '2,411', 'curation, extraction'],
                            ['adelavega', 'University of Texas', '1,884', 'curation, ontology'],
                            ['nlee', 'University of Texas', '902', 'annotations'],
                            ['m.halvorsen', 'NTNU', '489', 'curation'],
                            ['r.okonkwo', "King's College London", '437', 'extraction'],
                        ].map((row) => (
                            <Box
                                key={row[0]}
                                sx={{
                                    display: 'grid',
                                    gridTemplateColumns: '1.1fr 1.6fr 0.7fr 1.4fr',
                                    gap: '0.5rem',
                                    padding: '0.5rem 0',
                                    borderBottom: '1px solid rgba(255,255,255,0.04)',
                                    '&:hover': { backgroundColor: 'rgba(120,255,214,0.04)' },
                                }}
                            >
                                <Box sx={{ color: TERM.neon }}>&gt; {row[0]}</Box>
                                <Box sx={{ color: 'rgba(226,232,240,0.7)' }}>{row[1]}</Box>
                                <Box sx={{ color: TERM.amber }}>{row[2]}</Box>
                                <Box sx={{ color: 'rgba(226,232,240,0.5)' }}>{row[3]}</Box>
                            </Box>
                        ))}
                    </Box>
                </TermPanel>

                <Box sx={{ marginTop: '2rem', fontSize: '0.75rem', color: 'rgba(226,232,240,0.3)', letterSpacing: '0.12em' }}>
                    -- END OF REPORT · 14,371 ROWS SCANNED · NEUROSTORE PUBLIC MIRROR --
                </Box>
            </Box>
        </Box>
    );
};
