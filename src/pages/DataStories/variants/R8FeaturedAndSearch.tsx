/**
 * PROTOTYPE variant 8 (issue #2025) — the working direction for Data stories.
 *
 * R1 crossed with R4. R1 was right that curated work belongs at the top and community work
 * below it; R4 was right that nobody browses a long list. So the split stays, and the search
 * moves to the half that actually needs it: three featured stories are few enough to read,
 * the community feed is not.
 *
 * Featured cards are short and carry the Neurosynth logo rather than a generated picture —
 * an abstract thumbnail says nothing about the story behind it, and these are our stories,
 * so the mark is the honest thing to put there.
 */
import { SearchOff as SearchOffIcon, Search as SearchIcon } from '@mui/icons-material';
import { Box, Chip, InputBase, Paper, Typography } from '@mui/material';
import { CreateDataStoryCta } from 'pages/Hub/components/HubPrimitives';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { COMMUNITY_STORIES, DataStory, FEATURED_STORIES, TOPIC_SHELVES } from '../DataStories.mockData';
import { ProvenanceBadge, StoryListItem } from '../components/StoryCard';

/** Short, horizontal, logo-marked. Reads in one glance; three of them fit above the fold. */
const FeaturedCard: React.FC<{ story: DataStory }> = ({ story }) => {
    const navigate = useNavigate();

    return (
        <Paper
            elevation={0}
            onClick={() => navigate(`/data-stories/${story.slug}`)}
            sx={{
                display: 'flex',
                gap: '0.9rem',
                padding: '0.9rem 1rem',
                border: '1px solid rgba(0,0,0,0.1)',
                borderTop: `3px solid ${story.accent}`,
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'border-color 120ms, box-shadow 120ms',
                '&:hover': { boxShadow: '0 4px 14px rgba(0,0,0,0.07)', borderColor: `${story.accent}66` },
            }}
        >
            <Box
                sx={{
                    width: '44px',
                    height: '44px',
                    flexShrink: 0,
                    borderRadius: '10px',
                    backgroundColor: `${story.accent}12`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <Box component="img" src={`${import.meta.env.BASE_URL}static/synth.png`} alt="" sx={{ width: '30px', height: '30px' }} />
            </Box>
            <Box sx={{ minWidth: 0 }}>
                <Typography sx={{ fontWeight: 700, fontSize: '0.98rem', lineHeight: 1.3 }}>{story.title}</Typography>
                <Typography
                    sx={{
                        fontSize: '0.82rem',
                        color: 'text.secondary',
                        lineHeight: 1.4,
                        marginTop: '0.15rem',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                    }}
                >
                    {story.blurb}
                </Typography>
                <Typography sx={{ fontSize: '0.72rem', fontFamily: 'monospace', color: 'text.secondary', marginTop: '0.4rem' }}>
                    {story.dataSource.join('  ·  ')}
                </Typography>
            </Box>
        </Paper>
    );
};

const R8FeaturedAndSearch = () => {
    const [query, setQuery] = useState('');
    const [topic, setTopic] = useState<string | null>(null);

    const needle = query.trim().toLowerCase();
    const shelf = topic ? TOPIC_SHELVES.find((item) => item.label === topic) : undefined;

    // Filters for real rather than faking it: an inert box cannot tell us whether search is
    // the right affordance for this list.
    const results = COMMUNITY_STORIES.filter((story) => {
        const haystack = [story.title, story.blurb, story.author, story.affiliation, ...story.dataSource]
            .join(' ')
            .toLowerCase();
        return (!needle || haystack.includes(needle)) && (!shelf || shelf.slugs.includes(story.slug));
    });

    return (
        <Box sx={{ maxWidth: '1180px', margin: '0 auto' }}>
            {/* Full width: the description is the page's one statement of what a data story is. */}
            <Box sx={{ paddingBottom: '2rem' }}>
                <Typography sx={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.02em' }}>Data stories</Typography>
                <Typography sx={{ fontSize: '1rem', color: 'text.secondary', marginTop: '0.3rem', lineHeight: 1.6 }}>
                    Data stories: interactive dashboards built on Neurostore data. Some we maintain; the rest are
                    written by people using the database, with an agent.
                </Typography>
            </Box>

            <Typography sx={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'text.secondary' }}>
                Featured
            </Typography>
            <Typography sx={{ fontSize: '0.88rem', color: 'text.secondary', marginBottom: '0.9rem' }}>
                Maintained by the Neurosynth team and kept current with the corpus.
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2.5rem' }}>
                {FEATURED_STORIES.map((story) => (
                    <FeaturedCard key={story.slug} story={story} />
                ))}
            </Box>

            <Box sx={{ marginBottom: '2.5rem' }}>
                <CreateDataStoryCta variant="banner" />
            </Box>

            {/* Search belongs to this half: the community list is the one that grows without bound. */}
            <Typography sx={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'text.secondary' }}>
                From the community
            </Typography>
            <Typography sx={{ fontSize: '0.88rem', color: 'text.secondary', marginBottom: '0.9rem' }}>
                Published by users. Not reviewed by us — check the data source before you cite one.
            </Typography>

            <Paper
                elevation={0}
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    border: '1px solid rgba(0,0,0,0.16)',
                    borderRadius: '999px',
                    padding: '0.5rem 1.1rem',
                    marginBottom: '0.9rem',
                    '&:focus-within': { borderColor: 'primary.main', boxShadow: '0 0 0 3px rgba(0,119,182,0.12)' },
                }}
            >
                <SearchIcon sx={{ color: 'text.secondary' }} />
                <InputBase
                    fullWidth
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search community data stories — by subject, author, or the data they were built from"
                    sx={{ fontSize: '0.95rem' }}
                />
            </Paper>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
                <Chip
                    label="All topics"
                    size="small"
                    onClick={() => setTopic(null)}
                    color={topic === null ? 'primary' : 'default'}
                    variant={topic === null ? 'filled' : 'outlined'}
                />
                {TOPIC_SHELVES.map((shelfOption) => (
                    <Chip
                        key={shelfOption.label}
                        label={shelfOption.label}
                        size="small"
                        onClick={() => setTopic(shelfOption.label)}
                        color={topic === shelfOption.label ? 'primary' : 'default'}
                        variant={topic === shelfOption.label ? 'filled' : 'outlined'}
                    />
                ))}
                <Typography sx={{ fontSize: '0.82rem', color: 'text.secondary', marginLeft: 'auto' }}>
                    {results.length} of {COMMUNITY_STORIES.length} data stories
                </Typography>
            </Box>

            {results.length > 0 ? (
                <Box sx={{ borderTop: '1px solid rgba(0,0,0,0.07)' }}>
                    {results.map((story) => (
                        <StoryListItem key={story.slug} story={story} />
                    ))}
                </Box>
            ) : (
                <Box sx={{ textAlign: 'center', padding: '3rem 1rem', borderTop: '1px solid rgba(0,0,0,0.07)' }}>
                    <SearchOffIcon sx={{ fontSize: '2rem', color: 'text.secondary', opacity: 0.5 }} />
                    <Typography sx={{ fontWeight: 700, marginTop: '0.4rem' }}>No community data story matches that.</Typography>
                    <Typography sx={{ fontSize: '0.88rem', color: 'text.secondary' }}>
                        Nobody has written one yet — which is an opening, not a dead end.
                    </Typography>
                    <Box sx={{ marginTop: '1rem', display: 'flex', justifyContent: 'center' }}>
                        <CreateDataStoryCta variant="inline" />
                    </Box>
                </Box>
            )}
        </Box>
    );
};

export default R8FeaturedAndSearch;
