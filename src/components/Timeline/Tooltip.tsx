import React from 'react';
import type { ProcessedTechnology } from './types';
import { CATEGORY_COLORS, DECLINING_TECHNOLOGIES, formatYear } from './utils/timelineUtils';

interface TooltipProps {
    tech: ProcessedTechnology | null;
    position: { x: number; y: number } | null;
}

export const Tooltip: React.FC<TooltipProps> = ({ tech, position }) => {
    const tooltipRef = React.useRef<HTMLDivElement>(null);
    const [adjustedPos, setAdjustedPos] = React.useState<{left: number, top: number} | null>(null);

    React.useLayoutEffect(() => {
        if (!tech || !position || !tooltipRef.current) return;

        const rect = tooltipRef.current.getBoundingClientRect();
        const padding = 15;
        const margin = 10;

        let left = position.x + padding;
        let top = position.y - padding;

        if (left + rect.width > window.innerWidth - margin) {
            left = position.x - rect.width - padding;
            if (left < margin) {
                left = window.innerWidth - rect.width - margin;
            }
        }
        if (left < margin) left = margin;

        if (top + rect.height > window.innerHeight - margin) {
            top = window.innerHeight - rect.height - margin;
        }
        if (top < margin) top = margin;

        setAdjustedPos({ left, top });
    }, [tech, position]);

    if (!tech || !position) return null;

    const categoryColor = CATEGORY_COLORS[tech.Category];

    const getDateRange = (tech: ProcessedTechnology) => {
        const startYear = formatYear(tech.Year_Numeric);
        const declineInfo = DECLINING_TECHNOLOGIES[tech.Watershed];

        if (declineInfo && declineInfo.endYear) {
            if (declineInfo.endYear === 2025) {
                return `${startYear} – Present`;
            }
            return `${startYear} – ${formatYear(declineInfo.endYear)}`;
        }
        return `${startYear} – Present`;
    };

    const style: React.CSSProperties = adjustedPos ? {
        left: adjustedPos.left,
        top: adjustedPos.top,
        opacity: 1,
        visibility: 'visible',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5)'
    } : {
        left: 0,
        top: 0,
        opacity: 0,
        visibility: 'hidden',
        pointerEvents: 'none'
    };

    return (
        <div
            ref={tooltipRef}
            className="timeline-tooltip"
            style={style}
        >
            <div className="timeline-tooltip-header">
                <div className="timeline-tooltip-title">{tech.Watershed}</div>
                <div
                    className="timeline-tooltip-category"
                    style={{ color: categoryColor }}
                >
                    {tech.Category}
                </div>
            </div>
            <div className="timeline-tooltip-date">{getDateRange(tech)}</div>
            <div className="timeline-tooltip-description">
                {tech.Description}
            </div>
            {tech.image_url && (
                <div className="timeline-tooltip-image">
                    <img
                        src={tech.image_url.startsWith('/') ? import.meta.env.BASE_URL + tech.image_url.slice(1) : tech.image_url}
                        alt={tech.Watershed}
                    />
                </div>
            )}
            <div className="timeline-tooltip-hint">Click for more details</div>
        </div>
    );
};
