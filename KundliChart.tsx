import React from 'react';
import { motion } from 'framer-motion';

interface PlanetPosition {
    name: string;
    degree: number; // 0-360
    sign: string;
}

interface KundliChartProps {
    planets: PlanetPosition[];
}

const KundliChart: React.FC<KundliChartProps> = ({ planets }) => {
    // SVG constants
    const size = 300;
    const center = size / 2;
    const radius = size / 2 - 20;

    // Zodiac signs (simple wedges)
    const wedges = Array.from({ length: 12 }).map((_, i) => {
        const startAngle = (i * 30) - 90;
        const endAngle = ((i + 1) * 30) - 90;

        // Calculate path for wedge
        const x1 = center + radius * Math.cos(startAngle * Math.PI / 180);
        const y1 = center + radius * Math.sin(startAngle * Math.PI / 180);
        const x2 = center + radius * Math.cos(endAngle * Math.PI / 180);
        const y2 = center + radius * Math.sin(endAngle * Math.PI / 180);

        const pathData = `M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2} Z`;

        return (
            <g key={i}>
                <path d={pathData} fill="none" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1" />
                {/* Label for sign number */}
                <text
                    x={center + (radius - 20) * Math.cos(((startAngle + endAngle) / 2) * Math.PI / 180)}
                    y={center + (radius - 20) * Math.sin(((startAngle + endAngle) / 2) * Math.PI / 180)}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="rgba(255,255,255,0.5)"
                    fontSize="10"
                >
                    {i + 1}
                </text>
            </g>
        );
    });

    return (
        <div className="relative w-[300px] h-[300px] mx-auto">
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                <circle cx={center} cy={center} r={radius} fill="rgba(255,255,255,0.05)" stroke="rgba(255,215,0,0.5)" strokeWidth="2" />
                {wedges}

                {/* Planets */}
                {planets.map((planet, index) => {
                    const angle = (planet.degree - 90) * Math.PI / 180;
                    const dist = radius * 0.6 + (index % 3) * 15; // Stagger radius to avoid overlap
                    const x = center + dist * Math.cos(angle);
                    const y = center + dist * Math.sin(angle);

                    return (
                        <motion.g
                            key={planet.name}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <circle cx={x} cy={y} r="4" fill="#ffd700" />
                            <text x={x + 8} y={y + 4} fill="white" fontSize="10">{planet.name}</text>
                            <line x1={center} y1={center} x2={x} y2={y} stroke="rgba(255,215,0,0.2)" strokeDasharray="2,2" />
                        </motion.g>
                    );
                })}

                <circle cx={center} cy={center} r="4" fill="white" />
            </svg>
        </div>
    );
};

export default KundliChart;
