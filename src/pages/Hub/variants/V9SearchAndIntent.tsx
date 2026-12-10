/**
 * PROTOTYPE variant 9 (issue #2025) — the working direction.
 *
 * Pulls together what survived review of 1–8: V1's search box and stats band at the top,
 * V4's intent grouping in the middle, V8's featured data stories at the bottom.
 *
 * Two arguments it makes that none of the earlier variants do:
 * 1. Data stories are a destination, not the headline. They sit below the fold in a carousel,
 *    so they can grow without taking over the page.
 * 2. A group leads with its headline routes and lists the rest as alternatives, rather than
 *    a flat row of peers. "Create a meta-analysis" is one job with two headline routes —
 *    by hand in Compose, or with Synthesizer — and saying which is manual and which is AI
 *    is the whole point of listing them together.
 *
 * No decorative imagery anywhere: the only image is the Neurosynth logo.
 */
import { ArrowForward as ArrowForwardIcon } from '@mui/icons-material';
import { Box, Chip, Paper, Typography } from '@mui/material';
import { FEATURED_STORIES, COMMUNITY_STORIES } from 'pages/DataStories/DataStories.mockData';
import { useNavigate } from 'react-router-dom';
import { HubDestination, HUB_SECTIONS } from '../Hub.mockData';
import { StoryCarousel } from '../components/DataStoryCarousel';
import { ComingSoonTag, CreateDataStoryCta, DestinationIcon, HubSearch, HubStats } from '../components/HubPrimitives';

const RouteTag: React.FC<{ tag: NonNullable<HubDestination['tag']> }> = ({ tag }) => (
    <Chip
        label={tag}
        size="small"
        sx={{
            height: '18px',
            fontSize: '0.62rem',
            fontWeight: 800,
            letterSpacing: '0.04em',
            backgroundColor: tag === 'AI' ? 'rgba(193,68,107,0.12)' : 'rgba(0,0,0,0.06)',
            color: tag === 'AI' ? '#c1446b' : 'rgba(0,0,0,0.55)',
        }}
    />
);

