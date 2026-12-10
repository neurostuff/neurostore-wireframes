/**
 * PROTOTYPE — throwaway (issue #2025).
 * R3: a catalogue, not a magazine. If Data stories grows to hundreds of stories, cards stop
 * scaling and a sortable table is the only honest layout. Provenance becomes a column.
 */
import { Box, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import { CreateDataStoryCta } from 'pages/Hub/components/HubPrimitives';
import { useNavigate } from 'react-router-dom';
import { ALL_STORIES, fakeViews } from '../DataStories.mockData';
import { ProvenanceBadge } from '../components/StoryCard';

const headCell = {
    fontSize: '0.7rem',
    fontWeight: 800,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: 'text.secondary',
    borderBottom: '1px solid rgba(0,0,0,0.12)',
};

const R3Catalogue = () => {
    const navigate = useNavigate();

    return (
        <Box sx={{ maxWidth: '1180px', margin: '0 auto' }}>
            <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', paddingBottom: '1.5rem' }}>
                <Box>
                    <Typography sx={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.02em' }}>Data stories</Typography>
                    <Typography sx={{ fontSize: '0.95rem', color: 'text.secondary' }}>
                        {ALL_STORIES.length} data stories. Sort by any column.
                    </Typography>
                </Box>
                <CreateDataStoryCta variant="inline" />
            </Box>

            <Table size="small">
                <TableHead>
                    <TableRow>
                        <TableCell sx={headCell}>Data story</TableCell>
                        <TableCell sx={headCell}>Source</TableCell>
                        <TableCell sx={headCell}>Author</TableCell>
                        <TableCell sx={headCell}>Updated</TableCell>
                        <TableCell sx={headCell} align="right">
                            Views
                        </TableCell>
                        <TableCell sx={headCell}>Provenance</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {ALL_STORIES.map((story) => (
                        <TableRow
                            key={story.slug}
                            hover
                            onClick={() => navigate(`/data-stories/${story.slug}`)}
                            sx={{ cursor: 'pointer' }}
                        >
                            <TableCell sx={{ maxWidth: '420px' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                                    <Box
                                        sx={{
                                            width: '6px',
                                            height: '32px',
                                            borderRadius: '3px',
                                            backgroundColor: story.accent,
                                            flexShrink: 0,
                                        }}
                                    />
                                    <Box>
                                        <Typography sx={{ fontWeight: 600, fontSize: '0.92rem' }}>
                                            {story.title}
                                        </Typography>
                                        <Typography
                                            sx={{
                                                fontSize: '0.78rem',
                                                color: 'text.secondary',
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                                whiteSpace: 'nowrap',
                                                maxWidth: '400px',
                                            }}
                                        >
                                            {story.blurb}
                                        </Typography>
                                    </Box>
                                </Box>
                            </TableCell>
                            <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'text.secondary' }}>
                                {story.dataSource.join(' · ')}
                            </TableCell>
                            <TableCell sx={{ fontSize: '0.8rem' }}>
                                {story.author}
                                <Typography sx={{ fontSize: '0.72rem', color: 'text.secondary' }}>
                                    {story.affiliation}
                                </Typography>
                            </TableCell>
                            <TableCell sx={{ fontSize: '0.8rem', color: 'text.secondary', whiteSpace: 'nowrap' }}>
                                {story.updated.replace('Updated ', '')}
                            </TableCell>
                            <TableCell align="right" sx={{ fontSize: '0.8rem', fontVariantNumeric: 'tabular-nums' }}>
                                {fakeViews(story.slug).toLocaleString()}
                            </TableCell>
                            <TableCell>
                                <ProvenanceBadge story={story} />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Box>
    );
};

export default R3Catalogue;
