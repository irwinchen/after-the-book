import React from 'react';

interface IntroOverlayProps {
    onClose: () => void;
}

export const IntroOverlay: React.FC<IntroOverlayProps> = ({ onClose }) => {
    const [isExiting, setIsExiting] = React.useState(false);

    const handleStart = () => {
        setIsExiting(true);
        setTimeout(onClose, 700);
    };

    return (
        <div className={`timeline-intro ${isExiting ? 'is-exiting' : ''}`}>
            <div className="timeline-intro-panel">
                <h2 className="timeline-intro-title">A Timeline of Human Communication</h2>

                <p className="timeline-intro-description">
                    Explore the evolution of how we connect, from the first spoken words to the digital age.
                    This interactive timeline visualizes the speed, reach, and impact of communication technologies throughout history.
                </p>

                <div className="timeline-intro-instructions">
                    <div>
                        <h3>Navigate</h3>
                        <p>
                            • <strong>Scroll</strong> to zoom in/out<br/>
                            • <strong>Drag</strong> to pan the timeline
                        </p>
                    </div>
                    <div>
                        <h3>Interact</h3>
                        <p>
                            • <strong>Hover</strong> lines for quick stats<br/>
                            • <strong>Click</strong> labels for full details
                        </p>
                    </div>
                </div>

                <button
                    onClick={handleStart}
                    className="timeline-intro-button"
                >
                    Start Exploring
                </button>
            </div>
        </div>
    );
};
