/** PROTOTYPE variant 1 (issue #2025) — search-led portal. Bets that most arrivals have a query. */
import { Box, Typography } from '@mui/material';
import { FEATURED_STORIES } from 'pages/DataStories/DataStories.mockData';
import { StoryCard } from 'pages/DataStories/components/StoryCard';
import { ALL_DESTINATIONS } from '../Hub.mockData';
import { CreateDataStoryCta, HubSearch, HubStats } from '../components/HubPrimitives';
import { DestinationTile } from '../components/HubPrimitives';

const V1SearchPortal = () => (
    <Box sx={{ maxWidth: '980px', margin: '0 auto' }}>
        <Box sx={{ textAlign: 'center', paddingTop: '3.5rem', paddingBottom: '2rem' }}>
            <Typography sx={{ fontSize: '2.6rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
                Neurosynth
            </Typography>
            <Typography sx={{ fontSize: '1.05rem', color: 'text.secondary', marginBottom: '2rem' }}>
                Fifteen years of neuroimaging literature, already synthesised.
            </Typography>
            <Box sx={{ maxWidth: '680px', margin: '0 auto 1rem' }}>
                <HubSearch size="hero" />
            </Box>
            <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary', marginBottom: '2.5rem' }}>
                Try <em>working memory</em>, <em>amygdala</em>, or an MNI coordinate.
            </Typography>
            <HubStats />
        </Box>

        <Box
            sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.6rem',
                justifyContent: 'center',
                padding: '2rem 0 3rem',
                borderTop: '1px solid rgba(0,0,0,0.07)',
                marginTop: '2rem',
            }}
        >
            {ALL_DESTINATIONS.map((destination) => (
                <DestinationTile key={destination.id} destination={destination} shape="chip" />
            ))}
        </Box>

        <Typography sx={{ fontWeight: 700, fontSize: '1.2rem', marginBottom: '0.25rem' }}>
            Or start from a data story
        </Typography>
        <Typography sx={{ fontSize: '0.9rem', color: 'text.secondary', marginBottom: '1.25rem' }}>
            Interactive dashboards built on this data, curated by us.
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2.5rem' }}>
            {FEATURED_STORIES.map((story) => (
                <StoryCard key={story.slug} story={story} />
            ))}
        </Box>

        <CreateDataStoryCta variant="banner" />
    </Box>
);

export default V1SearchPortal;
