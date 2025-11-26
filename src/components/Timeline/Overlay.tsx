import React from 'react';
import type { ProcessedTechnology } from './types';
import { CATEGORY_COLORS, formatYear } from './utils/timelineUtils';

interface OverlayProps {
    tech: ProcessedTechnology | null;
    onClose: () => void;
}

export const Overlay: React.FC<OverlayProps> = ({ tech, onClose }) => {
    if (!tech) return null;

    const categoryColor = CATEGORY_COLORS[tech.Category];

    return (
        <div className="timeline-overlay" onClick={onClose}>
            <div
                className="timeline-overlay-panel"
                onClick={e => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="timeline-overlay-close"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <div className="timeline-overlay-header">
                    <span
                        className="timeline-overlay-badge"
                        style={{
                            backgroundColor: `${categoryColor}20`,
                            color: categoryColor
                        }}
                    >
                        {tech.Category}
                    </span>
                    <h2 className="timeline-overlay-title">{tech.Watershed}</h2>
                    <div className="timeline-overlay-meta">
                        {formatYear(tech.Year_Numeric)} — Speed: {tech.Speed_MPH > 1000000 ? 'Instant' : `${tech.Speed_MPH} MPH`}
                    </div>
                </div>

                <div className="timeline-overlay-body">
                    <p className="timeline-overlay-description">
                        {tech.details || tech.Description}
                    </p>

                    {tech.image_url && (
                        <div className="timeline-overlay-image">
                            <img
                                src={tech.image_url.startsWith('/') ? import.meta.env.BASE_URL + tech.image_url.slice(1) : tech.image_url}
                                alt={tech.Watershed}
                            />
                            <p className="timeline-overlay-image-caption">Visual representation of {tech.Watershed}</p>
                        </div>
                    )}

                    <div className="timeline-overlay-grid">
                        <div className="timeline-overlay-section">
                            <h3>Impact</h3>
                            <p>
                                {tech.Impact || `Reached ${tech.Access_Pop_Percent}% of the population at its peak. This technology fundamentally shifted how humans communicate.`}
                            </p>
                        </div>
                        <div className="timeline-overlay-section">
                            <h3>Evolution</h3>
                            <p>
                                {tech.Evolution || `Originated around ${formatYear(tech.Year_Numeric)} and continues to influence modern systems.`}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
