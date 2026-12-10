/**
 * PROTOTYPE variant 5 (issue #2025) — editorial feed.
 * Bets the Hub should feel alive and recent, like a publication rather than a directory.
 */
import { Box, Divider, Typography } from '@mui/material';
import { COMMUNITY_STORIES, FEATURED_STORIES } from 'pages/DataStories/DataStories.mockData';
import { StoryThumbnail, ProvenanceBadge, DataSourceChips } from 'pages/DataStories/components/StoryCard';
import { useNavigate } from 'react-router-dom';
import { ALL_DESTINATIONS, INTENT_GROUPS } from '../Hub.mockData';
import { CreateDataStoryCta, DestinationTile, HubSearch } from '../components/HubPrimitives';
import { DataStory } from 'pages/DataStories/DataStories.mockData';

const FeedStory: React.FC<{ story: DataStory; kicker: string }> = ({ story, kicker }) => {
    const navigate = useNavigate();
    return (
        <Box
            onClick={() => navigate(`/data-stories/${story.slug}`)}
            sx={{
                display: 'flex',
                gap: '1.5rem',
                padding: '1.5rem 0',
                cursor: 'pointer',
                '&:hover h3': { textDecoration: 'underline' },
            }}
        >
            <Box sx={{ width: '200px', flexShrink: 0 }}>
                <StoryThumbnail story={story} height={128} />
            </Box>
            <Box sx={{ flex: 1 }}>
                <Typography
                    sx={{
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        letterSpacing: '0.09em',
                        textTransform: 'uppercase',
                        color: story.accent,
                        marginBottom: '0.3rem',
                    }}
                >
                    {kicker}
                </Typography>
                <Typography component="h3" sx={{ fontSize: '1.3rem', fontWeight: 700, lineHeight: 1.25 }}>
                    {story.title}
                </Typography>
                <Typography sx={{ fontSize: '0.92rem', color: 'text.secondary', margin: '0.45rem 0 0.7rem' }}>
                    {story.blurb}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: '0.8rem', flexWrap: 'wrap' }}>
                    <ProvenanceBadge story={story} />
                    <DataSourceChips story={story} />
                    <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
                        {story.author} · {story.updated}
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
};

const V5EditorialFeed = () => (
    <Box sx={{ maxWidth: '760px', margin: '0 auto' }}>
        <Box sx={{ padding: '2.5rem 0 1.5rem' }}>
            <Typography sx={{ fontSize: '2.1rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
                The Neurosynth Hub
            </Typography>
            <Typography sx={{ fontSize: '1rem', color: 'text.secondary', marginTop: '0.3rem' }}>
                What the neuroimaging literature says, and the tools to ask it yourself.
            </Typography>
        </Box>

        <HubSearch size="inline" />

        <Box
            sx={{
                margin: '2rem 0',
                padding: '1.25rem 1.5rem',
                borderRadius: '12px',
                backgroundColor: 'rgba(0,119,182,0.05)',
            }}
        >
            <Typography sx={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.15rem' }}>
                New here, or coming from neurosynth.org?
            </Typography>
            <Typography sx={{ fontSize: '0.88rem', color: 'text.secondary', marginBottom: '0.9rem' }}>
                The term search you remember now runs over a much bigger corpus, organised by a proper ontology.
            </Typography>
            <Box sx={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                {ALL_DESTINATIONS.slice(0, 3).map((destination) => (
                    <DestinationTile key={destination.id} destination={destination} shape="chip" />
                ))}
            </Box>
        </Box>

        <Divider />
        <FeedStory story={FEATURED_STORIES[0]} kicker="Curated · Flagship" />
        <Divider />
        <FeedStory story={COMMUNITY_STORIES[1]} kicker="Community · New yesterday" />
        <Divider />
        <FeedStory story={FEATURED_STORIES[1]} kicker="Curated" />
        <Divider />
        <FeedStory story={COMMUNITY_STORIES[0]} kicker="Community · Trending" />
        <Divider sx={{ marginBottom: '2rem' }} />

        <CreateDataStoryCta variant="banner" />

        <Box sx={{ padding: '2.5rem 0 1rem' }}>
            <Typography sx={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '1rem' }}>
                All the tools
            </Typography>
            {INTENT_GROUPS.map((group) => (
                <Box key={group.id} sx={{ marginBottom: '1.25rem' }}>
                    <Typography
                        sx={{
                            fontSize: '0.68rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.09em',
                            fontWeight: 700,
                            color: 'text.secondary',
                            marginBottom: '0.2rem',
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
    </Box>
);

export default V5EditorialFeed;
