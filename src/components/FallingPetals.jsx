import { useState, useEffect } from 'react';

const flowerColors = [
    { petals: '#2d6a4f', center: '#FFFFFF' },
    { petals: '#40916c', center: '#FFF8F0' },
    { petals: '#1b4332', center: '#FFFFFF' },
    { petals: '#52b788', center: '#FFFFFF' },
    { petals: '#2d6a4f', center: '#FFF5F5' },
    { petals: '#3a7d5e', center: '#FFFFFF' },
    { petals: '#1b4332', center: '#FFF0F0' },
    { petals: '#40916c', center: '#FFFFFF' },
];

function FlowerSVG({ size, color, rotation }) {
    const cx = size / 2;
    const cy = size / 2;
    const petalW = size * 0.28;
    const petalH = size * 0.42;
    const centerR = size * 0.16;
    const offset = petalH * 0.48;

    return (
        <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            style={{ transform: `rotate(${rotation}deg)` }}
        >
            {[0, 72, 144, 216, 288].map((angle, i) => {
                const rad = (angle * Math.PI) / 180;
                const px = cx + Math.sin(rad) * offset;
                const py = cy - Math.cos(rad) * offset;
                return (
                    <ellipse
                        key={i}
                        cx={px}
                        cy={py}
                        rx={petalW}
                        ry={petalH}
                        fill={color.petals}
                        transform={`rotate(${angle}, ${px}, ${py})`}
                    />
                );
            })}
            <circle cx={cx} cy={cy} r={centerR} fill={color.center} />
        </svg>
    );
}

function randomBetween(min, max) {
    return min + Math.random() * (max - min);
}

export default function FallingPetals() {
    const [flowers, setFlowers] = useState([]);

    useEffect(() => {
        const positions = [
            { left: -3, top: 6, size: 110 },
            { left: 90, top: 2, size: 85 },
            { left: 4, top: 32, size: 65 },
            { left: 93, top: 26, size: 95 },
            { left: -2, top: 54, size: 100 },
            { left: 88, top: 48, size: 75 },
            { left: 8, top: 74, size: 55 },
            { left: 91, top: 72, size: 80 },
            { left: 1, top: 90, size: 70 },
            { left: 82, top: 92, size: 60 },
            { left: 48, top: 4, size: 50 },
            { left: 55, top: 88, size: 55 },
        ];

        const generated = positions.map((pos, i) => ({
            id: i,
            ...pos,
            color: flowerColors[i % flowerColors.length],
            rotation: randomBetween(0, 360),
            opacity: randomBetween(0.12, 0.25),
            animDelay: randomBetween(0, 5),
        }));

        setFlowers(generated);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {flowers.map((flower) => (
                <div
                    key={flower.id}
                    className="absolute flower-float"
                    style={{
                        left: `${flower.left}%`,
                        top: `${flower.top}%`,
                        opacity: flower.opacity,
                        animationDelay: `${flower.animDelay}s`,
                    }}
                >
                    <FlowerSVG
                        size={flower.size}
                        color={flower.color}
                        rotation={flower.rotation}
                    />
                </div>
            ))}
        </div>
    );
}
