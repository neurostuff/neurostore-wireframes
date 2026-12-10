/**
 * PROTOTYPE landing variant (issue #2025) — the landing page AS MODIFIED ON 1684-explore-page
 * ('added stats and simplified search bar'). Copied out rather than applied in place so the
 * current master landing page survives alongside it as the baseline.
 */
import { useAuth0 } from '@auth0/auth0-react';
import {
    AccountTree,
    AutoAwesomeMotion,
    IosShare,
    KeyboardArrowDown,
    OpenInNew,
    Psychology,
    Science,
    Search,
    Settings,
} from '@mui/icons-material';
import { Box, Button, Card, CardContent, Autocomplete, InputAdornment, TextField, Typography } from '@mui/material';
import NeurosynthActivitySummary from 'pages/LandingPage/components/NeurosynthActivitySummary1684';
import NavToolbarPopupSubMenu from 'components/Navbar/NavToolbarPopupSubMenu';
import { NEUROSYNTH_COMPOSE_CITATION } from 'hooks/useCitationCopy.consts';
import { useCitationCopy } from 'hooks/useCitationCopy';
import { useGuard } from 'hooks';
import useAuthenticate from 'hooks/useAuthenticate';
import LandingExploreCarousel from 'pages/LandingPage/components/LandingExploreCarousel';
import LandingSections1684 from 'pages/LandingPage/components/LandingSections1684';
import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePrerenderReady, usePageMetadata } from '../../../seo/hooks';
import PlatformComparisonTable from 'pages/LandingPage/components/PlatformComparisonTable';
import { LOGOS } from 'pages/LandingPage/LandingPage.helpers';
import onvocConfig from 'assets/config/onvoc-1.0.0.json';
import { collectOnvocLeafLabels, getOnvocLeafIdByLabel, OnvocTreeNode } from 'pages/Explore/Explore.mockData';
import LandingPageStyles from './LandingPage1684.styles';

const ONVOC_TREE = onvocConfig.tree as OnvocTreeNode[];
const ONVOC_SEARCH_OPTIONS = Array.from(new Set(collectOnvocLeafLabels(ONVOC_TREE))).sort((left, right) =>
    left.localeCompare(right)
);

const SEO_GRAPH_DATA = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Organization',
            '@id': 'https://github.com/neurostuff#organization',
            name: 'Neurostuff',
            url: 'https://github.com/neurostuff',
        },
        {
            '@type': 'WebSite',
            '@id': 'https://compose.neurosynth.org/#website',
            name: 'Neurosynth Compose',
            url: 'https://compose.neurosynth.org/',
            publisher: { '@id': 'https://github.com/neurostuff#organization' },
            about: { '@id': 'https://compose.neurosynth.org/#software' },
        },
        {
            '@type': 'SoftwareApplication',
            '@id': 'https://compose.neurosynth.org/#software',
            name: 'Neurosynth Compose',
            description:
                'A web-based platform for creating, curating, and running reproducible neuroimaging meta-analyses.',
            url: 'https://compose.neurosynth.org/',
            applicationCategory: 'ScienceApplication',
            operatingSystem: 'Web',
            isAccessibleForFree: true,
            publisher: { '@id': 'https://github.com/neurostuff#organization' },
            isPartOf: {
                '@type': 'CreativeWork',
                name: 'Neurosynth ecosystem',
                url: 'https://neurosynth.org/',
                isPartOf: { '@id': 'https://github.com/neurostuff#organization' },
            },
            softwareHelp: {
                '@type': 'CreativeWork',
                name: 'Neurosynth Compose Documentation',
                url: 'https://neurostuff.github.io/compose-docs/',
            },
            subjectOf: {
                '@type': 'ScholarlyArticle',
                name: 'Neurosynth Compose: A Web-Based Platform for Flexible and Reproducible Neuroimaging Meta-Analysis',
                identifier: NEUROSYNTH_COMPOSE_CITATION.doiUrl,
            },
        },
    ],
});

