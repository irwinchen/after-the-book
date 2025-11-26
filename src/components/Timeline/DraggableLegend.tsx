import React, { useState, useEffect, useRef } from 'react';
import type { Category } from './types';
import { CATEGORY_COLORS } from './utils/timelineUtils';

interface DraggableLegendProps {
    categories: Category[];
    selectedCategories: Category[];
    onToggleCategory: (category: Category) => void;
}

export const DraggableLegend: React.FC<DraggableLegendProps> = ({
    categories,
    selectedCategories,
    onToggleCategory
}) => {
    const [isOpen, setIsOpen] = useState(true);
    const [position, setPosition] = useState({ x: 20, y: typeof window !== 'undefined' ? window.innerHeight - 300 : 300 });
    const [isDragging, setIsDragging] = useState(false);
    const dragOffset = useRef({ x: 0, y: 0 });
    const legendRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setPosition({ x: window.innerWidth - 220, y: window.innerHeight - 400 });
        }
    }, []);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (isDragging) {
                setPosition({
                    x: e.clientX - dragOffset.current.x,
                    y: e.clientY - dragOffset.current.y
                });
            }
        };

        const handleMouseUp = () => {
            setIsDragging(false);
        };

        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging]);

    const handleMouseDown = (e: React.MouseEvent) => {
        if (e.button !== 0) return;

        if (legendRef.current) {
            const rect = legendRef.current.getBoundingClientRect();
            dragOffset.current = {
                x: e.clientX - rect.left,
                y: e.clientY - rect.top
            };
            setIsDragging(true);
        }
    };

    const toggleOpen = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsOpen(!isOpen);
    };

    return (
        <div
            ref={legendRef}
            className="timeline-legend"
            style={{
                left: position.x,
                top: position.y,
                cursor: isDragging ? 'grabbing' : 'default'
            }}
        >
            <div
                className="timeline-legend-header"
                onMouseDown={handleMouseDown}
            >
                <div className="timeline-legend-title">
                    Categories
                </div>
                <button
                    onClick={toggleOpen}
                    className={`timeline-legend-toggle ${isOpen ? 'is-open' : ''}`}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </button>
            </div>

            <div className={`timeline-legend-content ${isOpen ? 'is-open' : 'is-closed'}`}>
                <div className="timeline-legend-inner">
                    <div className="timeline-legend-list">
                        {categories.map(cat => {
                            const isActive = selectedCategories.includes(cat);
                            return (
                                <label
                                    key={cat}
                                    className="timeline-legend-item"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <input
                                        type="checkbox"
                                        checked={isActive}
                                        onChange={() => onToggleCategory(cat)}
                                        className="timeline-legend-checkbox"
                                    />
                                    <div
                                        className={`timeline-legend-color ${!isActive ? 'is-inactive' : ''}`}
                                        style={{ backgroundColor: CATEGORY_COLORS[cat] }}
                                    />
                                    <span className={`timeline-legend-label ${!isActive ? 'is-inactive' : ''}`}>
                                        {cat}
                                    </span>
                                </label>
                            );
                        })}
                    </div>
                    <div className="timeline-legend-footer">
                        Each horizontal line represents a communication technology's timeline. Hover for details.
                    </div>
                </div>
            </div>
        </div>
    );
};