/** The headline action of a section. */
const PrimaryAction: React.FC<{ destination: HubDestination }> = ({ destination }) => {
    const navigate = useNavigate();
    const live = destination.href !== null;

    return (
        <Paper
            elevation={0}
            onClick={() => destination.href && navigate(destination.href)}
            sx={{
                padding: '1.1rem 1.2rem',
                borderRadius: '12px',
                border: '1px solid',
                borderColor: `${destination.accent}44`,
                backgroundColor: `${destination.accent}0a`,
                cursor: live ? 'pointer' : 'default',
                transition: 'border-color 120ms, background-color 120ms',
                '&:hover': live
                    ? { borderColor: destination.accent, backgroundColor: `${destination.accent}14` }
                    : undefined,
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.3rem' }}>
                <Box sx={{ color: destination.accent, display: 'flex' }}>
                    <DestinationIcon icon={destination.icon} />
                </Box>
                <Typography sx={{ fontWeight: 700, fontSize: '1.02rem' }}>{destination.label}</Typography>
                {destination.tag && <RouteTag tag={destination.tag} />}
            </Box>
            <Typography sx={{ fontSize: '0.86rem', color: 'text.secondary', lineHeight: 1.5 }}>
                {destination.blurb}
            </Typography>
            {destination.note && (
                <Typography
                    sx={{ fontSize: '0.76rem', color: destination.accent, marginTop: '0.45rem', fontWeight: 600 }}
                >
                    {destination.note}
                </Typography>
            )}
        </Paper>
    );
};

/** An alternative route to the same job: one compact row, so it reads as subordinate. */
const SecondaryAction: React.FC<{ destination: HubDestination }> = ({ destination }) => {
    const navigate = useNavigate();
    const live = destination.href !== null;

    return (
        <Box
            onClick={() => destination.href && navigate(destination.href)}
            sx={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.6rem',
                padding: '0.6rem 0.4rem',
                borderTop: '1px solid rgba(0,0,0,0.07)',
                cursor: live ? 'pointer' : 'default',
                opacity: live ? 1 : 0.72,
                '&:hover': live ? { backgroundColor: 'rgba(0,0,0,0.025)' } : undefined,
            }}
        >
            <Box sx={{ color: destination.accent, display: 'flex', paddingTop: '2px' }}>
                <DestinationIcon icon={destination.icon} fontSize="small" />
            </Box>
            <Box sx={{ flex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                    <Typography sx={{ fontWeight: 600, fontSize: '0.9rem' }}>{destination.label}</Typography>
                    {destination.tag && <RouteTag tag={destination.tag} />}
                    {!live && <ComingSoonTag />}
                </Box>
                <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary', lineHeight: 1.45 }}>
                    {destination.short}
                </Typography>
                {destination.note && (
                    <Typography sx={{ fontSize: '0.72rem', color: 'text.secondary', fontStyle: 'italic' }}>
                        {destination.note}
                    </Typography>
                )}
            </Box>
        </Box>
    );
};

const V9SearchAndIntent = () => {
    const navigate = useNavigate();
    const carouselStories = [...FEATURED_STORIES, ...COMMUNITY_STORIES];

    return (
        <Box sx={{ maxWidth: '1100px', margin: '0 auto' }}>
            {/* 1. Search first. Most arrivals have a query, and the stats say what it will search. */}
            <Box sx={{ textAlign: 'center', paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
                    <Box component="img" src={`${import.meta.env.BASE_URL}static/synth.png`} alt="" sx={{ width: '52px', height: '52px' }} />
                    <Typography sx={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.025em' }}>
                        Neurosynth
                    </Typography>
                </Box>
                <Typography
                    sx={{ fontSize: '1.05rem', color: 'text.secondary', marginTop: '0.3rem', marginBottom: '1.75rem' }}
                >
                    Fifteen years of neuroimaging literature, already synthesised.
                </Typography>

                <Box sx={{ maxWidth: '700px', margin: '0 auto 0.75rem' }}>
                    <HubSearch size="hero" />
                </Box>
                <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary', marginBottom: '2.25rem' }}>
                    Try <em>working memory</em>, <em>amygdala</em>, or an MNI coordinate.
                </Typography>

                <HubStats />
            </Box>

            {/* 2. Intent columns. One job per column, with the routes to it underneath. */}
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '1.75rem',
                    paddingTop: '2.25rem',
                    paddingBottom: '3rem',
                    borderTop: '1px solid rgba(0,0,0,0.08)',
                }}
            >
                {HUB_SECTIONS.map((section) => (
                    <Box key={section.id} sx={{ display: 'flex', flexDirection: 'column' }}>
                        <Typography sx={{ fontSize: '1.08rem', fontWeight: 800, letterSpacing: '-0.01em' }}>
                            {section.title}
                        </Typography>
                        <Typography
                            sx={{
                                fontSize: '0.84rem',
                                color: 'text.secondary',
                                lineHeight: 1.45,
                                marginBottom: '0.9rem',
                                minHeight: '2.5rem',
                            }}
                        >
                            {section.subtitle}
                        </Typography>

                        {/* Headline routes: the section's primary, plus any child that asks for the
                            same emphasis. Everything else stays a compact alternative row. */}
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {[section.primary, ...section.children.filter((child) => child.emphasis === 'primary')].map(
                                (destination) => (
                                    <PrimaryAction key={destination.id} destination={destination} />
                                )
                            )}
                        </Box>

                        {section.children.some((child) => child.emphasis !== 'primary') && (
                            <Box sx={{ marginTop: '0.75rem' }}>
                                {section.children
                                    .filter((child) => child.emphasis !== 'primary')
                                    .map((child) => (
                                        <SecondaryAction key={child.id} destination={child} />
                                    ))}
                            </Box>
                        )}

                        {/* Data stories has no alternative routes, so the column carries the "write one" prompt
                            instead — the one place on the page that asks for a contribution. */}
                        {section.id === 'data-stories' && (
                            <Box sx={{ marginTop: '0.75rem' }}>
                                <CreateDataStoryCta variant="tile" />
                            </Box>
                        )}
                    </Box>
                ))}
            </Box>

            {/* 3. Data stories last, as a carousel: present, scannable, and unable to take over the page. */}
            <Box sx={{ borderTop: '1px solid rgba(0,0,0,0.08)', paddingTop: '2rem' }}>
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '0.9rem',
                    }}
                >
                    <Box>
                        <Typography sx={{ fontSize: '1.08rem', fontWeight: 800 }}>Featured data stories</Typography>
                        <Typography sx={{ fontSize: '0.85rem', color: 'text.secondary' }}>
                            Data stories built on this database. {carouselStories.length} published so far.
                        </Typography>
                    </Box>
                    <Box
                        onClick={() => navigate('/data-stories')}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                            cursor: 'pointer',
                            color: 'primary.main',
                            fontSize: '0.88rem',
                            fontWeight: 600,
                        }}
                    >
                        All data stories <ArrowForwardIcon sx={{ fontSize: '1rem' }} />
                    </Box>
                </Box>

                <StoryCarousel stories={carouselStories} />
            </Box>
        </Box>
    );
};

export default V9SearchAndIntent;
