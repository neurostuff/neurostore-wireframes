/** PROTOTYPE variant 2 (issue #2025) — gallery-led. Bets that showing the work sells the platform. */
import { Box, Typography } from '@mui/material';
import { COMMUNITY_STORIES, FEATURED_STORIES } from 'pages/DataStories/DataStories.mockData';
import { StoryCard, StoryListItem } from 'pages/DataStories/components/StoryCard';
import { INTENT_GROUPS } from '../Hub.mockData';
import { CreateDataStoryCta, DestinationTile, HubSearch } from '../components/HubPrimitives';

const V2GalleryLed = () => (
    <Box sx={{ maxWidth: '1180px', margin: '0 auto' }}>
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '2rem',
                padding: '1.25rem 0 2rem',
            }}
        >
            <Typography sx={{ fontSize: '1.4rem', fontWeight: 800, whiteSpace: 'nowrap' }}>Neurosynth</Typography>
            <Box sx={{ flex: 1, maxWidth: '520px' }}>
                <HubSearch size="inline" />
            </Box>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr', gap: '1.1rem', marginBottom: '1.1rem' }}>
            <StoryCard story={FEATURED_STORIES[0]} thumbnailHeight={260} />
            <StoryCard story={FEATURED_STORIES[1]} thumbnailHeight={260} />
            <StoryCard story={FEATURED_STORIES[2]} thumbnailHeight={260} />
        </Box>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.1rem', marginBottom: '3rem' }}>
            <StoryCard story={COMMUNITY_STORIES[0]} thumbnailHeight={150} />
            <StoryCard story={COMMUNITY_STORIES[1]} thumbnailHeight={150} />
            <CreateDataStoryCta variant="tile" />
        </Box>

        <Typography sx={{ fontWeight: 700, fontSize: '1.3rem', marginBottom: '1.25rem' }}>
            Everything else you can do here
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
            {INTENT_GROUPS.map((group) => (
                <Box key={group.id}>
                    <Typography
                        sx={{
                            fontSize: '0.72rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.09em',
                            fontWeight: 700,
                            color: 'text.secondary',
                            marginBottom: '0.6rem',
                        }}
                    >
                        {group.short}
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {group.destinations.map((destination) => (
                            <DestinationTile key={destination.id} destination={destination} shape="card" />
                        ))}
                    </Box>
                </Box>
            ))}
        </Box>

        <Typography sx={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.6rem' }}>
            More from the community
        </Typography>
        <Box sx={{ borderTop: '1px solid rgba(0,0,0,0.07)' }}>
            {COMMUNITY_STORIES.slice(2).map((story) => (
                <StoryListItem key={story.slug} story={story} />
            ))}
        </Box>
    </Box>
);

export default V2GalleryLed;
