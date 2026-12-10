/**
 * PROTOTYPE — throwaway (issue #2025).
 * R1: provenance is the organising principle. Curated work is elevated as cards; everything
 * the community published is a list below it. The control the others argue against.
 */
import { Box, Typography } from '@mui/material';
import { CreateDataStoryCta } from 'pages/Hub/components/HubPrimitives';
import { COMMUNITY_STORIES, FEATURED_STORIES } from '../DataStories.mockData';
import { StoryCard, StoryListItem } from '../components/StoryCard';

const R1CuratedSplit = () => (
    <Box sx={{ maxWidth: '1180px', margin: '0 auto' }}>
        <Box sx={{ paddingBottom: '2rem' }}>
            <Typography sx={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.02em' }}>Data stories</Typography>
            <Typography sx={{ fontSize: '1rem', color: 'text.secondary', maxWidth: '640px', marginTop: '0.3rem' }}>
                Data stories: interactive dashboards built on Neurostore data. Some we maintain; the rest are written
                by people using the database, with an agent.
            </Typography>
        </Box>

        <Typography sx={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'text.secondary' }}>
            Featured
        </Typography>
        <Typography sx={{ fontSize: '0.88rem', color: 'text.secondary', marginBottom: '1.1rem' }}>
            Maintained by the Neurosynth team and kept current with the corpus.
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem', marginBottom: '3rem' }}>
            {FEATURED_STORIES.map((story) => (
                <StoryCard key={story.slug} story={story} thumbnailHeight={180} />
            ))}
        </Box>

        <Box sx={{ marginBottom: '3rem' }}>
            <CreateDataStoryCta variant="banner" />
        </Box>

        <Typography sx={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'text.secondary' }}>
            From the community
        </Typography>
        <Typography sx={{ fontSize: '0.88rem', color: 'text.secondary', marginBottom: '0.5rem' }}>
            Published by users. Not reviewed by us — check the data source before you cite one.
        </Typography>
        <Box sx={{ borderTop: '1px solid rgba(0,0,0,0.07)' }}>
            {COMMUNITY_STORIES.map((story) => (
                <StoryListItem key={story.slug} story={story} />
            ))}
        </Box>
    </Box>
);

export default R1CuratedSplit;
