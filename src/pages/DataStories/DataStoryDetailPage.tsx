import {
    ArrowBack as ArrowBackIcon,
    Close as CloseIcon,
    InfoOutlined as InfoOutlinedIcon,
    OpenInNew as OpenInNewIcon,
} from '@mui/icons-material';
/**
 * PROTOTYPE — throwaway (issue #2025).
 *
 * A data story takes the whole viewport below the navbar: the navbar is the only Neurosynth
 * chrome a reader sees. Provenance has to live somewhere, so it is a floating pill that
 * expands — collapsed by default, so it costs no space but a community story is still
 * one click from the warning that we did not review it.
 */
import { Box, Button, Divider, IconButton, Paper, Typography } from '@mui/material';
import { NAVBAR_HEIGHT } from 'components/Navbar/Navbar';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { DataStory, getStoryBySlug } from './DataStories.mockData';
import { ProvenanceBadge } from './components/StoryCard';
import { AmygdalaAnxietyStory, InstitutionContributionsStory } from './stories/MockDashboards';

const VIEWPORT = `calc(100vh - ${NAVBAR_HEIGHT}px)`;

/** The only Hub affordance on the page. Collapsed it is a 40px circle in the corner. */
const StoryOverlay: React.FC<{ story: DataStory }> = ({ story }) => {
    const [open, setOpen] = useState(false);

    if (!open) {
        return (
            <Box sx={{ position: 'absolute', left: '14px', bottom: '14px', display: 'flex', gap: '0.5rem' }}>
                <IconButton
                    component={Link}
                    to="/data-stories"
                    size="small"
                    sx={{ backgroundColor: 'rgba(255,255,255,0.92)', boxShadow: '0 2px 10px rgba(0,0,0,0.2)' }}
                >
                    <ArrowBackIcon fontSize="small" />
                </IconButton>
                <IconButton
                    size="small"
                    onClick={() => setOpen(true)}
                    sx={{ backgroundColor: 'rgba(255,255,255,0.92)', boxShadow: '0 2px 10px rgba(0,0,0,0.2)' }}
                >
                    <InfoOutlinedIcon fontSize="small" />
                </IconButton>
            </Box>
        );
    }

    return (
        <Paper
            elevation={6}
            sx={{
                position: 'absolute',
                left: '14px',
                bottom: '14px',
                width: '420px',
                maxWidth: 'calc(100% - 28px)',
                padding: '1rem 1.1rem',
                borderRadius: '14px',
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <Box sx={{ flex: 1 }}>
                    <ProvenanceBadge story={story} />
                    <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', marginTop: '0.4rem', lineHeight: 1.25 }}>
                        {story.title}
                    </Typography>
                </Box>
                <IconButton size="small" onClick={() => setOpen(false)}>
                    <CloseIcon fontSize="small" />
                </IconButton>
            </Box>

            <Typography sx={{ fontSize: '0.84rem', color: 'text.secondary', marginTop: '0.35rem' }}>
                {story.author} · {story.affiliation} · {story.updated}
            </Typography>
            <Typography sx={{ fontSize: '0.78rem', fontFamily: 'monospace', color: 'text.secondary', marginTop: '0.4rem' }}>
                {story.dataSource.join('  ·  ')}
            </Typography>

            {story.provenance === 'community' && (
                <>
                    <Divider sx={{ margin: '0.7rem 0' }} />
                    <Typography sx={{ fontSize: '0.78rem', color: 'text.secondary' }}>
                        Written by a Neurosynth user, not by the Neurosynth team. Its queries and conclusions have not
                        been reviewed by us.
                    </Typography>
                </>
            )}

            <Box sx={{ display: 'flex', gap: '0.5rem', marginTop: '0.8rem' }}>
                <Button
                    component={Link}
                    to="/data-stories"
                    size="small"
                    startIcon={<ArrowBackIcon />}
                    sx={{ textTransform: 'none' }}
                >
                    All data stories
                </Button>
                {story.render.kind === 'iframe' && (
                    <Button
                        size="small"
                        endIcon={<OpenInNewIcon />}
                        href={story.render.url}
                        target="_blank"
                        rel="noreferrer"
                        sx={{ textTransform: 'none' }}
                    >
                        Open standalone
                    </Button>
                )}
            </Box>
        </Paper>
    );
};

const DataStoryDetailPage = () => {
    const { slug } = useParams<{ slug: string }>();
    const story = getStoryBySlug(slug);

    if (!story) {
        return (
            <Box sx={{ maxWidth: '900px', margin: '3rem auto' }}>
                <Typography sx={{ fontSize: '1.2rem', fontWeight: 700 }}>No such data story.</Typography>
                <Button component={Link} to="/data-stories" startIcon={<ArrowBackIcon />} sx={{ marginTop: '1rem' }}>
                    Back to data stories
                </Button>
            </Box>
        );
    }

    return (
        <Box sx={{ height: VIEWPORT, position: 'relative', backgroundColor: '#fff', overflow: 'hidden' }}>
            {story.render.kind === 'iframe' && (
                <iframe
                    title={story.title}
                    src={story.render.url}
                    sandbox="allow-scripts allow-same-origin allow-popups"
                    style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
                />
            )}

            {/* No padding: a story owns its whole canvas, including its background. One of
                the two mocks is light and one is dark edge-to-edge, which is the point. */}
            {story.render.kind === 'component' && (
                <Box sx={{ height: '100%', overflowY: 'auto' }}>
                    {story.render.component === 'amygdala' ? (
                        <AmygdalaAnxietyStory />
                    ) : (
                        <InstitutionContributionsStory />
                    )}
                </Box>
            )}

            {story.render.kind === 'placeholder' && (
                <Box
                    sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center',
                        padding: '2rem',
                        backgroundColor: 'rgba(0,0,0,0.015)',
                    }}
                >
                    <Typography sx={{ fontWeight: 700, fontSize: '1.05rem' }}>Not built for this prototype</Typography>
                    <Typography sx={{ fontSize: '0.88rem', color: 'text.secondary', marginTop: '0.3rem', maxWidth: '520px' }}>
                        Three stories have content: the Cognitive Construct Atlas, Amygdala activation across anxiety
                        disorders, and Contributions per institution.
                    </Typography>
                </Box>
            )}

            <StoryOverlay story={story} />
        </Box>
    );
};

export default DataStoryDetailPage;
