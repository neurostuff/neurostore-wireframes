/**
 * PROTOTYPE variant 10 (issue #2025) — the landing hero carrying the Hub.
 *
 * V9 argued the Hub is a quiet crossroads on a white page. This argues the opposite: that the
 * Hub IS the landing page, so it should look like one — the dark hero, the ONVOC search and
 * the spinning brain from /landing-proto, with V9's intent columns taking the place of the
 * three action buttons that used to sit under the search.
 *
 * Everything the visitor needs to orient themselves lives in the left column: the name, the
 * search, what the database holds, and what they can do with it. The brain owns the right
 * half and says nothing — it is there to be recognised, not read.
 *
 * Below the fold the page continues as the landing page always did: data stories, the
 * publication, the capability cards, the comparison and the sponsors. The claim is that the
 * Hub replaces the landing page's hero, not the rest of the page.
 */
import { Search } from '@mui/icons-material';
import { Autocomplete, Box, InputAdornment, TextField, Typography } from '@mui/material';
import onvocConfig from 'assets/config/onvoc-1.0.0.json';
import { NAVBAR_HEIGHT } from 'components/Navbar/Navbar';
import { COMMUNITY_STORIES, FEATURED_STORIES } from 'pages/DataStories/DataStories.mockData';
import { collectOnvocLeafLabels, getOnvocLeafIdByLabel, OnvocTreeNode } from 'pages/Explore/Explore.mockData';
import LandingExploreCarousel from 'pages/LandingPage/components/LandingExploreCarousel';
import LandingSections1684 from 'pages/LandingPage/components/LandingSections1684';
import { Fragment, FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HUB_SECTIONS, HUB_STATS, HubDestination } from '../Hub.mockData';
import { StoryCarousel } from '../components/DataStoryCarousel';
import { ComingSoonTag, DestinationIcon } from '../components/HubPrimitives';

const ONVOC_TREE = onvocConfig.tree as OnvocTreeNode[];
const ONVOC_SEARCH_OPTIONS = Array.from(new Set(collectOnvocLeafLabels(ONVOC_TREE))).sort((left, right) =>
    left.localeCompare(right)
);

/**
 * Each destination gets a light tint for use on the dark hero. The accents in Hub.mockData
 * are picked for white pages and go muddy on #0077b6, so they cannot be reused here. Keyed by
 * id with a white fallback, so a renamed destination loses its colour rather than breaking.
 */
const ON_DARK: Record<string, string> = {
    explore: '#8ed6ff',
    location: '#b9d7f0',
    decode: '#6fe3c4',
    'compose-manual': '#ffc27a',
    'compose-agent': '#ff9fb8',
    'auto-nima': '#b9c2ff',
    'data-stories': '#d0b8ff',
};

const tint = (destination: HubDestination) => ON_DARK[destination.id] ?? '#ffffff';

/**
 * One intent, in a third of the left column. Narrow enough that every line has to earn its
 * place: a heading, the primary action, and its alternatives as single rows.
 */
