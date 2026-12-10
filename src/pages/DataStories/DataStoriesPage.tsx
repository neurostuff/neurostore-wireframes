/**
 * PROTOTYPE — throwaway (issue #2025).
 * Hosts the data stories gallery variants on one route, switched by ?v=.
 *
 * The question: is the gallery organised by who wrote a story, by what it is about, or by
 * what someone searched for? R1 says provenance, and the rest argue with it.
 */
import { Box } from '@mui/material';
import { VariantDefinition, useVariant } from 'components/Prototype/VariantBar';
import R1CuratedSplit from './variants/R1CuratedSplit';
import R2EditorialHero from './variants/R2EditorialHero';
import R3Catalogue from './variants/R3Catalogue';
import R4SearchFacets from './variants/R4SearchFacets';
import R5TopicShelves from './variants/R5TopicShelves';
import R6ThumbnailWall from './variants/R6ThumbnailWall';
import R7TwoColumnFeed from './variants/R7TwoColumnFeed';
import R8FeaturedAndSearch from './variants/R8FeaturedAndSearch';

export const DATA_STORIES_VARIANTS: VariantDefinition[] = [
    { id: 1, name: 'Curated split (control)', thesis: 'Provenance is the organising principle: our cards on top, the community as a list below.' },
    { id: 2, name: 'Editorial hero', thesis: 'One story is the front page. A single compelling piece sells Data stories better than nine equal cards.' },
    { id: 3, name: 'Catalogue table', thesis: 'At a hundred stories cards stop scaling. Sortable rows, provenance as a column.' },
    { id: 4, name: 'Search + facets', thesis: 'People arrive with a subject in mind, not to browse. Lead with the box and a facet rail.' },
    { id: 5, name: 'Topic shelves', thesis: 'Subject is what a reader has in mind; a story can sit on two shelves, which the split cannot express.' },
    { id: 6, name: 'Thumbnail wall', thesis: 'A data story is a visual object. Pictures at full size, text only on hover.' },
    { id: 7, name: 'Two-column feed', thesis: 'Pin the reference set left so it never scrolls away; let the community feed grow on the right.' },
    { id: 8, name: 'Featured + search (working)', thesis: '1 crossed with 4: curated on top as compact logo cards, search on the community half that actually grows.' },
];

const VARIANT_COMPONENTS: Record<number, React.FC> = {
    1: R1CuratedSplit,
    2: R2EditorialHero,
    3: R3Catalogue,
    4: R4SearchFacets,
    5: R5TopicShelves,
    6: R6ThumbnailWall,
    7: R7TwoColumnFeed,
    8: R8FeaturedAndSearch,
};

/**
 * The direction we settled on. 1–7 still render at ?v=1 … ?v=7 and are still listed on the
 * prototype index; there is just no switcher any more, because the gallery question is
 * answered and this route should now read as the page rather than as a comparison.
 */
const CHOSEN_VARIANT = 8;

const DataStoriesPage = () => {
    const variant = useVariant(DATA_STORIES_VARIANTS, CHOSEN_VARIANT);
    const Variant = VARIANT_COMPONENTS[variant.id];

    return (
        <Box sx={{ paddingBottom: '2rem' }}>
            <Variant />
        </Box>
    );
};

export default DataStoriesPage;
