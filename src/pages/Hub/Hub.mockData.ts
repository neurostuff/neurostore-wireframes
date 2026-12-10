/**
 * PROTOTYPE — throwaway (issue #2025).
 * The six destinations the Hub routes to, grouped by intent rather than by tool.
 * `href: null` means the destination does not exist yet; the tile renders but goes nowhere.
 */

export type HubDestination = {
    id: string;
    label: string;
    /** One line, written for someone who has never used Neurosynth. */
    blurb: string;
    /** Shorter line for dense layouts. */
    short: string;
    href: string | null;
    /** Secondary destinations are visually de-emphasised in every variant. */
    emphasis: 'primary' | 'secondary';
    /** Rendered as a small note under the tile where the layout has room. */
    note?: string;
    accent: string;
    icon: 'search' | 'pin' | 'stories' | 'build' | 'decode' | 'agent';
    /** Marks how the work gets done, where a group offers both routes. */
    tag?: 'Manual' | 'AI';
};

export type IntentGroup = {
    id: string;
    /** The user's intent, in their words. */
    title: string;
    subtitle: string;
    /** Single word, for layouts that only have room for a label. */
    short: string;
    destinations: HubDestination[];
};

const explore: HubDestination = {
    id: 'explore',
    label: 'Explore meta-analyses',
    blurb: 'Search published meta-analyses by cognitive concept, using the ONVOC ontology.',
    short: 'Search by concept or term',
    href: '/explore',
    emphasis: 'primary',
    note: 'Coming from neurosynth.org? Start here.',
    accent: '#0077b6',
    icon: 'search',
};

const location: HubDestination = {
    id: 'location',
    label: 'Search by location',
    blurb: 'Enter MNI coordinates and see which concepts reliably activate there.',
    short: 'Search by MNI coordinate',
    href: null,
    emphasis: 'secondary',
    accent: '#457b9d',
    icon: 'pin',
};

const dataStories: HubDestination = {
    id: 'data-stories',
    label: 'Data stories',
    blurb: 'Interactive data stories built on Neurostore data, by us and by the community.',
    short: 'Browse data stories',
    href: '/data-stories',
    emphasis: 'primary',
    accent: '#5f4b8b',
    icon: 'stories',
};

const compose: HubDestination = {
    id: 'compose',
    label: 'Build a meta-analysis',
    blurb: 'Curate studies, extract coordinates and run your own meta-analysis in Neurosynth Compose.',
    short: 'Run your own in Compose',
    href: '/projects',
    emphasis: 'primary',
    accent: '#ef8a24',
    icon: 'build',
};

const decode: HubDestination = {
    id: 'decode',
    label: 'Decode a brain map',
    blurb: 'Upload an unthresholded map and get back the concepts it most resembles.',
    short: 'Upload a map, get concepts',
    href: null,
    emphasis: 'secondary',
    accent: '#2a9d8f',
    icon: 'decode',
};

const agents: HubDestination = {
    id: 'agents',
    label: 'Automate with agents',
    blurb: 'Build your own analyses and data stories with Claude and our MCP server.',
    short: 'Skills and MCP server',
    href: '/agents',
    emphasis: 'primary',
    accent: '#c1446b',
    icon: 'agent',
};

export const INTENT_GROUPS: IntentGroup[] = [
    {
        id: 'discover',
        title: 'Find what the literature already says',
        subtitle: 'Thousands of meta-analyses, already run. Start here if you have a question, not a dataset.',
        short: 'Discover',
        destinations: [explore, location, dataStories],
    },
    {
        id: 'analyze',
        title: 'Run your own analysis',
        subtitle: 'Bring your studies or your map, and get an answer specific to them.',
        short: 'Analyze',
        destinations: [compose, decode],
    },
    {
        id: 'automate',
        title: 'Build on top of it',
        subtitle: 'Point an agent at the whole database and have it build something.',
        short: 'Automate',
        destinations: [agents],
    },
];

export const ALL_DESTINATIONS: HubDestination[] = INTENT_GROUPS.flatMap((group) => group.destinations);

/* ------------------------------------------------------------------------------------------
 * Variant 9's structure.
 *
 * INTENT_GROUPS above treats every destination in a group as a peer. V9 says that is wrong:
 * each group has one headline action people actually came for, and the rest are ways of doing
 * the same job. So a section is a primary destination plus its alternatives, not a flat list.
 * Kept separate so the earlier variants keep arguing their own case.
 * ---------------------------------------------------------------------------------------- */

export type HubSection = {
    id: string;
    title: string;
    subtitle: string;
    primary: HubDestination;
    children: HubDestination[];
};

const composeManual: HubDestination = {
    id: 'compose-manual',
    label: 'Compose it yourself',
    blurb: 'End to end and fully PRISMA-compliant: curate the studies, extract coordinates, specify the model, run it.',
    short: 'Custom, rigorous, PRISMA-compliant',
    href: '/projects',
    emphasis: 'primary',
    accent: '#ef8a24',
    icon: 'build',
    tag: 'Manual',
};

const composeWithAgent: HubDestination = {
    id: 'compose-agent',
    label: 'Build one with your agent',
    blurb: 'Install the Neurosynth plugin and drive the same workflow from the AI agent you already use.',
    short: 'Our plugin, your agent',
    href: '/agents',
    emphasis: 'primary',
    accent: '#c1446b',
    icon: 'agent',
    tag: 'AI',
};

const autoNima: HubDestination = {
    id: 'auto-nima',
    label: 'autoNIMA',
    blurb: 'Name a question and have the whole meta-analysis assembled and run for you, hands off.',
    short: 'Fully automated, hands off',
    href: null,
    emphasis: 'secondary',
    note: 'Working name — scope not settled',
    accent: '#6a7fdb',
    icon: 'agent',
    tag: 'AI',
};

export const HUB_SECTIONS: HubSection[] = [
    {
        id: 'explore',
        title: 'Explore meta-analyses',
        subtitle: 'Thousands already run. Start here if you have a question rather than a dataset.',
        primary: explore,
        children: [location, decode],
    },
    {
        id: 'create',
        title: 'Create a meta-analysis',
        subtitle: 'Your own studies, your own question — by hand or with an agent.',
        primary: composeManual,
        children: [composeWithAgent, autoNima],
    },
    {
        id: 'data-stories',
        title: 'Data stories',
        subtitle: 'Interactive data stories built on this database, by us and by the community.',
        primary: dataStories,
        children: [],
    },
];

/** Headline numbers. Mock, but in the right order of magnitude. */
export const HUB_STATS = [
    { value: '14,371', label: 'studies' },
    { value: '507,842', label: 'coordinates' },
    { value: '3,228', label: 'concepts' },
    { value: '1,204', label: 'contributors' },
];
