import { Verified as VerifiedIcon } from '@mui/icons-material';
/**
 * PROTOTYPE — throwaway (issue #2025).
 * Card, list row, and abstract thumbnail for a data story.
 */
import { Box, Chip, Paper, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { DataStory } from '../DataStories.mockData';

/**
 * Abstract, deterministic thumbnails. Standing in for the real thing, which would be a
 * screenshot of the story itself — but a recognisable silhouette per story is enough
 * to judge whether the card layout works.
 */
export const StoryThumbnail: React.FC<{ story: DataStory; height?: number }> = ({ story, height = 128 }) => {
    const { accent, motif } = story;
    const bars = [0.45, 0.72, 0.38, 0.9, 0.6, 0.78, 0.33];

    return (
        <Box
            sx={{
                height: `${height}px`,
                borderRadius: '10px',
                overflow: 'hidden',
                background: `linear-gradient(135deg, ${accent}1a 0%, ${accent}0a 100%)`,
                position: 'relative',
            }}
        >
            <svg viewBox="0 0 240 120" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
                {motif === 'atlas' && (
                    <>
                        {[...Array(26)].map((_, index) => {
                            const angle = (index / 26) * Math.PI * 2;
                            const radius = 20 + (index % 5) * 7;
                            return (
                                <circle
                                    key={index}
                                    cx={120 + Math.cos(angle) * radius * 1.9}
                                    cy={60 + Math.sin(angle) * radius}
                                    r={2 + (index % 4)}
                                    fill={accent}
                                    opacity={0.25 + (index % 5) * 0.14}
                                />
                            );
                        })}
                        <circle cx={120} cy={60} r={13} fill={accent} opacity={0.75} />
                    </>
                )}
                {motif === 'bars' &&
                    bars.map((value, index) => (
                        <rect
                            key={index}
                            x={22 + index * 29}
                            y={104 - value * 80}
                            width={18}
                            height={value * 80}
                            rx={3}
                            fill={accent}
                            opacity={0.35 + value * 0.5}
                        />
                    ))}
                {motif === 'brain' && (
                    <>
                        <ellipse cx={120} cy={60} rx={66} ry={42} fill="none" stroke={accent} strokeWidth={2} opacity={0.55} />
                        <path d="M120 20 C 95 40, 95 80, 120 100" fill="none" stroke={accent} strokeWidth={2} opacity={0.5} />
                        {[
                            [96, 48],
                            [142, 54],
                            [118, 74],
                            [152, 76],
                            [88, 70],
                        ].map(([cx, cy], index) => (
                            <circle key={index} cx={cx} cy={cy} r={7 - index * 0.7} fill={accent} opacity={0.8} />
                        ))}
                    </>
                )}
                {motif === 'network' && (
                    <>
                        {[
                            [60, 40],
                            [118, 26],
                            [178, 50],
                            [92, 86],
                            [156, 92],
                            [120, 60],
                        ].map(([cx, cy], index, nodes) => (
                            <g key={index}>
                                {nodes.slice(index + 1).map(([x2, y2], jndex) => (
                                    <line
                                        key={jndex}
                                        x1={cx}
                                        y1={cy}
                                        x2={x2}
                                        y2={y2}
                                        stroke={accent}
                                        strokeWidth={1}
                                        opacity={0.18}
                                    />
                                ))}
                                <circle cx={cx} cy={cy} r={6} fill={accent} opacity={0.7} />
                            </g>
                        ))}
                    </>
                )}
                {motif === 'ridge' &&
                    [0, 1, 2, 3].map((row) => (
                        <path
                            key={row}
                            d={`M10 ${95 - row * 16} ${[...Array(12)]
                                .map((_, index) => {
                                    const x = 10 + index * 20;
                                    const y = 95 - row * 16 - Math.exp(-Math.pow(index - 4 - row, 2) / 6) * 30;
                                    return `L${x} ${y}`;
                                })
                                .join(' ')} L230 ${95 - row * 16}`}
                            fill={accent}
                            opacity={0.14 + row * 0.1}
                            stroke={accent}
                            strokeWidth={1.2}
                        />
                    ))}
                {motif === 'scatter' &&
                    [...Array(34)].map((_, index) => {
                        const x = 18 + ((index * 53) % 205);
                        const y = 100 - ((index * 37) % 78) - (x / 240) * 14;
                        return <circle key={index} cx={x} cy={y} r={3 + (index % 4)} fill={accent} opacity={0.45} />;
                    })}
            </svg>
        </Box>
    );
};

export const ProvenanceBadge: React.FC<{ story: DataStory; size?: 'small' | 'medium' }> = ({
    story,
    size = 'small',
}) =>
    story.provenance === 'curated' ? (
        <Chip
            size={size}
            icon={<VerifiedIcon sx={{ fontSize: '0.95rem !important' }} />}
            label="Curated by Neurosynth"
            sx={{
                height: size === 'small' ? '22px' : '28px',
                fontSize: '0.7rem',
                fontWeight: 700,
                backgroundColor: 'rgba(0,119,182,0.1)',
                color: '#0077b6',
                '& .MuiChip-icon': { color: '#0077b6' },
            }}
        />
    ) : (
        <Chip
            size={size}
            label="Community"
            variant="outlined"
            sx={{
                height: size === 'small' ? '22px' : '28px',
                fontSize: '0.7rem',
                fontWeight: 600,
                color: 'text.secondary',
                borderColor: 'rgba(0,0,0,0.18)',
            }}
        />
    );

export const DataSourceChips: React.FC<{ story: DataStory }> = ({ story }) => (
    <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary', fontFamily: 'monospace' }}>
        {story.dataSource.join('  ·  ')}
    </Typography>
);

export const StoryCard: React.FC<{ story: DataStory; thumbnailHeight?: number }> = ({ story, thumbnailHeight }) => {
    const navigate = useNavigate();
    return (
        <Paper
            elevation={0}
            onClick={() => navigate(`/data-stories/${story.slug}`)}
            sx={{
                border: '1px solid rgba(0,0,0,0.1)',
                borderRadius: '14px',
                padding: '0.75rem',
                cursor: 'pointer',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem',
                transition: 'border-color 120ms, transform 120ms',
                '&:hover': { borderColor: story.accent, transform: 'translateY(-2px)' },
            }}
        >
            <StoryThumbnail story={story} height={thumbnailHeight} />
            <Box sx={{ padding: '0 0.3rem 0.3rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', flex: 1 }}>
                <ProvenanceBadge story={story} />
                <Typography sx={{ fontWeight: 700, fontSize: '1rem', lineHeight: 1.3 }}>{story.title}</Typography>
                <Typography sx={{ fontSize: '0.84rem', color: 'text.secondary', lineHeight: 1.45, flex: 1 }}>
                    {story.blurb}
                </Typography>
                <DataSourceChips story={story} />
                <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
                    {story.author} · {story.affiliation} · {story.updated}
                </Typography>
            </Box>
        </Paper>
    );
};

export const StoryListItem: React.FC<{ story: DataStory }> = ({ story }) => {
    const navigate = useNavigate();
    return (
        <Box
            onClick={() => navigate(`/data-stories/${story.slug}`)}
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '0.75rem 0.9rem',
                borderBottom: '1px solid rgba(0,0,0,0.07)',
                cursor: 'pointer',
                '&:hover': { backgroundColor: 'rgba(0,0,0,0.025)' },
            }}
        >
            <Box
                sx={{
                    width: '8px',
                    height: '38px',
                    borderRadius: '4px',
                    backgroundColor: story.accent,
                    opacity: 0.65,
                    flexShrink: 0,
                }}
            />
            <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography sx={{ fontWeight: 600, fontSize: '0.95rem' }}>{story.title}</Typography>
                <Typography sx={{ fontSize: '0.78rem', color: 'text.secondary' }}>
                    {story.author} · {story.affiliation} · {story.updated}
                </Typography>
            </Box>
            <DataSourceChips story={story} />
            <ProvenanceBadge story={story} />
        </Box>
    );
};
