/**
 * PROTOTYPE — throwaway mock data for the Neurosynth Hub / Data Stories exploration (issue #2025).
 * Nothing here talks to a backend. Delete this file when the prototype is folded in.
 */

export type StoryProvenance = 'curated' | 'community';

/** How the detail route renders this story. */
export type StoryRenderKind =
    | { kind: 'iframe'; url: string }
    | { kind: 'component'; component: 'amygdala' | 'institutions' }
    | { kind: 'placeholder' };

export type DataStory = {
    slug: string;
    title: string;
    blurb: string;
    author: string;
    affiliation: string;
    provenance: StoryProvenance;
    /** Chip row on the card: what neurostore data the story is built from. */
    dataSource: string[];
    updated: string;
    /** Abstract thumbnail motif; see StoryThumbnail. */
    motif: 'atlas' | 'bars' | 'brain' | 'network' | 'ridge' | 'scatter';
    accent: string;
    render: StoryRenderKind;
};

export const FEATURED_STORIES: DataStory[] = [
    {
        slug: 'cognitive-construct-atlas',
        title: 'Cognitive Construct Atlas',
        blurb: 'Every cognitive construct in the ontology, mapped to the cortex and cross-linked by how often they co-activate.',
        author: 'Neurosynth team',
        affiliation: 'University of Texas at Austin',
        provenance: 'curated',
        dataSource: ['14,371 studies', 'ONVOC v1.0.0', 'CBMA'],
        updated: 'Updated 3 days ago',
        motif: 'atlas',
        accent: '#0077b6',
        render: { kind: 'iframe', url: 'https://neurostuff.github.io/cognitive-construct-atlas/reloaded/' },
    },
    {
        slug: 'clinical-meta-analyses',
        title: 'Clinical meta-analyses',
        blurb: 'Case-control coordinate meta-analyses across psychiatric and neurological diagnoses, with sample-size and heterogeneity diagnostics.',
        author: 'James Kent',
        affiliation: 'University of Texas at Austin',
        provenance: 'curated',
        dataSource: ['2,842 studies', '31 diagnoses', 'IBMA + CBMA'],
        updated: 'Updated 2 weeks ago',
        motif: 'ridge',
        accent: '#ef8a24',
        render: { kind: 'placeholder' },
    },
    {
        slug: 'legacy-neurosynth-terms',
        title: 'Legacy Neurosynth term maps',
        blurb: 'The original neurosynth.org term and topic maps, rebuilt on the current corpus. The view people came for.',
        author: 'Neurosynth team',
        affiliation: 'University of Texas at Austin',
        provenance: 'curated',
        dataSource: ['14,371 studies', '3,228 terms', '400 topics'],
        updated: 'Updated 1 month ago',
        motif: 'brain',
        accent: '#5f4b8b',
        render: { kind: 'placeholder' },
    },
];

