import { Box } from '@mui/material';
import BaseNavigationStyles from 'pages/BaseNavigation/BaseNavigation.styles';
import ProtectedMetaAnalysisRoute from 'pages/BaseNavigation/components/ProtectedMetaAnalysisRoute';
import ExploreMetaAnalysisPage from 'pages/Explore/ExploreMetaAnalysisPage';
import { MOCK_BRAIN_MAPS } from 'pages/Explore/Explore.mockData';
import MetaAnalysisPage from 'pages/MetaAnalysis/MetaAnalysisPage';
import { useParams } from 'react-router-dom';

/**
 * PROTOTYPE shim (issue #2025). `/meta-analyses/:id` renders the Explore mock detail page when
 * the id is one of the mock maps; every real id falls through to the normal protected page,
 * so production behaviour is unchanged.
 */
const MetaAnalysisByIdEntry = () => {
    const { metaAnalysisId } = useParams<{ metaAnalysisId: string }>();
    const mockBrainMap = MOCK_BRAIN_MAPS.find((brainMap) => brainMap.id === metaAnalysisId);

    if (mockBrainMap) {
        return <ExploreMetaAnalysisPage brainMap={mockBrainMap} />;
    }

    return (
        <ProtectedMetaAnalysisRoute errorMessage="You do not have access to this meta-analysis">
            <Box sx={BaseNavigationStyles.pagesContainer}>
                <MetaAnalysisPage />
            </Box>
        </ProtectedMetaAnalysisRoute>
    );
};

export default MetaAnalysisByIdEntry;
