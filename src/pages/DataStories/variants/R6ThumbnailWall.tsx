/**
 * PROTOTYPE — throwaway (issue #2025).
 * R6: the pictures do the work. Thumbnails at full tile size, text only on hover. The bet is
 * that a data story is a visual object and a screenshot says more than a paragraph —
 * which also makes it the variant most dependent on authors producing a decent thumbnail.
 */
import { Box, Chip, Typography } from '@mui/material';
import { CreateDataStoryCta } from 'pages/Hub/components/HubPrimitives';
import { useNavigate } from 'react-router-dom';
import { ALL_STORIES, TOPIC_SHELVES } from '../DataStories.mockData';
import { StoryThumbnail } from '../components/StoryCard';

const R6ThumbnailWall = () => {
    const navigate = useNavigate();

    return (
        <Box sx={{ maxWidth: '1180px', margin: '0 auto' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', paddingBottom: '1.2rem' }}>
                <Typography sx={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.02em' }}>Data stories</Typography>
                <Box sx={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <Chip label="All" size="small" sx={{ fontWeight: 700 }} color="primary" />
                    <Chip label="Curated" size="small" variant="outlined" />
                    <Chip label="Community" size="small" variant="outlined" />
                    {TOPIC_SHELVES.map((shelf) => (
                        <Chip key={shelf.label} label={shelf.label} size="small" variant="outlined" />
                    ))}
                </Box>
            </Box>

            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '1rem',
                    marginBottom: '2.5rem',
                }}
            >
                {ALL_STORIES.map((story, index) => (
                    <Box
                        key={story.slug}
                        onClick={() => navigate(`/data-stories/${story.slug}`)}
                        sx={{
                            position: 'relative',
                            borderRadius: '14px',
                            overflow: 'hidden',
                            cursor: 'pointer',
                            gridRow: index % 5 === 0 ? 'span 2' : 'span 1',
                            '&:hover .overlay': { opacity: 1 },
                        }}
                    >
                        <StoryThumbnail story={story} height={index % 5 === 0 ? 384 : 184} />
                        <Box
                            className="overlay"
                            sx={{
                                position: 'absolute',
                                inset: 0,
                                opacity: 0,
                                transition: 'opacity 140ms',
                                background: 'linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.25) 55%, rgba(0,0,0,0) 100%)',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'flex-end',
                                padding: '1rem',
                            }}
                        >
                            <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1rem', lineHeight: 1.25 }}>
                                {story.title}
                            </Typography>
                            <Typography sx={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.78rem', marginTop: '0.2rem' }}>
                                {story.provenance === 'curated' ? 'Curated by Neurosynth' : `${story.author} · ${story.affiliation}`}
                            </Typography>
                        </Box>
                        {story.provenance === 'curated' && (
                            <Chip
                                label="Curated"
                                size="small"
                                sx={{
                                    position: 'absolute',
                                    top: '10px',
                                    left: '10px',
                                    height: '20px',
                                    fontSize: '0.65rem',
                                    fontWeight: 800,
                                    backgroundColor: 'rgba(255,255,255,0.92)',
                                }}
                            />
                        )}
                    </Box>
                ))}
            </Box>

            <CreateDataStoryCta variant="banner" />
        </Box>
    );
};

export default R6ThumbnailWall;