export const COMMUNITY_STORIES: DataStory[] = [
    {
        slug: 'amygdala-anxiety',
        title: 'Amygdala activation across anxiety disorders',
        blurb: 'Does the amygdala hyperactivation story hold up once you separate generalised anxiety, panic, social anxiety and PTSD?',
        author: 'R. Okonkwo',
        affiliation: 'KCL',
        provenance: 'community',
        dataSource: ['188 studies', 'ONVOC: anxiety', 'CBMA'],
        updated: 'Updated 5 days ago',
        motif: 'bars',
        accent: '#c1446b',
        render: { kind: 'component', component: 'amygdala' },
    },
    {
        slug: 'contributions-per-institution',
        title: 'Contributions per institution',
        blurb: 'Who is actually filling this database? Studies curated, coordinates extracted and annotations written, by institution and by user.',
        author: 'M. Halvorsen',
        affiliation: 'NTNU',
        provenance: 'community',
        dataSource: ['Platform metadata', '1,204 contributors', 'All time'],
        updated: 'Updated yesterday',
        motif: 'scatter',
        accent: '#2a9d8f',
        render: { kind: 'component', component: 'institutions' },
    },
    {
        slug: 'reward-prediction-error',
        title: 'Reward prediction error across species',
        blurb: 'Human coordinate meta-analysis set against the rodent and primate electrophysiology literature.',
        author: 'T. Varga',
        affiliation: 'ELTE',
        provenance: 'community',
        dataSource: ['96 studies', 'ONVOC: reward'],
        updated: 'Updated 1 week ago',
        motif: 'network',
        accent: '#6a7fdb',
        render: { kind: 'placeholder' },
    },
    {
        slug: 'default-mode-aging',
        title: 'Default mode network in healthy aging',
        blurb: 'Age-stratified resting-state meta-analysis, with a decade-by-decade slider.',
        author: 'L. Beaumont',
        affiliation: 'McGill',
        provenance: 'community',
        dataSource: ['241 studies', 'Resting state'],
        updated: 'Updated 2 weeks ago',
        motif: 'ridge',
        accent: '#8d6e63',
        render: { kind: 'placeholder' },
    },
    {
        slug: 'pain-matrix-revisited',
        title: 'The pain matrix, revisited',
        blurb: 'How much of the classic pain network survives a salience-controlled contrast?',
        author: 'S. Adeyemi',
        affiliation: 'UCT',
        provenance: 'community',
        dataSource: ['312 studies', 'ONVOC: nociception'],
        updated: 'Updated 3 weeks ago',
        motif: 'brain',
        accent: '#d1495b',
        render: { kind: 'placeholder' },
    },
    {
        slug: 'language-lateralization',
        title: 'Language lateralization by handedness',
        blurb: 'Left-dominance effect sizes split by reported handedness, where studies report it at all.',
        author: 'K. Lindqvist',
        affiliation: 'Karolinska',
        provenance: 'community',
        dataSource: ['74 studies', 'ONVOC: language'],
        updated: 'Updated 1 month ago',
        motif: 'scatter',
        accent: '#457b9d',
    },
].map((story) => ({ render: { kind: 'placeholder' as const }, ...story })) as DataStory[];

export const ALL_STORIES: DataStory[] = [...FEATURED_STORIES, ...COMMUNITY_STORIES];

export const getStoryBySlug = (slug?: string): DataStory | undefined =>
    ALL_STORIES.find((story) => story.slug === slug);

export const getStoriesBySlug = (slugs: string[]): DataStory[] =>
    slugs.map((slug) => getStoryBySlug(slug)).filter((story): story is DataStory => !!story);

/** Thematic shelves, for the gallery variants that organise by subject rather than by provenance. */
export type TopicShelf = { label: string; blurb: string; slugs: string[] };

export const TOPIC_SHELVES: TopicShelf[] = [
    {
        label: 'Atlases & reference maps',
        blurb: 'Whole-corpus views you come back to.',
        slugs: ['cognitive-construct-atlas', 'legacy-neurosynth-terms', 'language-lateralization'],
    },
    {
        label: 'Clinical',
        blurb: 'Case-control contrasts across diagnoses.',
        slugs: ['clinical-meta-analyses', 'amygdala-anxiety', 'pain-matrix-revisited'],
    },
    {
        label: 'Cognition & affect',
        blurb: 'Single-construct deep dives.',
        slugs: ['reward-prediction-error', 'default-mode-aging', 'amygdala-anxiety'],
    },
    {
        label: 'About the database itself',
        blurb: 'Who is contributing, and how the corpus is changing.',
        slugs: ['contributions-per-institution'],
    },
];

/**
 * Fake, stable engagement numbers. Several gallery variants argue that popularity should do
 * the sorting, and that argument cannot be judged without numbers on the page.
 */
export const fakeViews = (slug: string): number => {
    const hash = [...slug].reduce((sum, character) => (sum * 31 + character.charCodeAt(0)) % 9973, 7);
    return 240 + hash * 3;
};
