import { AutoAwesome as AutoAwesomeIcon, BuildCircle as BuildCircleIcon, CollectionsBookmark as CollectionsBookmarkIcon, NorthEast as NorthEastIcon, Place as PlaceIcon, Psychology as PsychologyIcon, Search as SearchIcon } from '@mui/icons-material';
/**
 * PROTOTYPE — throwaway (issue #2025).
 * Small shared pieces the Hub variants rearrange. Deliberately dumb: all presentation,
 * no state beyond the search box's own text.
 */
import { Box, Button, Chip, InputBase, Paper, Typography } from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HubDestination, HUB_STATS } from '../Hub.mockData';

export const DestinationIcon: React.FC<{ icon: HubDestination['icon']; fontSize?: 'small' | 'medium' | 'large' }> = ({
    icon,
    fontSize = 'medium',
}) => {
    const props = { fontSize };
    switch (icon) {
        case 'search':
            return <SearchIcon {...props} />;
        case 'pin':
            return <PlaceIcon {...props} />;
        case 'stories':
            return <CollectionsBookmarkIcon {...props} />;
        case 'build':
            return <BuildCircleIcon {...props} />;
        case 'decode':
            return <PsychologyIcon {...props} />;
        case 'agent':
            return <AutoAwesomeIcon {...props} />;
    }
};

/**
 * Marks a destination that does not exist yet, so a reviewer doesn't think it's broken.
 * `tone="dark"` is for a dark surface: the default black-on-translucent-black disappears
 * entirely against the blue hero, which defeats the point of the tag.
 */
export const ComingSoonTag: React.FC<{ tone?: 'light' | 'dark' }> = ({ tone = 'light' }) => (
    <Chip
        label="Coming soon"
        size="small"
        sx={{
            height: '18px',
            fontSize: '0.62rem',
            fontWeight: 700,
            letterSpacing: '0.04em',
            backgroundColor: tone === 'dark' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.06)',
            color: tone === 'dark' ? 'rgba(255,255,255,0.88)' : 'rgba(0,0,0,0.5)',
        }}
    />
);

type TileProps = {
    destination: HubDestination;
    /** card: boxed with blurb. row: horizontal, compact. chip: label only. */
    shape?: 'card' | 'row' | 'chip';
};

