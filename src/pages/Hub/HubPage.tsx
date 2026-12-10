/**
 * PROTOTYPE — throwaway (issue #2025).
 * Hosts the Neurosynth Hub crossroads variants on one route, switched by ?v=.
 *
 * The question this is meant to answer: is the Hub a search box, a showcase, or a console?
 */
import { Box, GlobalStyles } from '@mui/material';
import VariantBar, { VariantDefinition, useVariant } from 'components/Prototype/VariantBar';
import BaseNavigationStyles from 'pages/BaseNavigation/BaseNavigation.styles';
import { PrototypeNotice } from './components/HubPrimitives';
import V1SearchPortal from './variants/V1SearchPortal';
import V10LandingHero from './variants/V10LandingHero';
import V2GalleryLed from './variants/V2GalleryLed';
import V3LensRail from './variants/V3LensRail';
import V4IntentColumns from './variants/V4IntentColumns';
import V5EditorialFeed from './variants/V5EditorialFeed';
import V6MapLed from './variants/V6MapLed';
import V7Conversational from './variants/V7Conversational';
import V8FlatGrid from './variants/V8FlatGrid';
import V9SearchAndIntent from './variants/V9SearchAndIntent';

export const HUB_VARIANTS: VariantDefinition[] = [
    {
        id: 1,
        name: 'Search portal',
        thesis: 'Most arrivals have a query. Lead with the box, everything else is secondary.',
    },
    {
        id: 2,
        name: 'Gallery led',
        thesis: 'Showing finished work sells the platform better than describing its tools.',
    },
    {
        id: 3,
        name: 'Lens rail',
        thesis: 'The Hub is a console. A persistent rail scales to many lenses — and replaces the navbar.',
    },
    {
        id: 4,
        name: 'Intent columns',
        thesis: 'Naming the intent out loud is what stops six destinations overwhelming someone.',
    },
    {
        id: 5,
        name: 'Editorial feed',
        thesis: 'A publication, not a directory. Recency and narrative do the orienting.',
    },
    {
        id: 6,
        name: 'Map led',
        thesis: 'A brain is the fastest possible statement of what this site is; tools hang off it.',
    },
    {
        id: 7,
        name: 'Conversational',
        thesis: 'No search box at all — someone who does not know the data cannot write a query yet.',
    },
    {
        id: 8,
        name: 'Flat grid (control)',
        thesis: 'No grouping, no search, no framing. If this reads fine, the others are over-built.',
    },
    {
        id: 9,
        name: 'Search + intent',
        thesis: 'A quiet crossroads on white: search on top, three intent groups, data stories in a carousel below.',
    },
    {
        id: 10,
        name: 'Landing hero + intent (working)',
        thesis: 'The Hub IS the landing page: dark hero and spinning brain, intent columns where the buttons were, data stories on the same blue slab.',
    },
];

const VARIANT_COMPONENTS: Record<number, React.FC> = {
    1: V1SearchPortal,
    2: V2GalleryLed,
    3: V3LensRail,
    4: V4IntentColumns,
    5: V5EditorialFeed,
    6: V6MapLed,
    7: V7Conversational,
    8: V8FlatGrid,
    9: V9SearchAndIntent,
    10: V10LandingHero,
};

/** Variant 3's rail is an explicit test of whether the Hub needs the app navbar at all. */
const HIDES_NAVBAR = new Set([3]);

/**
 * Variant 10 paints its own full-width hero and budgets an exact viewport, so it cannot sit
 * inside the shared page container — and the prototype banner would eat into that budget.
 */
const FULL_BLEED = new Set([10]);

/**
 * The two layouts still in contention. 1-8 render at ?v=1 ... ?v=8 and still have cards on
 * the prototype index, but the switcher no longer offers them: they were the exploration,
 * and leaving eight rejected layouts on screen invites re-running the whole comparison.
 */
const OFFERED = [9, 10];

/** What bare /hub shows: the newer of the two, and the one the index marks as working. */
const DEFAULT_VARIANT = 10;

const HubPage = () => {
    const variant = useVariant(HUB_VARIANTS, DEFAULT_VARIANT);
    const Variant = VARIANT_COMPONENTS[variant.id];

    return (
        <Box sx={{ paddingBottom: '6rem' }}>
            {/* !important: the AppBar's own emotion class is injected after GlobalStyles and would win. */}
            {HIDES_NAVBAR.has(variant.id) && (
                <GlobalStyles styles={{ '.MuiAppBar-root': { display: 'none !important' } }} />
            )}

            {FULL_BLEED.has(variant.id) ? (
                <Variant />
            ) : (
                <Box sx={BaseNavigationStyles.pagesContainer}>
                    <PrototypeNotice text="An earlier Hub layout, kept for reference. The two still in contention are 9 and 10, on the bar at the bottom." />
                    <Variant />
                </Box>
            )}

            <VariantBar
                variants={HUB_VARIANTS}
                visible={HUB_VARIANTS.filter((item) => OFFERED.includes(item.id))}
                fallbackId={DEFAULT_VARIANT}
                label="Hub layout"
            />
        </Box>
    );
};

export default HubPage;
