/**
 * PROTOTYPE (issue #2025) — 1684's activity summary, with MOCK counts.
 *
 * The version on 1684-explore-page reads live counts, but it does so through that branch's own
 * changes to `analysisQueries` and `useGetMetaAnalysesPublic` — and the latter changes a return
 * shape that real pages depend on. Porting those would pull 1684's in-flight work into this
 * throwaway branch and alter live behaviour, so the layout is kept and the numbers are faked.
 * They match HUB_STATS so every surface in the prototype quotes the same figures.
 */
import { Article, Hub, Psychology, ScatterPlot } from '@mui/icons-material';
import { Box, Typography } from '@mui/material';

const NeurosynthActivitySummary = () => {
    const stats = [
        { value: 507842, label: 'coordinates', Icon: ScatterPlot },
        { value: 21094, label: 'images', Icon: Psychology },
        { value: 14371, label: 'studies', Icon: Article },
        { value: 1286, label: 'public meta-analyses', Icon: Hub },
    ];

    return (
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
            {stats.map((stat) => (
                <Box key={stat.label} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <stat.Icon sx={{ fontSize: '4.5rem', color: 'primary.contrastText' }} />
                    <Box>
                        <Typography variant="h5" sx={{ color: 'primary.contrastText' }}>
                            {stat.label}
                        </Typography>
                        <Typography variant="h2" sx={{ color: 'primary.contrastText' }}>
                            {stat.value.toLocaleString()}
                        </Typography>
                    </Box>
                </Box>
            ))}
        </Box>
    );
};

export default NeurosynthActivitySummary;
