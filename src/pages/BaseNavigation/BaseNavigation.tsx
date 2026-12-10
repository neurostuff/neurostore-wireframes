import { Box, Link, Typography } from '@mui/material';
import { ErrorBoundary } from '@sentry/react';
import ProgressLoader from 'components/ProgressLoader';
import AnnotationsPage from 'pages/Annotations/AnnotationsPage';
import ProtectedProjectRoute from 'pages/BaseNavigation/components/ProtectedProjectRoute';
import ProtectedMetaAnalysisRoute from 'pages/BaseNavigation/components/ProtectedMetaAnalysisRoute';
import CurationSearchPage from 'pages/CurationImport/CurationSearchPage';
import ExtractionPage from 'pages/Extraction/ExtractionPage';
import ForbiddenPage from 'pages/Forbidden/Forbidden';
import HelpPage from 'pages/HelpPage/HelpPage';
import NotFoundPage from 'pages/NotFound/NotFoundPage';
import ProjectEditMetaAnalyses from 'pages/Project/components/ProjectEditMetaAnalyses';
import ProjectViewMetaAnalyses from 'pages/Project/components/ProjectViewMetaAnalyses';
import ProjectPage from 'pages/Project/ProjectPage';
import ProjectsPage from 'pages/Projects/ProjectsPage';
import BaseStudyPage from 'pages/Study/BaseStudyPage';
import TermsAndConditions from 'pages/TermsAndConditions/TermsAndConditions';
import UserProfilePage from 'pages/UserProfile/UserProfilePage';
import React, { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import BaseNavigationStyles from './BaseNavigation.styles';
import ProtectedRoute from './components/ProtectedRoute';
import { CurationBoardGroupsProvider } from 'pages/Curation/context/CurationBoardGroupsContext';
import AnnotationGuard from './components/AnnotationGuard';

const EditStudyPage = React.lazy(() => import('pages/Study/EditStudyPage'));
const ProjectStudyPage = React.lazy(() => import('pages/Study/ProjectStudyPage'));
const StudiesPage = React.lazy(() => import('pages/Studies/StudiesPage'));

const MetaAnalysesPage = React.lazy(() => import('pages/MetaAnalyses/MetaAnalysesPage'));
const MetaAnalysisPage = React.lazy(() => import('pages/MetaAnalysis/MetaAnalysisPage'));

// const ProjectsPage = React.lazy(() => import('pages/Projects/ProjectsPage'));

const CurationPage = React.lazy(() => import('pages/Curation/CurationPage'));

// PROTOTYPE routes — throwaway, issue #2025. Deliberately absent from seo.routes.js.
const PrototypeIndexPage = React.lazy(() => import('pages/Prototype/PrototypeIndexPage'));
const HubPage = React.lazy(() => import('pages/Hub/HubPage'));
const DataStoriesPage = React.lazy(() => import('pages/DataStories/DataStoriesPage'));
const DataStoryDetailPage = React.lazy(() => import('pages/DataStories/DataStoryDetailPage'));
const AgentsPage = React.lazy(() => import('pages/Agents/AgentsPage'));
const ExplorePage = React.lazy(() => import('pages/Explore/ExplorePage'));
const MetaAnalysisByIdEntry = React.lazy(() => import('pages/Explore/MetaAnalysisByIdEntry'));
const LandingPage1684 = React.lazy(() => import('pages/LandingPage/LandingPage1684'));

const BaseNavigation = () => {
    return (
        <ErrorBoundary
            fallback={
                <Box sx={BaseNavigationStyles.pagesContainer}>
                    <Typography color="error">
                        There was an error.{' '}
                        <Link style={{ cursor: 'pointer' }} href="/" underline="hover">
                            Click here
                        </Link>{' '}
                        to go back to the home page.
                    </Typography>
                </Box>
            }
        >
            <Suspense
                fallback={
                    <div
                        style={{
                            display: 'flex',
                            width: '100%',
                            height: '100%',
                            justifyContent: 'center',
                            margin: '2rem 0',
                        }}
                    >
                        <ProgressLoader />
                    </div>
                }
            >
                <Routes>
                    {/* PROTOTYPE (#2025): this is a reference branch, so / is the prototype index,
                        not the real landing page. The landing page is at /landing-proto. */}
                    <Route
                        path="/"
                        element={
                            <Box sx={BaseNavigationStyles.pagesContainer}>
                                <PrototypeIndexPage />
                            </Box>
                        }
                    />
                    <Route
                        path="/projects"
                        element={
                            <ProtectedRoute errorMessage="Please log in or sign up to access your projects">
                                <Box sx={BaseNavigationStyles.pagesContainer}>
                                    <ProjectsPage />
                                </Box>
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/projects/:projectId"
                        element={
                            <ProtectedProjectRoute errorMessage="You do not have access to this page">
                                <Box sx={BaseNavigationStyles.pagesContainer}>
                                    <ProjectPage />
                                </Box>
                            </ProtectedProjectRoute>
                        }
                        children={[
                            <Route key="project-id-project" path="project" element={<ProjectEditMetaAnalyses />} />,
                            <Route
                                key="project-id-meta-analyses"
                                path="meta-analyses"
                                element={<ProjectViewMetaAnalyses />}
                            />,
                            <Route key="project-id-index" index element={<Navigate replace to="project" />} />,
                        ]}
                    />
                    <Route
                        path="/projects/:projectId/curation"
                        element={
                            <ProtectedProjectRoute errorMessage="You do not have access to this page">
                                <Box sx={BaseNavigationStyles.curationPageContainer}>
                                    <CurationBoardGroupsProvider>
                                        <CurationPage />
                                    </CurationBoardGroupsProvider>
                                </Box>
                            </ProtectedProjectRoute>
                        }
                    />
                    <Route
                        path="/projects/:projectId/curation/search"
                        element={
                            <ProtectedProjectRoute
                                onlyOwnerCanAccess
                                errorMessage="You do not own this project, so you cannot search for studies in it."
                            >
                                <Box sx={BaseNavigationStyles.pagesContainer}>
                                    <CurationSearchPage />
                                </Box>
                            </ProtectedProjectRoute>
                        }
                    />
                    <Route
                        path="/projects/:projectId/extraction"
                        element={
                            <ProtectedProjectRoute errorMessage="You do not have access to this page">
                                <AnnotationGuard>
                                    <Box sx={BaseNavigationStyles.pagesContainer}>
                                        <ExtractionPage />
                                    </Box>
                                </AnnotationGuard>
                            </ProtectedProjectRoute>
                        }
                    />
                    <Route
                        path="/projects/:projectId/extraction/studies/:studyId/edit"
                        element={
                            <ProtectedProjectRoute
                                onlyOwnerCanAccess
                                errorMessage="You do not have access to this page"
                            >
                                <AnnotationGuard>
                                    <EditStudyPage />
                                </AnnotationGuard>
                            </ProtectedProjectRoute>
                        }
                    />
                    <Route
                        path="/projects/:projectId/extraction/studies/:studyId"
                        element={
                            <ProtectedProjectRoute errorMessage="You do not have access to this page">
                                <Box sx={BaseNavigationStyles.pagesContainer}>
                                    <ProjectStudyPage />
                                </Box>
                            </ProtectedProjectRoute>
                        }
                    />
                    <Route
                        path="/projects/:projectId/extraction/annotations"
                        element={
                            <ProtectedProjectRoute errorMessage="You do not have access to this page">
                                <Box sx={BaseNavigationStyles.pagesContainer}>
                                    <AnnotationsPage />
                                </Box>
                            </ProtectedProjectRoute>
                        }
                    />
                    <Route
                        path="/projects/:projectId/meta-analyses/:metaAnalysisId"
                        element={
                            <ProtectedMetaAnalysisRoute errorMessage="You do not have access to this meta-analysis">
                                <Box sx={BaseNavigationStyles.pagesContainer}>
                                    <MetaAnalysisPage />
                                </Box>
                            </ProtectedMetaAnalysisRoute>
                        }
                    />
                    <Route
                        path="/base-studies"
                        element={
                            <Box sx={BaseNavigationStyles.pagesContainer}>
                                <StudiesPage />
                            </Box>
                        }
                    />
                    {['/base-studies/:baseStudyId', '/base-studies/:baseStudyId/:studyVersionId'].map((path) => (
                        <Route
                            key={path}
                            path={path}
                            element={
                                <Box sx={BaseNavigationStyles.pagesContainer}>
                                    <BaseStudyPage />
                                </Box>
                            }
                        />
                    ))}
                    <Route
                        path="/meta-analyses"
                        element={
                            <Box sx={BaseNavigationStyles.pagesContainer}>
                                <MetaAnalysesPage />
                            </Box>
                        }
                    />
                    {/* PROTOTYPE (#2025): mock Explore ids render the wireframe detail page; real ids fall through unchanged. */}
                    <Route path="/meta-analyses/:metaAnalysisId" element={<MetaAnalysisByIdEntry />} />
                    <Route
                        path="/user-profile"
                        element={
                            <ProtectedRoute errorMessage="Please log in to view your user profile">
                                <Box sx={BaseNavigationStyles.pagesContainer}>
                                    <UserProfilePage />
                                </Box>
                            </ProtectedRoute>
                        }
                    />
                    <Route path="/help" element={<HelpPage />} />

                    {/* PROTOTYPE (#2025): a data story is full-bleed — no page container, so the
                        navbar is the only Neurosynth chrome around it. */}
                    <Route path="/data-stories/:slug" element={<DataStoryDetailPage />} />

                    {/* PROTOTYPE (#2025): the landing page owns its own full-width sections, so it
                        gets no page container either. */}
                    <Route path="/landing-proto" element={<LandingPage1684 />} />

                    {/* PROTOTYPE (#2025): HubPage applies the page container itself, because its
                        full-bleed variant must not sit inside one. */}
                    <Route path="/hub" element={<HubPage />} />

                    {/* PROTOTYPE routes — throwaway, issue #2025. */}
                    {[
                        { path: '/data-stories', element: <DataStoriesPage /> },
                        { path: '/agents', element: <AgentsPage /> },
                        { path: '/explore', element: <ExplorePage /> },
                    ].map((route) => (
                        <Route
                            key={route.path}
                            path={route.path}
                            element={<Box sx={BaseNavigationStyles.pagesContainer}>{route.element}</Box>}
                        />
                    ))}
                    <Route
                        path="/forbidden"
                        element={
                            <Box sx={BaseNavigationStyles.pagesContainer}>
                                <ForbiddenPage />
                            </Box>
                        }
                    />
                    <Route
                        path="/termsandconditions"
                        element={
                            <Box sx={BaseNavigationStyles.pagesContainer}>
                                <TermsAndConditions />
                            </Box>
                        }
                    />

                    <Route
                        path="*"
                        element={
                            <Box sx={BaseNavigationStyles.pagesContainer}>
                                <NotFoundPage />
                            </Box>
                        }
                    />
                </Routes>
            </Suspense>
        </ErrorBoundary>
    );
};

export default BaseNavigation;
