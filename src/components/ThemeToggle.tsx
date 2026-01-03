import React, { useEffect, useRef } from 'react';
import { animate } from 'animejs';

interface ThemeToggleProps {
    theme: 'light' | 'dark';
    onToggle: () => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, onToggle }) => {
    const sunRef = useRef<SVGCircleElement>(null);
    const moonRef = useRef<SVGPathElement>(null);
    const raysRef = useRef<SVGGElement>(null);
    const containerRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        console.log('ThemeToggle mounted');
        return () => console.log('ThemeToggle unmounted');
    }, []);

    useEffect(() => {
        console.log('ThemeToggle theme changed to:', theme);
        // Initial State Logic or subsequent animations
        // We want to animate FROM the previous state TO the new state

        if (theme === 'dark') {
            // Animate to Moon/Dark
            if (sunRef.current) {
                animate(sunRef.current, {
                    r: 8,
                    cx: 16,
                    cy: 16,
                    duration: 500,
                    easing: 'easeInOutElastic(1, .8)'
                });
            }
            if (raysRef.current) {
                animate(raysRef.current, {
                    opacity: 0,
                    scale: 0.5,
                    rotate: 180,
                    duration: 300,
                    easing: 'easeInQuad'
                });
            }
            if (moonRef.current) {
                animate(moonRef.current, {
                    opacity: 1,
                    translateX: 0,
                    translateY: 0,
                    scale: 1,
                    duration: 600,
                    delay: 1000, // delay needs to be ms in number usually, but let's check. v4 doc might be different. usually is. 
                    // v4 uses seconds? No, default is ms.
                    easing: 'easeOutElastic(1, .6)'
                });
            }
            if (containerRef.current) {
                animate(containerRef.current, {
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    duration: 500,
                    easing: 'linear'
                });
            }
        } else {
            // Animate to Sun/Light
            if (sunRef.current) {
                animate(sunRef.current, {
                    r: 5,
                    cx: 16,
                    cy: 16,
                    duration: 500,
                    easing: 'easeInOutElastic(1, .8)'
                });
            }
            if (raysRef.current) {
                animate(raysRef.current, {
                    opacity: 1,
                    scale: 1,
                    rotate: 0,
                    duration: 500,
                    delay: 100,
                    easing: 'easeOutElastic(1, .6)'
                });
            }
            if (moonRef.current) {
                animate(moonRef.current, {
                    opacity: 0,
                    translateX: 10,
                    translateY: -10,
                    scale: 0.5,
                    duration: 300,
                    easing: 'easeInQuad'
                });
            }
            if (containerRef.current) {
                animate(containerRef.current, {
                    backgroundColor: 'rgba(0, 0, 0, 0.05)',
                    borderColor: 'rgba(0, 0, 0, 0.1)',
                    duration: 500,
                    easing: 'linear'
                });
            }
        }
    }, [theme]);

    const handleClick = () => {
        console.log('ThemeToggle handleClick triggered');
        // Click animation (haptic visual)
        if (containerRef.current) {
            animate(containerRef.current, {
                scale: [0.9, 1],
                duration: 200,
                easing: 'easeOutQuad'
            });
        }

        onToggle();
    };

    return (
        <button
            ref={containerRef}
            onClick={handleClick}
            className="relative flex items-center justify-center w-10 h-10 rounded-full border overflow-hidden transition-colors"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Theme"
        >
            <svg width="32" height="32" viewBox="0 0 32 32" className="overflow-visible">
                {/* Sun Center */}
                <circle
                    ref={sunRef}
                    cx="16"
                    cy="16"
                    r="5"
                    fill={theme === 'dark' ? '#ffffff' : '#000000'}
                    className="transition-colors duration-500"
                />

                {/* Sun Rays */}
                <g ref={raysRef} className="origin-center">
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                        <rect
                            key={i}
                            x="15"
                            y="6"
                            width="2"
                            height="4"
                            rx="1"
                            transform={`rotate(${angle} 16 16)`}
                            fill={theme === 'dark' ? '#ffffff' : '#000000'}
                            className="transition-colors duration-500"
                        />
                    ))}
                </g>

                {/* Moon Mask / Overlay */}
                <path
                    ref={moonRef}
                    d="M16 8 C 11.58 8 8 11.58 8 16 C 8 20.42 11.58 24 16 24 C 17.5 24 18.9 23.5 20.1 22.7 A 6 6 0 0 1 14 12.5 C 14 12.3 14 12.2 14 12 C 14.6 10.5 15.6 9 16.9 8"
                    fill={theme === 'dark' ? '#ffffff' : '#000000'}
                    className="transition-colors duration-500"
                    style={{ transformOrigin: 'center' }}
                />
            </svg>
        </button>
    );
};

export default ThemeToggle;