export const DestinationTile: React.FC<TileProps> = ({ destination, shape = 'card' }) => {
    const navigate = useNavigate();
    const live = destination.href !== null;
    const go = () => {
        if (destination.href) navigate(destination.href);
    };
    const dim = destination.emphasis === 'secondary';

    if (shape === 'chip') {
        return (
            <Chip
                icon={<DestinationIcon icon={destination.icon} fontSize="small" />}
                label={destination.label}
                onClick={go}
                variant={dim ? 'outlined' : 'filled'}
                sx={{
                    cursor: live ? 'pointer' : 'default',
                    height: '38px',
                    paddingX: '0.35rem',
                    fontWeight: 600,
                    fontSize: '0.88rem',
                    opacity: dim ? 0.72 : 1,
                    backgroundColor: dim ? 'transparent' : `${destination.accent}14`,
                    color: destination.accent,
                    borderColor: `${destination.accent}55`,
                    '& .MuiChip-icon': { color: destination.accent },
                    '&:hover': { backgroundColor: `${destination.accent}26` },
                }}
            />
        );
    }

    if (shape === 'row') {
        return (
            <Box
                onClick={go}
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                    padding: '0.7rem 0.9rem',
                    borderRadius: '8px',
                    cursor: live ? 'pointer' : 'default',
                    opacity: dim ? 0.78 : 1,
                    '&:hover': { backgroundColor: 'rgba(0,0,0,0.035)' },
                }}
            >
                <Box sx={{ color: destination.accent, display: 'flex' }}>
                    <DestinationIcon icon={destination.icon} />
                </Box>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Typography sx={{ fontWeight: 600, fontSize: '0.95rem' }}>{destination.label}</Typography>
                        {!live && <ComingSoonTag />}
                    </Box>
                    <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>{destination.short}</Typography>
                </Box>
                {live && <NorthEastIcon sx={{ fontSize: '1rem', color: 'rgba(0,0,0,0.3)' }} />}
            </Box>
        );
    }

    return (
        <Paper
            elevation={0}
            onClick={go}
            sx={{
                padding: '1.15rem 1.25rem',
                border: '1px solid',
                borderColor: dim ? 'rgba(0,0,0,0.09)' : `${destination.accent}3d`,
                borderRadius: '12px',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.4rem',
                cursor: live ? 'pointer' : 'default',
                backgroundColor: dim ? 'rgba(0,0,0,0.015)' : '#fff',
                opacity: dim ? 0.85 : 1,
                transition: 'border-color 120ms, transform 120ms',
                '&:hover': live
                    ? { borderColor: destination.accent, transform: 'translateY(-2px)' }
                    : { borderColor: 'rgba(0,0,0,0.16)' },
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Box sx={{ color: destination.accent, display: 'flex' }}>
                    <DestinationIcon icon={destination.icon} />
                </Box>
                <Typography sx={{ fontWeight: 700, fontSize: '1rem', flex: 1 }}>{destination.label}</Typography>
                {!live && <ComingSoonTag />}
            </Box>
            <Typography sx={{ fontSize: '0.85rem', color: 'text.secondary', lineHeight: 1.45 }}>
                {destination.blurb}
            </Typography>
            {destination.note && (
                <Typography
                    sx={{
                        marginTop: 'auto',
                        paddingTop: '0.5rem',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        color: destination.accent,
                    }}
                >
                    {destination.note}
                </Typography>
            )}
        </Paper>
    );
};

/**
 * Pass-through search. The Hub owns no results: it hands the query to /explore.
 */
export const HubSearch: React.FC<{ size?: 'hero' | 'inline'; placeholder?: string }> = ({
    size = 'hero',
    placeholder = 'Search meta-analyses by concept, term or author',
}) => {
    const [value, setValue] = useState('');
    const navigate = useNavigate();
    const hero = size === 'hero';

    return (
        <Paper
            component="form"
            elevation={0}
            onSubmit={(event: React.FormEvent) => {
                event.preventDefault();
                navigate(`/explore?q=${encodeURIComponent(value)}`);
            }}
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: hero ? '0.3rem 0.4rem 0.3rem 1.1rem' : '0.1rem 0.25rem 0.1rem 0.75rem',
                border: '1px solid',
                borderColor: hero ? 'rgba(0,0,0,0.18)' : 'rgba(0,0,0,0.14)',
                borderRadius: '999px',
                width: '100%',
                '&:focus-within': { borderColor: 'primary.main', boxShadow: '0 0 0 3px rgba(0,119,182,0.12)' },
            }}
        >
            <SearchIcon sx={{ color: 'rgba(0,0,0,0.4)', fontSize: hero ? '1.5rem' : '1.2rem' }} />
            <InputBase
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder={placeholder}
                sx={{ flex: 1, fontSize: hero ? '1.05rem' : '0.9rem' }}
            />
            <Button
                type="submit"
                variant="contained"
                disableElevation
                sx={{ borderRadius: '999px', paddingX: hero ? '1.5rem' : '1rem', fontSize: hero ? '0.95rem' : '0.8rem' }}
            >
                Search
            </Button>
        </Paper>
    );
};

export const HubStats: React.FC<{ align?: 'left' | 'center'; tone?: 'light' | 'dark' }> = ({
    align = 'center',
    tone = 'light',
}) => (
    <Box
        sx={{
            display: 'flex',
            gap: '2.25rem',
            justifyContent: align === 'center' ? 'center' : 'flex-start',
            flexWrap: 'wrap',
        }}
    >
        {HUB_STATS.map((stat) => (
            <Box key={stat.label} sx={{ textAlign: align === 'center' ? 'center' : 'left' }}>
                <Typography
                    sx={{
                        fontSize: '1.35rem',
                        fontWeight: 700,
                        lineHeight: 1.1,
                        color: tone === 'dark' ? '#fff' : 'text.primary',
                    }}
                >
                    {stat.value}
                </Typography>
                <Typography
                    sx={{
                        fontSize: '0.72rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.07em',
                        color: tone === 'dark' ? 'rgba(255,255,255,0.65)' : 'text.secondary',
                    }}
                >
                    {stat.label}
                </Typography>
            </Box>
        ))}
    </Box>
);

