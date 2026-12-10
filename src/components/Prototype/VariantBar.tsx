/**
 * PROTOTYPE — throwaway (issue #2025).
 * Floating bottom bar for switching between layout variants on a single route.
 * Reads and writes the `v` search param so any variant is linkable.
 */
import { Box, Chip, Typography } from '@mui/material';
import { useSearchParams } from 'react-router-dom';

export type VariantDefinition = {
    /** 1-based, matches ?v= */
    id: number;
    name: string;
    /** What this layout is betting on. Shown in the bar so a reviewer knows what they're judging. */
    thesis: string;
};

/** `fallbackId` is what you get with no ?v= — the chosen direction, once there is one. */
export const useVariant = (variants: VariantDefinition[], fallbackId?: number) => {
    const [searchParams] = useSearchParams();
    const requested = Number(searchParams.get('v'));
    const found = variants.find((variant) => variant.id === requested);
    const fallback = variants.find((variant) => variant.id === fallbackId);
    return found ?? fallback ?? variants[0];
};

/**
 * `variants` is everything ?v= can still resolve to; `visible` is what the bar offers as a
 * chip. They differ once a direction is settled: the rejected layouts stay reachable by URL
 * for reference, but stop being presented as live options.
 */
const VariantBar: React.FC<{
    variants: VariantDefinition[];
    label: string;
    visible?: VariantDefinition[];
    fallbackId?: number;
}> = ({ variants, label, visible, fallbackId }) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const active = useVariant(variants, fallbackId);
    const offered = visible ?? variants;

    return (
        <Box
            sx={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: 1300,
                backgroundColor: 'rgba(17, 24, 39, 0.96)',
                borderTop: '1px solid rgba(255,255,255,0.12)',
                padding: '0.5rem 1rem 0.6rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.35rem',
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <Typography
                    sx={{
                        color: 'rgba(255,255,255,0.45)',
                        fontSize: '0.7rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        fontWeight: 700,
                        marginRight: '0.25rem',
                    }}
                >
                    {label}
                </Typography>
                {offered.map((variant) => {
                    const isActive = variant.id === active.id;
                    return (
                        <Chip
                            key={variant.id}
                            size="small"
                            label={`${variant.id}. ${variant.name}`}
                            onClick={() => {
                                const next = new URLSearchParams(searchParams);
                                next.set('v', String(variant.id));
                                setSearchParams(next);
                                window.scrollTo({ top: 0 });
                            }}
                            sx={{
                                cursor: 'pointer',
                                fontWeight: isActive ? 700 : 500,
                                color: isActive ? '#111827' : 'rgba(255,255,255,0.8)',
                                backgroundColor: isActive ? '#ffffff' : 'rgba(255,255,255,0.08)',
                                '&:hover': {
                                    backgroundColor: isActive ? '#ffffff' : 'rgba(255,255,255,0.18)',
                                },
                            }}
                        />
                    );
                })}
            </Box>
            <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' }}>
                <strong style={{ color: 'rgba(255,255,255,0.9)' }}>{active.name}</strong> — {active.thesis}
            </Typography>
        </Box>
    );
};

export default VariantBar;