const LandingPage1684 = () => {
    const { isAuthenticated, isLoading } = useAuth0();
    useGuard('/explore', '', isAuthenticated, isLoading, true);
    const { handleLogin } = useAuthenticate();
    const { copyCitations } = useCitationCopy();
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');

    usePageMetadata({
        title: 'Neurosynth | Neuroimaging Meta-Analysis Platform',
        description:
            'Create, curate, and run neuroimaging meta-analyses in the browser. Build studysets from published fMRI literature and execute reproducible pipelines in the cloud.',
        canonicalPath: '/',
    });
    usePrerenderReady(true);

    const navigateToExploreSearch = (rawQuery: string) => {
        const trimmedQuery = rawQuery.trim();
        if (!trimmedQuery) {
            navigate('/explore');
            return;
        }

        const matchingLeafId = getOnvocLeafIdByLabel(ONVOC_TREE, trimmedQuery);
        if (matchingLeafId) {
            navigate(`/explore?onvoc=${encodeURIComponent(matchingLeafId)}`);
            return;
        }

        navigate(`/explore?q=${encodeURIComponent(trimmedQuery)}`);
    };

    const handleSearchSubmit = (event: FormEvent) => {
        event.preventDefault();
        navigateToExploreSearch(searchQuery);
    };

    const handleNewMetaAnalysis = () => {
        if (isAuthenticated) {
            navigate('/projects');
        } else {
            handleLogin();
        }
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: SEO_GRAPH_DATA }} />
            <Box sx={LandingPageStyles.heroSection}>
                <Box sx={LandingPageStyles.heroBannerContentContainer}>
                    <Box sx={LandingPageStyles.heroBannerTextContainer}>
                        <Typography variant="h1" sx={LandingPageStyles.title}>
                            Welcome to neurosynth
                            {/* : A free and open platform for neuroimaging meta-analysis */}
                        </Typography>
                        <Typography variant="h5" color="primary.contrastText" sx={{ mb: 2, mt: 0.5 }}>
                            A free and open platform for neuroimaging meta-analysis
                        </Typography>
                        {/* <Typography sx={LandingPageStyles.heroBannerText}>
                            Explore meta-analyses, or perform custom neuroimaging meta-analyses entirely in the browser,
                            and quickly get results in the cloud using automated analysis pipelines.
                        </Typography> */}
                        {/* <Box sx={LandingPageStyles.activitySummaryContainer}>
                            <NeurosynthActivitySummary />
                        </Box> */}
                        <Box component="form" onSubmit={handleSearchSubmit} sx={LandingPageStyles.searchForm}>
                            <Autocomplete
                                freeSolo
                                options={ONVOC_SEARCH_OPTIONS}
                                inputValue={searchQuery}
                                onInputChange={(_event, value) => setSearchQuery(value)}
                                onChange={(_event, value) => {
                                    if (value == null) {
                                        return;
                                    }
                                    setSearchQuery(value);
                                    navigateToExploreSearch(value);
                                }}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        fullWidth
                                        placeholder="Search for brain maps, tasks, or terms…"
                                        inputProps={{
                                            ...params.inputProps,
                                            'aria-label': 'Search brain maps',
                                        }}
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
                                        sx={LandingPageStyles.searchField}
                                    />
                                )}
                            />
                        </Box>
                        <Box sx={LandingPageStyles.actionButtons}>
                            <Button
                                variant="outlined"
                                startIcon={<AccountTree />}
                                onClick={() => navigate('/explore')}
                                sx={LandingPageStyles.actionButtonOutlined}
                            >
                                Explore Terms
                            </Button>
                            <Button
                                variant="outlined"
                                startIcon={<Psychology />}
                                onClick={() => navigate('/decode')}
                                sx={LandingPageStyles.actionButtonOutlined}
                            >
                                Decode
                            </Button>
                            <Button
                                variant="contained"
                                startIcon={<Science />}
                                onClick={handleNewMetaAnalysis}
                                sx={LandingPageStyles.actionButtonPrimary}
                            >
                                New meta-analysis
                            </Button>
                        </Box>
                    </Box>
                    <Box sx={LandingPageStyles.carouselPanel}>
                        <Box sx={LandingPageStyles.carouselInner}>
                            <LandingExploreCarousel variant="fillWidth" />
                        </Box>
                    </Box>
                </Box>
                <Box sx={{ display: 'flex', px: '10vw', flexDirection: 'column' }}>
                    <Box>
                        {/* <Typography
                            variant="h4"
                            color="primary.contrastText"
                            sx={{ mb: 2, mt: 0.5, fontWeight: 'bold' }}
                        >
                            Explore meta-analyses, or perform custom neuroimaging meta-analyses entirely in the browser,
                            and quickly get results in the cloud using automated analysis pipelines.
                        </Typography> */}
                    </Box>
                    <Box sx={{ pb: 4 }}>
                        <NeurosynthActivitySummary />
                    </Box>
                </Box>
            </Box>
            <LandingSections1684 />
        </>
    );
};

export default LandingPage1684;