const HeroColumn: React.FC<{ section: (typeof HUB_SECTIONS)[number] }> = ({ section }) => {
    const navigate = useNavigate();
    const go = (destination: HubDestination) => destination.href && navigate(destination.href);
    const accent = tint(section.primary);

    // Three siblings, not a wrapper: the parent grid puts them on shared rows, so the
    // alternatives line up across columns however long each primary action's copy runs.
    return (
        <>
            {/* The coloured rule is what tells the three columns apart at a glance. */}
            <Typography
                sx={{
                    color: 'primary.contrastText',
                    fontWeight: 700,
                    fontSize: '0.92rem',
                    letterSpacing: '-0.01em',
                    paddingBottom: '0.6rem',
                    marginBottom: '0.25rem',
                    borderBottom: `2px solid ${accent}`,
                }}
            >
                {section.title}
            </Typography>

            <Box
                onClick={() => go(section.primary)}
                sx={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.65rem',
                    padding: '0.8rem 0.85rem',
                    borderRadius: '10px',
                    backgroundColor: `${accent}1f`,
                    border: `1px solid ${accent}3d`,
                    cursor: section.primary.href ? 'pointer' : 'default',
                    transition: 'background-color 140ms, border-color 140ms',
                    '&:hover': { backgroundColor: `${accent}33`, borderColor: `${accent}70` },
                }}
            >
                <Box sx={{ color: accent, display: 'flex', paddingTop: '1px' }}>
                    <DestinationIcon icon={section.primary.icon} fontSize="small" />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                    <Typography sx={{ color: 'primary.contrastText', fontWeight: 700, fontSize: '0.85rem', lineHeight: 1.35 }}>
                        {section.primary.label}
                    </Typography>
                    <Typography sx={{ color: 'rgba(255,255,255,0.72)', fontSize: '0.75rem', lineHeight: 1.45, marginTop: '0.15rem' }}>
                        {section.primary.short}
                    </Typography>
                </Box>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                {section.children.map((child) => {
                    const childAccent = tint(child);
                    return (
                        <Box
                            key={child.id}
                            onClick={() => go(child)}
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.55rem',
                                padding: '0.45rem 0.6rem',
                                borderRadius: '8px',
                                cursor: child.href ? 'pointer' : 'default',
                                transition: 'background-color 140ms',
                                '&:hover': child.href ? { backgroundColor: 'rgba(255,255,255,0.09)' } : undefined,
                            }}
                        >
                            <Box sx={{ color: child.href ? childAccent : 'rgba(255,255,255,0.4)', display: 'flex' }}>
                                <DestinationIcon icon={child.icon} fontSize="small" />
                            </Box>
                            <Typography
                                sx={{
                                    color: child.href ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.6)',
                                    fontSize: '0.79rem',
                                    lineHeight: 1.35,
                                }}
                            >
                                {child.label}
                            </Typography>
                            {child.tag === 'AI' && (
                                <Box
                                    sx={{
                                        paddingX: '0.35rem',
                                        borderRadius: '999px',
                                        backgroundColor: `${childAccent}2e`,
                                        color: childAccent,
                                        fontSize: '0.58rem',
                                        fontWeight: 800,
                                        letterSpacing: '0.06em',
                                        lineHeight: '15px',
                                    }}
                                >
                                    AI
                                </Box>
                            )}
                            {!child.href && <ComingSoonTag tone="dark" />}
                        </Box>
                    );
                })}
            </Box>
        </>
    );
};