/** The "make your own data story" affordance. Nothing behind it; placement is the point. */
export const CreateDataStoryCta: React.FC<{ variant?: 'banner' | 'card' | 'inline' | 'tile' }> = ({
    variant = 'banner',
}) => {
    const navigate = useNavigate();
    const copy = {
        eyebrow: 'Neurosynth Data Stories',
        title: 'Build your own data story',
        body: 'Point Claude at our MCP server, have it query the database and write you a dashboard, then publish it here.',
        action: 'See how it works',
    };

    if (variant === 'inline') {
        return (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <AutoAwesomeIcon sx={{ color: '#c1446b', fontSize: '1.2rem' }} />
                <Typography sx={{ fontSize: '0.9rem' }}>{copy.title} with an agent.</Typography>
                <Button size="small" onClick={() => navigate('/agents')} sx={{ textTransform: 'none' }}>
                    {copy.action}
                </Button>
            </Box>
        );
    }

    if (variant === 'tile') {
        return (
            <Paper
                elevation={0}
                onClick={() => navigate('/agents')}
                sx={{
                    padding: '1.15rem 1.25rem',
                    borderRadius: '12px',
                    border: '1px dashed rgba(193,68,107,0.5)',
                    backgroundColor: 'rgba(193,68,107,0.04)',
                    cursor: 'pointer',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.4rem',
                    '&:hover': { backgroundColor: 'rgba(193,68,107,0.08)' },
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <AutoAwesomeIcon sx={{ color: '#c1446b' }} />
                    <Typography sx={{ fontWeight: 700, fontSize: '1rem' }}>{copy.title}</Typography>
                </Box>
                <Typography sx={{ fontSize: '0.85rem', color: 'text.secondary', lineHeight: 1.45 }}>
                    {copy.body}
                </Typography>
            </Paper>
        );
    }

    if (variant === 'card') {
        return (
            <Paper
                elevation={0}
                sx={{
                    padding: '1.5rem',
                    borderRadius: '14px',
                    border: '1px dashed rgba(193,68,107,0.45)',
                    backgroundColor: 'rgba(193,68,107,0.04)',
                    textAlign: 'center',
                }}
            >
                <AutoAwesomeIcon sx={{ color: '#c1446b', fontSize: '1.8rem' }} />
                <Typography sx={{ fontWeight: 700, fontSize: '1.05rem', marginTop: '0.4rem' }}>{copy.title}</Typography>
                <Typography sx={{ fontSize: '0.85rem', color: 'text.secondary', margin: '0.4rem 0 0.9rem' }}>
                    {copy.body}
                </Typography>
                <Button variant="outlined" onClick={() => navigate('/agents')} sx={{ textTransform: 'none' }}>
                    {copy.action}
                </Button>
            </Paper>
        );
    }

    return (
        <Paper
            elevation={0}
            sx={{
                padding: '1.25rem 1.5rem',
                borderRadius: '14px',
                border: '1px dashed rgba(193,68,107,0.45)',
                backgroundColor: 'rgba(193,68,107,0.04)',
                display: 'flex',
                alignItems: 'center',
                gap: '1.25rem',
                flexWrap: 'wrap',
            }}
        >
            <AutoAwesomeIcon sx={{ color: '#c1446b', fontSize: '1.9rem' }} />
            <Box sx={{ flex: 1, minWidth: '260px' }}>
                <Typography
                    sx={{
                        fontSize: '0.7rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.09em',
                        fontWeight: 700,
                        color: '#c1446b',
                    }}
                >
                    {copy.eyebrow}
                </Typography>
                <Typography sx={{ fontWeight: 700, fontSize: '1.05rem' }}>{copy.title}</Typography>
                <Typography sx={{ fontSize: '0.86rem', color: 'text.secondary' }}>{copy.body}</Typography>
            </Box>
            <Button variant="contained" disableElevation onClick={() => navigate('/agents')} sx={{ textTransform: 'none' }}>
                {copy.action}
            </Button>
        </Paper>
    );
};

/** Banner stating this route is a prototype, so nobody mistakes it for the real thing. */
export const PrototypeNotice: React.FC<{ text: string }> = ({ text }) => (
    <Box
        sx={{
            padding: '0.4rem 0.8rem',
            borderRadius: '6px',
            backgroundColor: 'rgba(239,138,36,0.1)',
            border: '1px solid rgba(239,138,36,0.3)',
            marginBottom: '1.25rem',
        }}
    >
        <Typography sx={{ fontSize: '0.76rem', color: '#8a4b00' }}>
            <strong>Prototype</strong> — {text} Mock data, desktop only, logged-out only. Issue #2025.
        </Typography>
    </Box>
);
