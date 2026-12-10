/**
 * PROTOTYPE — throwaway (issue #2025).
 * R7: two columns side by side — our reference set pinned left, a live community feed right.
 * Curated work stays permanently visible instead of scrolling away, and the feed can grow
 * without pushing anything off the page. The cost is that neither column gets much width.
 */
import { Verified as VerifiedIcon } from '@mui/icons-material';
import { Box, Paper, Typography } from '@mui/material';
import { CreateDataStoryCta } from 'pages/Hub/components/HubPrimitives';
import { useNavigate } from 'react-router-dom';
import { COMMUNITY_STORIES, FEATURED_STORIES, fakeViews } from '../DataStories.mockData';
import { StoryThumbnail } from '../components/StoryCard';

const R7TwoColumnFeed = () => {
    const navigate = useNavigate();

    return (
        <Box sx={{ maxWidth: '1180px', margin: '0 auto' }}>
            <Typography sx={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '1.4rem' }}>
                Data stories
            </Typography>

            <Box sx={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: '2.2rem', alignItems: 'start' }}>
                <Paper
                    elevation={0}
                    sx={{
                        position: 'sticky',
                        top: '1rem',
                        border: '1px solid rgba(0,119,182,0.25)',
                        backgroundColor: 'rgba(0,119,182,0.04)',
                        borderRadius: '14px',
                        padding: '1.1rem',
                    }}
                >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.2rem' }}>
                        <VerifiedIcon sx={{ fontSize: '1rem', color: '#0077b6' }} />
                        <Typography sx={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#0077b6' }}>
                            Maintained by us
                        </Typography>
                    </Box>
                    <Typography sx={{ fontSize: '0.82rem', color: 'text.secondary', marginBottom: '0.9rem' }}>
                        Always current with the corpus. Safe to cite.
                    </Typography>
                    {FEATURED_STORIES.map((story) => (
                        <Box
                            key={story.slug}
                            onClick={() => navigate(`/data-stories/${story.slug}`)}
                            sx={{
                                display: 'flex',
                                gap: '0.75rem',
                                padding: '0.6rem 0',
                                borderTop: '1px solid rgba(0,0,0,0.08)',
                                cursor: 'pointer',
                                '&:hover .title': { color: '#0077b6' },
                            }}
                        >
                            <Box sx={{ width: '72px', flexShrink: 0 }}>
                                <StoryThumbnail story={story} height={54} />
                            </Box>
                            <Box>
                                <Typography className="title" sx={{ fontWeight: 700, fontSize: '0.88rem', lineHeight: 1.3 }}>
                                    {story.title}
                                </Typography>
                                <Typography sx={{ fontSize: '0.74rem', color: 'text.secondary' }}>
                                    {story.updated}
                                </Typography>
                            </Box>
                        </Box>
                    ))}
                    <Box sx={{ marginTop: '1rem' }}>
                        <CreateDataStoryCta variant="inline" />
                    </Box>
                </Paper>

                <Box>
                    <Typography sx={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'text.secondary' }}>
                        Community feed
                    </Typography>
                    <Typography sx={{ fontSize: '0.84rem', color: 'text.secondary', marginBottom: '1rem' }}>
                        Newest first. Not reviewed by the Neurosynth team.
                    </Typography>

                    {COMMUNITY_STORIES.map((story) => (
                        <Paper
                            key={story.slug}
                            elevation={0}
                            onClick={() => navigate(`/data-stories/${story.slug}`)}
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: '150px 1fr',
                                gap: '1rem',
                                border: '1px solid rgba(0,0,0,0.1)',
                                borderRadius: '14px',
                                padding: '0.8rem',
                                marginBottom: '0.9rem',
                                cursor: 'pointer',
                                '&:hover': { borderColor: story.accent },
                            }}
                        >
                            <StoryThumbnail story={story} height={102} />
                            <Box>
                                <Typography sx={{ fontWeight: 700, fontSize: '1rem' }}>{story.title}</Typography>
                                <Typography sx={{ fontSize: '0.84rem', color: 'text.secondary', lineHeight: 1.45, marginTop: '0.2rem' }}>
                                    {story.blurb}
                                </Typography>
                                <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary', marginTop: '0.5rem' }}>
                                    {story.author} · {story.affiliation} · {story.updated} ·{' '}
                                    {fakeViews(story.slug).toLocaleString()} views
                                </Typography>
                            </Box>
                        </Paper>
                    ))}
                </Box>
            </Box>
        </Box>
    );
};

export default R7TwoColumnFeed;