const V10LandingHero = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const stories = [...FEATURED_STORIES, ...COMMUNITY_STORIES];

    const goToSearch = (raw: string) => {
        const trimmed = raw.trim();
        if (!trimmed) {
            navigate('/explore');
            return;
        }
        const leafId = getOnvocLeafIdByLabel(ONVOC_TREE, trimmed);
        navigate(leafId ? `/explore?onvoc=${encodeURIComponent(leafId)}` : `/explore?q=${encodeURIComponent(trimmed)}`);
    };

    return (
        <Box>
            {/* SECTION ONE — one viewport, no scrolling. */}
            <Box
                sx={{
                    height: `calc(100vh - ${NAVBAR_HEIGHT}px)`,
                    minHeight: '720px',
                    backgroundColor: 'primary.main',
                    display: 'flex',
                    alignItems: 'stretch',
                }}
            >
                {/* Left: everything you read. */}
                <Box
                    sx={{
                        flex: '1 1 62%',
                        minWidth: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        paddingLeft: '6vw',
                        paddingRight: '2.5rem',
                        // Clears the variant switcher while this is still a prototype.
                        paddingBottom: '3rem',
                    }}
                >
                    <Typography
                        variant="h1"
                        sx={{
                            color: 'primary.contrastText',
                            fontWeight: 800,
                            fontSize: '2rem',
                            letterSpacing: '-0.02em',
                            lineHeight: 1.2,
                        }}
                    >
                        Welcome to neurosynth
                    </Typography>
                    <Typography variant="h5" color="primary.contrastText" sx={{ mt: 0.5, mb: 2, opacity: 0.9 }}>
                        A free and open platform for neuroimaging meta-analysis
                    </Typography>

                    <Box
                        component="form"
                        onSubmit={(event: FormEvent) => {
                            event.preventDefault();
                            goToSearch(searchQuery);
                        }}
                    >
                        <Autocomplete
                            freeSolo
                            options={ONVOC_SEARCH_OPTIONS}
                            inputValue={searchQuery}
                            onInputChange={(_event, value) => setSearchQuery(value)}
                            onChange={(_event, value) => {
                                if (value == null) return;
                                setSearchQuery(value);
                                goToSearch(value);
                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    fullWidth
                                    placeholder="Search for brain maps, tasks, or terms…"
                                    inputProps={{ ...params.inputProps, 'aria-label': 'Search brain maps' }}
                                    InputProps={{
                                        ...params.InputProps,
                                        startAdornment: (
                                            <>
                                                <InputAdornment position="start">
                                                    <Search sx={{ color: 'primary.main' }} />
                                                </InputAdornment>
                                                {params.InputProps.startAdornment}
                                            </>
                                        ),
                                    }}
                                    sx={{
                                        backgroundColor: 'common.white',
                                        borderRadius: 1.5,
                                        boxShadow: '0 10px 30px rgba(0, 40, 70, 0.18)',
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: 1.5,
                                            fontSize: '1.05rem',
                                            backgroundColor: 'common.white',
                                            '& fieldset': { borderColor: 'transparent' },
                                            '&:hover fieldset': { borderColor: 'transparent' },
                                            '&.Mui-focused fieldset': { borderColor: 'rgba(255,255,255,0.55)' },
                                        },
                                    }}
                                />
                            )}
                        />
                    </Box>

                    {/* Stats sit directly under the search: they say what you are searching
                        before you type. */}
                    <Box sx={{ display: 'flex', gap: '2.25rem', marginTop: '1.4rem', flexWrap: 'wrap' }}>
                        {HUB_STATS.map((stat) => (
                            <Box key={stat.label}>
                                <Typography
                                    sx={{ color: 'primary.contrastText', fontSize: '1.4rem', fontWeight: 700, lineHeight: 1.1 }}
                                >
                                    {stat.value}
                                </Typography>
                                <Typography
                                    sx={{
                                        color: 'rgba(255,255,255,0.6)',
                                        fontSize: '0.68rem',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.08em',
                                    }}
                                >
                                    {stat.label}
                                </Typography>
                            </Box>
                        ))}
                    </Box>

                    {/* The gap is the point: the search and the columns are two separate offers,
                        and running them together would read as one crowded block. */}
                    <Box
                        sx={{
                            display: 'grid',
                            gridAutoFlow: 'column',
                            // minmax(0, 1fr), not 1fr: the nowrap-free labels still have a wide
                            // min-content, and plain 1fr lets the busier columns steal width
                            // from the third until it is visibly narrower.
                            gridAutoColumns: 'minmax(0, 1fr)',
                            gridTemplateRows: 'auto auto auto',
                            columnGap: '1.5rem',
                            rowGap: '0.55rem',
                            marginTop: '3.5rem',
                        }}
                    >
                        {HUB_SECTIONS.map((section) => (
                            <Fragment key={section.id}>
                                <HeroColumn section={section} />
                            </Fragment>
                        ))}
                    </Box>
                </Box>

                {/* Right: the brain, and nothing to read. Inset top and bottom rather than run
                    full height — a black slab the full depth of the viewport reads as a second
                    page stuck to the side of the first. */}
                <Box
                    sx={{
                        flex: '0 0 38%',
                        alignSelf: 'center',
                        height: 'min(68%, 520px)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: '#000',
                        borderTopLeftRadius: '200px',
                        borderBottomLeftRadius: '200px',
                        paddingLeft: '4rem',
                        overflow: 'hidden',
                    }}
                >
                    <Box
                        sx={{
                            width: '80%',
                            '& .MuiTypography-root': { color: 'common.white', fontSize: '1.2rem', fontWeight: 500 },
                            '& a': { color: 'common.white !important', fontWeight: 700, fontSize: '1.2rem' },
                        }}
                    >
                        <LandingExploreCarousel variant="fillWidth" />
                    </Box>
                </Box>
            </Box>

            {/* SECTION TWO — below the fold, on white, deliberately a separate page beat. */}
            <Box sx={{ maxWidth: '1100px', margin: '0 auto', padding: '3.5rem 0 2.5rem' }}>
                <Box
                    sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '1.25rem' }}
                >
                    <Box>
                        <Typography sx={{ fontSize: '1.4rem', fontWeight: 800 }}>Data stories</Typography>
                        <Typography sx={{ fontSize: '0.9rem', color: 'text.secondary' }}>
                            Interactive dashboards built on this database. {stories.length} published so far.
                        </Typography>
                    </Box>
                    <Typography
                        onClick={() => navigate('/data-stories')}
                        sx={{ cursor: 'pointer', color: 'primary.main', fontSize: '0.9rem', fontWeight: 600 }}
                    >
                        All data stories →
                    </Typography>
                </Box>
                <StoryCarousel stories={stories} />
            </Box>

            {/* SECTIONS THREE AND ON — the rest of the landing page, unchanged. */}
            <LandingSections1684 />
        </Box>
    );
};

export default V10LandingHero;
