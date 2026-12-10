/**
 * PROTOTYPE — throwaway (issue #2025).
 * The data stories carousel: three at a time, advancing on a timer, looping forever.
 * Shared by Hub variants 9 and 10, so the two differ only in the page around it.
 */
import { Box, Paper, Typography } from '@mui/material';
import { DataStory } from 'pages/DataStories/DataStories.mockData';
import { ProvenanceBadge } from 'pages/DataStories/components/StoryCard';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Text-only data story card: no thumbnail, because a generated picture tells a reader
 * nothing. No accent border either — nine cards each striped a different colour read as a
 * legend the reader has to decode, when the only distinction that carries meaning is
 * curated vs community, and the badge already says that.
 */
const CarouselStoryCard: React.FC<{ story: DataStory }> = ({ story }) => {
    const navigate = useNavigate();

    return (
        <Paper
            elevation={0}
            onClick={() => navigate(`/data-stories/${story.slug}`)}
            sx={{
                // No height: 100% here. The card is a grid item, so stretch already fills the
                // row; a percentage height made the row size to the card and the card to the
                // row, which resolved short and clipped the byline off the bottom.
                padding: '1.15rem 1.25rem 1rem',
                borderRadius: '14px',
                border: '1px solid rgba(0,0,0,0.09)',
                backgroundColor: '#fff',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                transition: 'border-color 160ms, box-shadow 160ms, transform 160ms',
                '&:hover': {
                    borderColor: 'rgba(0,0,0,0.2)',
                    boxShadow: '0 10px 28px rgba(16, 32, 48, 0.09)',
                    transform: 'translateY(-3px)',
                },
            }}
        >
            <ProvenanceBadge story={story} />

            <Typography sx={{ fontWeight: 700, fontSize: '1rem', lineHeight: 1.35, letterSpacing: '-0.01em' }}>
                {story.title}
            </Typography>

            <Typography
                sx={{
                    fontSize: '0.85rem',
                    color: 'text.secondary',
                    lineHeight: 1.5,
                    // No flex: 1 here — growing the box lets it show more than three lines,
                    // which is the one thing the clamp exists to prevent. The footer is pushed
                    // down with margin instead, so every card's byline sits on the same line.
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                }}
            >
                {story.blurb}
            </Typography>

            <Box
                sx={{
                    marginTop: 'auto',
                    paddingTop: '0.75rem',
                    borderTop: '1px solid rgba(0,0,0,0.06)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.15rem',
                }}
            >
                <Typography
                    sx={{
                        fontSize: '0.72rem',
                        color: 'text.secondary',
                        letterSpacing: '0.01em',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                    }}
                >
                    {story.dataSource.join(' · ')}
                </Typography>
                <Typography sx={{ fontSize: '0.72rem', color: 'rgba(0,0,0,0.45)' }}>
                    {story.author} · {story.updated.replace('Updated ', '')}
                </Typography>
            </Box>
        </Paper>
    );
};

const PER_PAGE = 3;
const ADVANCE_MS = 5000;
const SLIDE_MS = 650;

/**
 * Three data stories at a time, advancing on a timer and looping forever.
 *
 * The loop is done by cloning the first page onto the end of the track: the slide into the
 * clone animates like any other, then the transition is switched off for one frame while the
 * index resets to 0, so the wrap is invisible. Pauses on hover — a card you are reading
 * should not slide out from under the cursor.
 */
export const StoryCarousel: React.FC<{ stories: DataStory[] }> = ({ stories }) => {
    const pageCount = Math.ceil(stories.length / PER_PAGE);
    const pages = Array.from({ length: pageCount }, (_, page) => stories.slice(page * PER_PAGE, (page + 1) * PER_PAGE));
    /** The clone that makes the wrap seamless. */
    const track = [...pages, pages[0]];

    const [index, setIndex] = useState(0);
    const [animate, setAnimate] = useState(true);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (paused) return undefined;
        const timer = setInterval(() => setIndex((current) => current + 1), ADVANCE_MS);
        return () => clearInterval(timer);
    }, [paused, index]);

    // Landed on the clone: let the slide finish, then jump back to the real first page.
    useEffect(() => {
        if (index !== pageCount) return undefined;
        const timer = setTimeout(() => {
            setAnimate(false);
            setIndex(0);
        }, SLIDE_MS);
        return () => clearTimeout(timer);
    }, [index, pageCount]);

    // Re-enable the transition only after the browser has painted the jump.
    useEffect(() => {
        if (animate) return undefined;
        const frame = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
        return () => cancelAnimationFrame(frame);
    }, [animate]);

    const goTo = (page: number) => {
        setAnimate(true);
        setIndex(page);
    };

    return (
        <Box onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            {/* Hides the off-screen pages. overflow-y cannot be left visible alongside it —
                the browser would force it to auto and add a scrollbar — so the cards must
                size themselves honestly rather than relying on this not to clip them. */}
            <Box sx={{ overflow: 'hidden' }}>
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'stretch',
                        transform: `translateX(-${index * 100}%)`,
                        transition: animate ? `transform ${SLIDE_MS}ms cubic-bezier(0.4, 0, 0.2, 1)` : 'none',
                    }}
                >
                    {track.map((page, pageIndex) => (
                        <Box
                            key={pageIndex}
                            sx={{
                                flex: '0 0 100%',
                                display: 'grid',
                                gridTemplateColumns: `repeat(${PER_PAGE}, 1fr)`,
                                gap: '1rem',
                                alignItems: 'stretch',
                                // A short final page would otherwise stretch its cards across the row.
                                paddingRight: page.length < PER_PAGE ? 0 : undefined,
                            }}
                        >
                            {page.map((story) => (
                                <CarouselStoryCard key={`${pageIndex}-${story.slug}`} story={story} />
                            ))}
                        </Box>
                    ))}
                </Box>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'center', gap: '0.4rem', marginTop: '1rem' }}>
                {pages.map((_page, page) => {
                    const active = index % pageCount === page;
                    return (
                        <Box
                            key={page}
                            onClick={() => goTo(page)}
                            sx={{
                                width: active ? '22px' : '7px',
                                height: '7px',
                                borderRadius: '999px',
                                cursor: 'pointer',
                                backgroundColor: active ? 'primary.main' : 'rgba(0,0,0,0.18)',
                                transition: 'width 300ms, background-color 300ms',
                            }}
                        />
                    );
                })}
            </Box>
        </Box>
    );
};
