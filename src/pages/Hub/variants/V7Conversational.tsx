import { NorthEast as NorthEastIcon } from '@mui/icons-material';
/**
 * PROTOTYPE variant 7 (issue #2025) — conversational.
 * Deliberately has NO search box. Bets that someone who doesn't know what's in the database
 * can't write a query yet, and needs to pick a sentence instead.
 */
import { Box, Paper, Typography } from '@mui/material';
import { COMMUNITY_STORIES, FEATURED_STORIES } from 'pages/DataStories/DataStories.mockData';
import { StoryListItem } from 'pages/DataStories/components/StoryCard';
import { useNavigate } from 'react-router-dom';
import { ALL_DESTINATIONS } from '../Hub.mockData';
import { ComingSoonTag, CreateDataStoryCta, DestinationIcon, HubStats } from '../components/HubPrimitives';

/** Each destination restated as something the user would say. */
const SENTENCES: Record<string, string> = {
    explore: 'I want to know what the literature says about a concept.',
    location: 'I have a coordinate and want to know what happens there.',
    'data-stories': 'I want to browse what other people have already found.',
    compose: 'I have a set of studies and want to meta-analyse them.',
    decode: 'I have a brain map and want to know what it means.',
    agents: 'I want to build something on top of all this data.',
};

const V7Conversational = () => {
    const navigate = useNavigate();

    return (
        <Box sx={{ maxWidth: '820px', margin: '0 auto' }}>
            <Box sx={{ paddingTop: '3.5rem', paddingBottom: '2rem' }}>
                <Typography sx={{ fontSize: '2.3rem', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
                    What do you want to find out?
                </Typography>
                <Typography sx={{ fontSize: '1.05rem', color: 'text.secondary', marginTop: '0.5rem' }}>
                    Pick the sentence that sounds most like your question.
                </Typography>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', marginBottom: '3rem' }}>
                {ALL_DESTINATIONS.map((destination) => {
                    const live = destination.href !== null;
                    return (
                        <Paper
                            key={destination.id}
                            elevation={0}
                            onClick={() => destination.href && navigate(destination.href)}
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1.1rem',
                                padding: '1.15rem 1.4rem',
                                border: '1px solid rgba(0,0,0,0.1)',
                                borderRadius: '12px',
                                cursor: live ? 'pointer' : 'default',
                                opacity: destination.emphasis === 'secondary' ? 0.78 : 1,
                                transition: 'border-color 120ms, background-color 120ms',
                                '&:hover': live
                                    ? { borderColor: destination.accent, backgroundColor: `${destination.accent}08` }
                                    : {},
                            }}
                        >
                            <Box sx={{ color: destination.accent, display: 'flex' }}>
                                <DestinationIcon icon={destination.icon} fontSize="large" />
                            </Box>
                            <Box sx={{ flex: 1 }}>
                                <Typography sx={{ fontSize: '1.08rem', fontWeight: 600, lineHeight: 1.35 }}>
                                    “{SENTENCES[destination.id]}”
                                </Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
                                    <Typography
                                        sx={{ fontSize: '0.78rem', color: destination.accent, fontWeight: 700 }}
                                    >
                                        {destination.label}
                                    </Typography>
                                    {!live && <ComingSoonTag />}
                                    {destination.note && (
                                        <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
                                            {destination.note}
                                        </Typography>
                                    )}
                                </Box>
                            </Box>
                            {live && <NorthEastIcon sx={{ color: 'rgba(0,0,0,0.25)' }} />}
                        </Paper>
                    );
                })}
            </Box>

            <Box sx={{ paddingBottom: '2.5rem' }}>
                <HubStats />
            </Box>

            <Box sx={{ marginBottom: '2.5rem' }}>
                <CreateDataStoryCta variant="card" />
            </Box>

            <Typography sx={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.4rem' }}>
                Or just read something
            </Typography>
            <Box sx={{ borderTop: '1px solid rgba(0,0,0,0.07)' }}>
                {[...FEATURED_STORIES, ...COMMUNITY_STORIES.slice(0, 2)].map((story) => (
                    <StoryListItem key={story.slug} story={story} />
                ))}
            </Box>
        </Box>
    );
};

export default V7Conversational;
