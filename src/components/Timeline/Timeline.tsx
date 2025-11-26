import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { TimelineChart } from './TimelineChart';
import { Tooltip } from './Tooltip';
import { Overlay } from './Overlay';
import { IntroOverlay } from './IntroOverlay';
import { DraggableLegend } from './DraggableLegend';
import { loadData } from './utils/dataLoader';
import type { ProcessedTechnology, Category, ExternalEvent } from './types';
import { CATEGORIES } from './utils/timelineUtils';

export const Timeline: React.FC = () => {
    const [data, setData] = useState<ProcessedTechnology[]>([]);
    const [events, setEvents] = useState<ExternalEvent[]>([]);
    const [selectedCategories, setSelectedCategories] = useState<Category[]>(CATEGORIES as Category[]);
    const [hoveredTech, setHoveredTech] = useState<ProcessedTechnology | null>(null);
    const [tooltipPos, setTooltipPos] = useState<{x: number, y: number} | null>(null);
    const [selectedTech, setSelectedTech] = useState<ProcessedTechnology | null>(null);
    const [showIntro, setShowIntro] = useState(true);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData().then(({ technologies, events }) => {
            setData(technologies);
            setEvents(events);
            setLoading(false);
        });
    }, []);

    const filteredData = useMemo(() => {
        return data.filter(d => selectedCategories.includes(d.Category));
    }, [data, selectedCategories]);

    const handleCategoryToggle = useCallback((category: Category) => {
        setSelectedCategories(prev =>
            prev.includes(category)
                ? prev.filter(c => c !== category)
                : [...prev, category]
        );
    }, []);

    const handleTooltip = useCallback((event: React.MouseEvent | MouseEvent, tech: ProcessedTechnology | null) => {
        if (tech) {
            setHoveredTech(tech);
            setTooltipPos({ x: event.clientX, y: event.clientY });
        } else {
            setHoveredTech(null);
            setTooltipPos(null);
        }
    }, []);

    const handleTechClick = useCallback((tech: ProcessedTechnology) => {
        setSelectedTech(tech);
    }, []);

    if (loading) {
        return <div className="timeline-loading">Loading Timeline...</div>;
    }

    return (
        <div className="timeline-root">
            {/* Header */}
            <div className="timeline-header">
                <h1 className="timeline-title">The History of Human Communication</h1>
                <div className="timeline-subtitle">Timeline of communication technologies from 50,000 BCE to present</div>
            </div>

            {/* Intro Overlay */}
            {showIntro && (
                <IntroOverlay onClose={() => setShowIntro(false)} />
            )}

            {/* Draggable Legend */}
            <DraggableLegend
                categories={CATEGORIES as Category[]}
                selectedCategories={selectedCategories}
                onToggleCategory={handleCategoryToggle}
            />

            {/* Main Chart */}
            <div style={{ width: '100%', height: '100%' }}>
                <TimelineChart
                    data={filteredData}
                    events={events}
                    onTooltip={handleTooltip}
                    onTechClick={handleTechClick}
                />
            </div>

            {/* Tooltip */}
            <Tooltip tech={hoveredTech} position={tooltipPos} />

            {/* Overlay */}
            {selectedTech && (
                <Overlay tech={selectedTech} onClose={() => setSelectedTech(null)} />
            )}
        </div>
    );
};

export default Timeline;
