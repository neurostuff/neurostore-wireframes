/**
 * PROTOTYPE variant 4 (issue #2025) — intent columns.
 * Bets that naming the intent out loud is what stops six destinations overwhelming someone.
 */
import { Box, Typography } from '@mui/material';
import { COMMUNITY_STORIES, FEATURED_STORIES } from 'pages/DataStories/DataStories.mockData';
import { StoryCard, StoryListItem } from 'pages/DataStories/components/StoryCard';
import { INTENT_GROUPS } from '../Hub.mockData';
import { CreateDataStoryCta, DestinationTile, HubSearch, HubStats } from '../components/HubPrimitives';

const V4IntentColumns = () => (
    <Box sx={{ maxWidth: '1180px', margin: '0 auto' }}>
        <Box sx={{ padding: '2rem 0 2.5rem', display: 'flex', alignItems: 'flex-end', gap: '3rem', flexWrap: 'wrap' }}>
            <Box sx={{ flex: 1, minWidth: '320px' }}>
                <Typography sx={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
                    What are you here to do?
                </Typography>
                <Typography sx={{ fontSize: '1rem', color: 'text.secondary', marginTop: '0.3rem' }}>
                    Neurosynth is a few different tools over one database. Pick the one that matches your question.
                </Typography>
            </Box>
            <HubStats align="left" />
        </Box>

        <Box
            sx={{
                display: 'grid',
                gridTemplateColumns: '1.15fr 1fr 1fr',
                gap: '1.5rem',
                paddingBottom: '2.5rem',
                borderBottom: '1px solid rgba(0,0,0,0.07)',
            }}
        >
            {INTENT_GROUPS.map((group, index) => (
                <Box key={group.id} sx={{ display: 'flex', flexDirection: 'column' }}>
                    <Typography
                        sx={{
                            fontSize: '0.7rem',
                            fontWeight: 800,
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            color: 'text.secondary',
                        }}
                    >
                        {String(index + 1).padStart(2, '0')}
                    </Typography>
                    <Typography sx={{ fontSize: '1.2rem', fontWeight: 700, lineHeight: 1.25, marginTop: '0.3rem' }}>
                        {group.title}
                    </Typography>
                    <Typography
                        sx={{ fontSize: '0.86rem', color: 'text.secondary', margin: '0.4rem 0 1rem', lineHeight: 1.5 }}
                    >
                        {group.subtitle}
                    </Typography>

                    {group.id === 'discover' && (
                        <Box sx={{ marginBottom: '0.9rem' }}>
                            <HubSearch size="inline" placeholder="Search by concept or term" />
                        </Box>
                    )}

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {group.destinations.map((destination) => (
                            <DestinationTile key={destination.id} destination={destination} shape="card" />
                        ))}
                        {group.id === 'automate' && <CreateDataStoryCta variant="tile" />}
                    </Box>
                </Box>
            ))}
        </Box>

        <Box sx={{ paddingTop: '2.5rem' }}>
            <Typography sx={{ fontWeight: 700, fontSize: '1.2rem' }}>Recently published data stories</Typography>
            <Typography sx={{ fontSize: '0.88rem', color: 'text.secondary', marginBottom: '1.25rem' }}>
                Dashboards built on this database, by us and by the people using it.
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
                {[FEATURED_STORIES[0], FEATURED_STORIES[1], COMMUNITY_STORIES[0]].map((story) => (
                    <StoryCard key={story.slug} story={story} thumbnailHeight={118} />
                ))}
            </Box>
            <Box sx={{ borderTop: '1px solid rgba(0,0,0,0.07)' }}>
                {COMMUNITY_STORIES.slice(1, 4).map((story) => (
                    <StoryListItem key={story.slug} story={story} />
                ))}
            </Box>
        </Box>
    </Box>
);

export default V4IntentColumns;
