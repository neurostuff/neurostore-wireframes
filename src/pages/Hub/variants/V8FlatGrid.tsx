/**
 * PROTOTYPE variant 8 (issue #2025) — flat tool grid. THE CONTROL.
 * No intent grouping, no search box, no editorial framing: six tiles and a list.
 * If this reads as well as the others, the grouping in 1–7 isn't earning its complexity.
 */
import { Box, Typography } from '@mui/material';
import { COMMUNITY_STORIES, FEATURED_STORIES } from 'pages/DataStories/DataStories.mockData';
import { StoryCard, StoryListItem } from 'pages/DataStories/components/StoryCard';
import { ALL_DESTINATIONS } from '../Hub.mockData';
import { CreateDataStoryCta, DestinationTile, HubStats } from '../components/HubPrimitives';

const V8FlatGrid = () => (
    <Box sx={{ maxWidth: '1100px', margin: '0 auto' }}>
        <Box sx={{ padding: '2rem 0 1.5rem' }}>
            <Typography sx={{ fontSize: '1.9rem', fontWeight: 800 }}>Neurosynth Hub</Typography>
            <Typography sx={{ fontSize: '0.98rem', color: 'text.secondary' }}>
                Everything Neurosynth can do, in one place.
            </Typography>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2.5rem' }}>
            {ALL_DESTINATIONS.map((destination) => (
                <DestinationTile key={destination.id} destination={destination} shape="card" />
            ))}
        </Box>

        <Box sx={{ padding: '0 0 2.5rem' }}>
            <HubStats />
        </Box>

        <Typography sx={{ fontWeight: 700, fontSize: '1.15rem', marginBottom: '0.9rem' }}>Featured data stories</Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
            {FEATURED_STORIES.map((story) => (
                <StoryCard key={story.slug} story={story} thumbnailHeight={118} />
            ))}
        </Box>

        <Box sx={{ marginBottom: '2rem' }}>
            <CreateDataStoryCta variant="inline" />
        </Box>

        <Typography sx={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.4rem' }}>
            Community data stories
        </Typography>
        <Box sx={{ borderTop: '1px solid rgba(0,0,0,0.07)' }}>
            {COMMUNITY_STORIES.map((story) => (
                <StoryListItem key={story.slug} story={story} />
            ))}
        </Box>
    </Box>
);

export default V8FlatGrid;
