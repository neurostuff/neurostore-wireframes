/**
 * PROTOTYPE — throwaway (issue #2025).
 * This is the root route on this branch. It replaces the real landing page on purpose:
 * 2025-hub-prototype is a reference branch for reviewing layouts, not a working app.
 */
import { Box, Chip, Paper, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { HUB_VARIANTS } from 'pages/Hub/HubPage';
import { DATA_STORIES_VARIANTS } from 'pages/DataStories/DataStoriesPage';
import { COMMUNITY_STORIES, FEATURED_STORIES } from 'pages/DataStories/DataStories.mockData';

type PrototypeCard = {
    url: string;
    title: string;
    description: string;
    /** Short status note, e.g. what is real and what is faked. */
    note?: string;
    accent: string;
};

const Card: React.FC<{ card: PrototypeCard }> = ({ card }) => (
    <Paper
        elevation={0}
        component={Link}
        to={card.url}
        sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.4rem',
            padding: '1.1rem 1.25rem',
            border: '1px solid rgba(0,0,0,0.1)',
            borderLeft: `4px solid ${card.accent}`,
            borderRadius: '10px',
            textDecoration: 'none',
            color: 'inherit',
            height: '100%',
            transition: 'transform 120ms, border-color 120ms, box-shadow 120ms',
            '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
            },
        }}
    >
        <Typography sx={{ fontWeight: 700, fontSize: '1rem', lineHeight: 1.3 }}>{card.title}</Typography>
        <Typography sx={{ fontFamily: 'monospace', fontSize: '0.78rem', color: card.accent }}>{card.url}</Typography>
        <Typography sx={{ fontSize: '0.85rem', color: 'text.secondary', lineHeight: 1.5, flex: 1 }}>
            {card.description}
        </Typography>
        {card.note && (
            <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary', fontStyle: 'italic' }}>
                {card.note}
            </Typography>
        )}
    </Paper>
);

const Section: React.FC<{ title: string; blurb: string; cards: PrototypeCard[]; columns?: number }> = ({
    title,
    blurb,
    cards,
    columns = 3,
}) => (
    <Box sx={{ marginBottom: '2.75rem' }}>
        <Typography sx={{ fontSize: '1.25rem', fontWeight: 800 }}>{title}</Typography>
        <Typography sx={{ fontSize: '0.9rem', color: 'text.secondary', marginBottom: '1.1rem', maxWidth: '72ch' }}>
            {blurb}
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: '1rem' }}>
            {cards.map((card) => (
                <Card key={card.url} card={card} />
            ))}
        </Box>
    </Box>
);

const HUB_ACCENTS = ['#0077b6', '#5f4b8b', '#2a9d8f', '#ef8a24', '#c1446b', '#457b9d', '#6a7fdb', '#8d6e63'];

/** Variant 9 is the chosen direction; 1–8 are the exploration it came out of. */
const WORKING_HUB_VARIANT = 10;

const hubCards: PrototypeCard[] = HUB_VARIANTS.map((variant, index) => ({
    url: `/hub?v=${variant.id}`,
    title: `${variant.id}. ${variant.name}`,
    description: variant.thesis,
    note: variant.id === WORKING_HUB_VARIANT ? '← the one we are working on' : undefined,
    accent: variant.id === WORKING_HUB_VARIANT ? '#0077b6' : HUB_ACCENTS[index % HUB_ACCENTS.length],
})).sort((a, b) => Number(b.note !== undefined) - Number(a.note !== undefined));

const WORKING_DATA_STORIES_VARIANT = 8;

const dataStoryCards: PrototypeCard[] = DATA_STORIES_VARIANTS.map((variant, index) => ({
    url: `/data-stories?v=${variant.id}`,
    title: `${variant.id}. ${variant.name}`,
    description: variant.thesis,
    note: variant.id === WORKING_DATA_STORIES_VARIANT ? '← the one we are working on' : undefined,
    accent: variant.id === WORKING_DATA_STORIES_VARIANT ? '#0077b6' : HUB_ACCENTS[index % HUB_ACCENTS.length],
})).sort((a, b) => Number(b.note !== undefined) - Number(a.note !== undefined));

const storyCards: PrototypeCard[] = [...FEATURED_STORIES, ...COMMUNITY_STORIES]
    .filter((story) => story.render.kind !== 'placeholder')
    .map((story) => ({
        url: `/data-stories/${story.slug}`,
        title: story.title,
        description: story.blurb,
        note:
            story.render.kind === 'iframe'
                ? 'Live iframe of the real published atlas'
                : 'Mock dashboard, standing in for an agent-built story',
        accent: story.accent,
    }));

const PrototypeIndexPage = () => (
    <Box sx={{ maxWidth: '1120px', margin: '0 auto', paddingBottom: '5rem' }}>
        <Box sx={{ padding: '2rem 0 2.5rem' }}>
            <Chip
                label="Reference branch · issue #2025"
                size="small"
                sx={{
                    backgroundColor: 'rgba(239,138,36,0.15)',
                    color: '#8a4b00',
                    fontWeight: 700,
                    marginBottom: '0.7rem',
                }}
            />
            <Typography sx={{ fontSize: '2.2rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
                Neurosynth Hub — prototypes
            </Typography>
            <Typography sx={{ fontSize: '1rem', color: 'text.secondary', maxWidth: '74ch', marginTop: '0.4rem' }}>
                Throwaway layouts for review. The question they exist to answer: is the Hub a search box, a showcase,
                or a console? Everything runs on mock data, desktop widths, logged out. This branch is not a working
                app — the real landing page has been replaced by this index.
            </Typography>
        </Box>

        <Section
            title="The Hub crossroads"
            blurb="Ten takes on the same content: a search box, the destinations grouped by intent, curated and community data stories, and a 'build your own' prompt. Variant 10 is the current direction; the rest are the exploration it came out of. Each page has a switcher bar pinned at the bottom."
            cards={hubCards}
        />

        <Section
            title="The data stories gallery"
            blurb="Eight takes on the home of data stories. The argument between them: does the gallery organise by who wrote a story, by what it is about, or by what someone searched for? Variant 8 won, so /data-stories now opens straight on it with no switcher — the rest are still reachable from these cards."
            cards={dataStoryCards}
        />

        <Section
            title="A data story, opened"
            blurb="A story takes the whole viewport below the navbar — no Hub chrome around it. Provenance lives in a pill in the bottom-left corner that expands on click. Six further stories exist in the gallery as deliberate placeholders, to show how a sparse list reads at launch."
            columns={3}
            cards={storyCards}
        />

        <Section
            title="Destinations"
            blurb="The places the Hub routes you to. Decode and Search by location appear on the crossroads as inert tiles — they keep it at its real density without pretending the features exist."
            cards={[
                {
                    url: '/landing-proto',
                    title: 'Landing page',
                    description:
                        "The live landing page with the edits from 1684-explore-page: an ONVOC search bar in the hero and an activity stats band.",
                    note: 'Stats are mock numbers, not live counts',
                    accent: '#ef8a24',
                },
                {
                    url: '/explore',
                    title: 'Explore',
                    description:
                        'ONVOC and term search over meta-analyses — the destination a neurosynth.org visitor is really after. Ported unchanged from 1684-explore-page.',
                    accent: '#0077b6',
                },
                {
                    url: '/agents',
                    title: 'Automate with agents',
                    description:
                        'Stub for the skills and MCP path: install, ask for a data story, publish it to Data stories.',
                    note: 'Install commands are illustrative, not final',
                    accent: '#c1446b',
                },
            ]}
        />
    </Box>
);

export default PrototypeIndexPage;
