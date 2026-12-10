/**
 * PROTOTYPE — throwaway (issue #2025).
 * R5: shelves by subject, scrolling horizontally. Subject is what a reader actually has in
 * mind; curated-vs-community becomes a badge rather than the top-level split. A story can
 * sit on more than one shelf, which the provenance split cannot express.
 */
import { Box, Typography } from '@mui/material';
import { CreateDataStoryCta } from 'pages/Hub/components/HubPrimitives';
import { TOPIC_SHELVES, getStoriesBySlug } from '../DataStories.mockData';
import { StoryCard } from '../components/StoryCard';

const R5TopicShelves = () => (
    <Box sx={{ maxWidth: '1180px', margin: '0 auto' }}>
        <Box sx={{ paddingBottom: '1.6rem' }}>
            <Typography sx={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.02em' }}>Data stories</Typography>
            <Typography sx={{ fontSize: '1rem', color: 'text.secondary', maxWidth: '640px', marginTop: '0.3rem' }}>
                Browse by subject. Badges say who wrote each one.
            </Typography>
        </Box>

        {TOPIC_SHELVES.map((shelf) => (
            <Box key={shelf.label} sx={{ marginBottom: '2.4rem' }}>
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: '0.8rem', marginBottom: '0.8rem' }}>
                    <Typography sx={{ fontSize: '1.15rem', fontWeight: 800 }}>{shelf.label}</Typography>
                    <Typography sx={{ fontSize: '0.84rem', color: 'text.secondary' }}>{shelf.blurb}</Typography>
                </Box>
                <Box
                    sx={{
                        display: 'grid',
                        gridAutoFlow: 'column',
                        gridAutoColumns: '300px',
                        gap: '1rem',
                        overflowX: 'auto',
                        paddingBottom: '0.6rem',
                    }}
                >
                    {getStoriesBySlug(shelf.slugs).map((story) => (
                        <StoryCard key={story.slug} story={story} thumbnailHeight={150} />
                    ))}
                </Box>
            </Box>
        ))}

        <CreateDataStoryCta variant="banner" />
    </Box>
);

export default R5TopicShelves;
