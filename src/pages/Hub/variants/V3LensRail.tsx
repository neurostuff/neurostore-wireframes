/**
 * PROTOTYPE variant 3 (issue #2025) — lens rail workbench.
 * Bets the Hub is a console, not a page. This is also the variant that hides the app navbar,
 * since the rail says the same thing the navbar does.
 */
import { Box, Typography } from '@mui/material';
import { COMMUNITY_STORIES, FEATURED_STORIES } from 'pages/DataStories/DataStories.mockData';
import { StoryCard, StoryListItem } from 'pages/DataStories/components/StoryCard';
import { INTENT_GROUPS } from '../Hub.mockData';
import { CreateDataStoryCta, DestinationTile, HubSearch, HubStats } from '../components/HubPrimitives';

const V3LensRail = () => (
    <Box sx={{ display: 'flex', gap: '2rem', maxWidth: '1280px', margin: '0 auto', alignItems: 'flex-start' }}>
        <Box
            sx={{
                width: '260px',
                flexShrink: 0,
                position: 'sticky',
                top: '1rem',
                border: '1px solid rgba(0,0,0,0.09)',
                borderRadius: '12px',
                padding: '1rem 0.6rem',
            }}
        >
            <Typography sx={{ fontSize: '1.15rem', fontWeight: 800, padding: '0 0.6rem 0.75rem' }}>
                Neurosynth
            </Typography>
            {INTENT_GROUPS.map((group) => (
                <Box key={group.id} sx={{ marginBottom: '1rem' }}>
                    <Typography
                        sx={{
                            fontSize: '0.68rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.09em',
                            fontWeight: 700,
                            color: 'text.secondary',
                            padding: '0 0.9rem 0.3rem',
                        }}
                    >
                        {group.short}
                    </Typography>
                    {group.destinations.map((destination) => (
                        <DestinationTile key={destination.id} destination={destination} shape="row" />
                    ))}
                </Box>
            ))}
        </Box>

        <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ marginBottom: '1.5rem' }}>
                <HubSearch size="inline" />
            </Box>
            <Box
                sx={{
                    padding: '1.25rem 1.5rem',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(0,119,182,0.05)',
                    marginBottom: '2rem',
                }}
            >
                <HubStats align="left" />
            </Box>

            <Typography sx={{ fontWeight: 700, fontSize: '1.2rem', marginBottom: '0.9rem' }}>
                Curated data stories
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
                {FEATURED_STORIES.map((story) => (
                    <StoryCard key={story.slug} story={story} thumbnailHeight={110} />
                ))}
            </Box>

            <Box sx={{ marginBottom: '2rem' }}>
                <CreateDataStoryCta variant="banner" />
            </Box>

            <Typography sx={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.5rem' }}>
                From the community
            </Typography>
            <Box sx={{ borderTop: '1px solid rgba(0,0,0,0.07)' }}>
                {COMMUNITY_STORIES.map((story) => (
                    <StoryListItem key={story.slug} story={story} />
                ))}
            </Box>
        </Box>
    </Box>
);

export default V3LensRail;
