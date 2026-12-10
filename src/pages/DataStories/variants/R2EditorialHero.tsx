/**
 * PROTOTYPE — throwaway (issue #2025).
 * R2: one story is the front page. A publication picks an editor's choice and runs it big;
 * the bet is that a single compelling story converts better than nine equal cards.
 */
import { ArrowForward as ArrowForwardIcon } from '@mui/icons-material';
import { Box, Button, Typography } from '@mui/material';
import { CreateDataStoryCta } from 'pages/Hub/components/HubPrimitives';
import { useNavigate } from 'react-router-dom';
import { ALL_STORIES, FEATURED_STORIES } from '../DataStories.mockData';
import { ProvenanceBadge, StoryCard, StoryThumbnail } from '../components/StoryCard';

const R2EditorialHero = () => {
    const navigate = useNavigate();
    const hero = FEATURED_STORIES[0];
    const rest = ALL_STORIES.filter((story) => story.slug !== hero.slug);

    return (
        <Box sx={{ maxWidth: '1180px', margin: '0 auto' }}>
            <Typography sx={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'text.secondary' }}>
                Neurosynth Data Stories · Editor's pick
            </Typography>

            <Box
                onClick={() => navigate(`/data-stories/${hero.slug}`)}
                sx={{
                    display: 'grid',
                    gridTemplateColumns: '1.15fr 1fr',
                    gap: '2rem',
                    alignItems: 'center',
                    cursor: 'pointer',
                    padding: '1.5rem 0 2.5rem',
                    borderBottom: '1px solid rgba(0,0,0,0.08)',
                    marginBottom: '2.5rem',
                }}
            >
                <Box>
                    <ProvenanceBadge story={hero} size="medium" />
                    <Typography sx={{ fontSize: '2.6rem', fontWeight: 800, lineHeight: 1.08, letterSpacing: '-0.03em', marginTop: '0.7rem' }}>
                        {hero.title}
                    </Typography>
                    <Typography sx={{ fontSize: '1.05rem', color: 'text.secondary', marginTop: '0.7rem', lineHeight: 1.5 }}>
                        {hero.blurb}
                    </Typography>
                    <Typography sx={{ fontSize: '0.8rem', fontFamily: 'monospace', color: 'text.secondary', marginTop: '0.8rem' }}>
                        {hero.dataSource.join('  ·  ')}
                    </Typography>
                    <Button
                        endIcon={<ArrowForwardIcon />}
                        variant="contained"
                        sx={{ textTransform: 'none', marginTop: '1.2rem', borderRadius: '999px', paddingX: '1.4rem' }}
                    >
                        Open the atlas
                    </Button>
                </Box>
                <StoryThumbnail story={hero} height={320} />
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <Typography sx={{ fontSize: '1.3rem', fontWeight: 800 }}>More data stories</Typography>
                <Typography sx={{ fontSize: '0.82rem', color: 'text.secondary' }}>
                    Curated and community, newest first
                </Typography>
            </Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2.5rem' }}>
                {rest.map((story) => (
                    <StoryCard key={story.slug} story={story} thumbnailHeight={118} />
                ))}
            </Box>

            <CreateDataStoryCta variant="banner" />
        </Box>
    );
};

export default R2EditorialHero;
