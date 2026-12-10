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
 * Ten hues that are far enough apart to tell apart and all sit at a similar weight on white.
 * A free 0-359 hue off the hash looked worse: it kept landing two cards of the same page a
 * few degrees apart, which reads as a mistake rather than as two colours.
 */
const STORY_HUES = [222, 174, 32, 347, 262, 160, 200, 20, 292, 88];

/** FNV-1a. Any decent avalanche would do; the %360 on a weak hash clustered badly. */
const hashTitle = (title: string): number => {
    let hash = 0x811c9dc5;
    for (const character of title) {
        hash ^= character.charCodeAt(0);
        hash = Math.imul(hash, 0x01000193) >>> 0;
    }
    return hash;
};

/**
 * A stable hue per story, picked from the palette by its title.
 *
 * It carries no meaning — it is identity, not category. Two stories about anxiety will land
 * on unrelated hues, and a retitled story changes colour. That is the deal: the colour makes
 * a card recognisable at a glance in a moving carousel, and claims nothing beyond that. With
 * ten hues and more than ten stories, two cards sharing one is a matter of time; nothing
 * breaks when they do, because nothing reads the colour as data.
 */
const storyHue = (title: string): number => STORY_HUES[hashTitle(title) % STORY_HUES.length];

/**
 * Text-only data story card: no thumbnail, because a generated picture tells a reader
 * nothing. Its colour comes from its title instead — see storyHue for what that does and
 * does not mean.
 */
const CarouselStoryCard: React.FC<{ story: DataStory }> = ({ story }) => {
    const navigate = useNavigate();
    const hue = storyHue(story.title);
    /** Dark enough to read as text on the card's own wash. */
    const ink = `hsl(${hue}, 52%, 27%)`;

    return (
        <Paper
            elevation={0}
            onClick={() => navigate(`/data-stories/${story.slug}`)}
            sx={{
                // No height: 100% here. The card is a grid item, so stretch already fills the
                // row; a percentage height made the row size to the card and the card to the
                // row, which resolved short and clipped the byline off the bottom.
                // The colour is the card itself — a wash, its border and its title — rather
                // than a stripe laid on top of a white card. Same identity, no furniture.
                padding: '1.15rem 1.25rem 1rem',
                borderRadius: '14px',
                border: `1px solid hsl(${hue}, 45%, 83%)`,
                backgroundColor: `hsl(${hue}, 68%, 95.5%)`,
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                transition: 'border-color 160ms, box-shadow 160ms, transform 160ms',
                '&:hover': {
                    borderColor: `hsl(${hue}, 48%, 68%)`,
                    boxShadow: '0 10px 28px rgba(16, 32, 48, 0.14)',
                    transform: 'translateY(-3px)',
                },
            }}
        >
            <ProvenanceBadge story={story} />

            <Typography
                sx={{ fontWeight: 700, fontSize: '1rem', lineHeight: 1.35, letterSpacing: '-0.01em', color: ink }}
            >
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
 *
 * `tone` only moves the page dots. The cards stay white on either background: on the blue
 * hero they read as physical cards laid on it, which is the effect we want, and a second
 * dark card style would be a whole visual language to maintain for one variant.
 */
export const StoryCarousel: React.FC<{ stories: DataStory[]; tone?: 'light' | 'dark' }> = ({
    stories,
    tone = 'light',
}) => {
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
                                backgroundColor:
                                    tone === 'dark'
                                        ? active
                                            ? 'rgba(255,255,255,0.92)'
                                            : 'rgba(255,255,255,0.3)'
                                        : active
                                          ? 'primary.main'
                                          : 'rgba(0,0,0,0.18)',
                                transition: 'width 300ms, background-color 300ms',
                            }}
                        />
                    );
                })}
            </Box>
        </Box>
    );
};
