/**
 * PROTOTYPE variant 6 (issue #2025) — map-led.
 * Bets that a brain is the most legible possible statement of what this site is about,
 * and that destinations can hang off it as callouts.
 */
import { Box, Typography } from '@mui/material';
import { COMMUNITY_STORIES, FEATURED_STORIES } from 'pages/DataStories/DataStories.mockData';
import { StoryListItem } from 'pages/DataStories/components/StoryCard';
import { INTENT_GROUPS } from '../Hub.mockData';
import { CreateDataStoryCta, DestinationTile, HubSearch, HubStats } from '../components/HubPrimitives';

/** Decorative sagittal-ish silhouette with scattered foci. Not real data. */
const BrainFigure = () => (
    <svg viewBox="0 0 420 300" width="100%" height="100%">
        <defs>
            <radialGradient id="hubGlow">
                <stop offset="0%" stopColor="#0077b6" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#0077b6" stopOpacity="0" />
            </radialGradient>
        </defs>
        <circle cx={210} cy={150} r={140} fill="url(#hubGlow)" />
        <path
            d="M120 150 C 120 85, 175 55, 225 60 C 285 66, 320 100, 318 145 C 316 190, 290 215, 255 228 C 225 239, 185 238, 160 222 C 132 204, 120 182, 120 150 Z"
            fill="none"
            stroke="#0077b6"
            strokeWidth={2.5}
            opacity={0.65}
        />
        <path d="M155 110 C 190 125, 200 160, 180 200" fill="none" stroke="#0077b6" strokeWidth={1.6} opacity={0.35} />
        <path d="M215 72 C 225 115, 250 135, 290 140" fill="none" stroke="#0077b6" strokeWidth={1.6} opacity={0.35} />
        <path d="M250 215 C 255 185, 280 170, 310 172" fill="none" stroke="#0077b6" strokeWidth={1.6} opacity={0.35} />
        {[
            [168, 128, 11, '#ef8a24'],
            [238, 104, 8, '#c1446b'],
            [276, 166, 13, '#5f4b8b'],
            [196, 190, 9, '#2a9d8f'],
            [147, 176, 7, '#457b9d'],
            [262, 206, 6, '#0077b6'],
        ].map(([cx, cy, r, fill], index) => (
            <circle key={index} cx={cx as number} cy={cy as number} r={r as number} fill={fill as string} opacity={0.72} />
        ))}
    </svg>
);

const V6MapLed = () => (
    <Box sx={{ maxWidth: '1180px', margin: '0 auto' }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr 1fr', gap: '1.5rem', alignItems: 'center', paddingTop: '1.5rem' }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                <Typography
                    sx={{
                        fontSize: '0.68rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        fontWeight: 800,
                        color: 'text.secondary',
                    }}
                >
                    {INTENT_GROUPS[0].short}
                </Typography>
                {INTENT_GROUPS[0].destinations.map((destination) => (
                    <DestinationTile key={destination.id} destination={destination} shape="card" />
                ))}
            </Box>

            <Box sx={{ textAlign: 'center' }}>
                <Box sx={{ height: '300px' }}>
                    <BrainFigure />
                </Box>
                <Typography sx={{ fontSize: '1.9rem', fontWeight: 800, letterSpacing: '-0.02em', marginTop: '-1rem' }}>
                    Neurosynth
                </Typography>
                <Typography sx={{ fontSize: '0.95rem', color: 'text.secondary', marginBottom: '1.25rem' }}>
                    Half a million coordinates, from fifteen years of papers.
                </Typography>
                <HubSearch size="inline" placeholder="Search a concept, term or coordinate" />
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                {INTENT_GROUPS.slice(1).map((group) => (
                    <Box key={group.id} sx={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                        <Typography
                            sx={{
                                fontSize: '0.68rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em',
                                fontWeight: 800,
                                color: 'text.secondary',
                            }}
                        >
                            {group.short}
                        </Typography>
                        {group.destinations.map((destination) => (
                            <DestinationTile key={destination.id} destination={destination} shape="card" />
                        ))}
                    </Box>
                ))}
            </Box>
        </Box>

        <Box sx={{ padding: '3rem 0 2rem' }}>
            <HubStats />
        </Box>

        <Box sx={{ marginBottom: '2rem' }}>
            <CreateDataStoryCta variant="banner" />
        </Box>

        <Typography sx={{ fontWeight: 700, fontSize: '1.15rem', marginBottom: '0.5rem' }}>Data stories</Typography>
        <Box sx={{ borderTop: '1px solid rgba(0,0,0,0.07)' }}>
            {[...FEATURED_STORIES, ...COMMUNITY_STORIES.slice(0, 3)].map((story) => (
                <StoryListItem key={story.slug} story={story} />
            ))}
        </Box>
    </Box>
);

export default V6MapLed;
