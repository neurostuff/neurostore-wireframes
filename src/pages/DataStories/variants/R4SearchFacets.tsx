/**
 * PROTOTYPE — throwaway (issue #2025).
 * R4: Data stories as a searchable index. A facet rail (provenance, topic, data source) plus a
 * results list. The bet is that people arrive looking for a subject, not for browsing.
 * Facets are inert on purpose — we are judging the shape, not the filtering.
 */
import { Search as SearchIcon } from '@mui/icons-material';
import { Box, Checkbox, Divider, FormControlLabel, InputBase, Paper, Typography } from '@mui/material';
import { CreateDataStoryCta } from 'pages/Hub/components/HubPrimitives';
import { ALL_STORIES, TOPIC_SHELVES } from '../DataStories.mockData';
import { StoryListItem } from '../components/StoryCard';

const facetLabel = {
    fontSize: '0.7rem',
    fontWeight: 800,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: 'text.secondary',
    marginBottom: '0.4rem',
};

const Facet: React.FC<{ title: string; options: string[] }> = ({ title, options }) => (
    <Box sx={{ marginBottom: '1.4rem' }}>
        <Typography sx={facetLabel}>{title}</Typography>
        {options.map((option) => (
            <FormControlLabel
                key={option}
                control={<Checkbox size="small" sx={{ padding: '3px 9px' }} />}
                label={<Typography sx={{ fontSize: '0.84rem' }}>{option}</Typography>}
                sx={{ display: 'flex', marginLeft: 0 }}
            />
        ))}
    </Box>
);

const R4SearchFacets = () => (
    <Box sx={{ maxWidth: '1180px', margin: '0 auto' }}>
        <Typography sx={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.02em' }}>Data stories</Typography>
        <Paper
            elevation={0}
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                border: '1px solid rgba(0,0,0,0.16)',
                borderRadius: '999px',
                padding: '0.55rem 1.1rem',
                margin: '0.9rem 0 2rem',
            }}
        >
            <SearchIcon sx={{ color: 'text.secondary' }} />
            <InputBase
                fullWidth
                placeholder="Search data stories — by subject, author, or the data they were built from"
                sx={{ fontSize: '0.98rem' }}
            />
        </Paper>

        <Box sx={{ display: 'grid', gridTemplateColumns: '230px 1fr', gap: '2.5rem', alignItems: 'start' }}>
            <Box>
                <Facet title="Provenance" options={['Curated by Neurosynth', 'Community']} />
                <Divider sx={{ marginBottom: '1.2rem' }} />
                <Facet title="Topic" options={TOPIC_SHELVES.map((shelf) => shelf.label)} />
                <Divider sx={{ marginBottom: '1.2rem' }} />
                <Facet title="Method" options={['CBMA', 'IBMA', 'Resting state', 'Platform metadata']} />
            </Box>

            <Box>
                <Typography sx={{ fontSize: '0.85rem', color: 'text.secondary', marginBottom: '0.6rem' }}>
                    {ALL_STORIES.length} data stories · sorted by relevance
                </Typography>
                <Box sx={{ borderTop: '1px solid rgba(0,0,0,0.07)', marginBottom: '2rem' }}>
                    {ALL_STORIES.map((story) => (
                        <StoryListItem key={story.slug} story={story} />
                    ))}
                </Box>
                <CreateDataStoryCta variant="banner" />
            </Box>
        </Box>
    </Box>
);

export default R4SearchFacets;
