import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const RiskMeter = ({ riskLevel, toxicityScore }) => {
    const barRef = useRef(null);

    const getColor = () => {
        if (riskLevel === 'High') return '#F4212E';
        if (riskLevel === 'Medium') return '#FFAD1F';
        return '#00BA7C';
    };

    const color = getColor();
    const percentage = (toxicityScore * 100).toFixed(1);

    useEffect(() => {
        gsap.fromTo(
            barRef.current,
            { width: '0%' },
            { width: `${percentage}%`, duration: 1.5, ease: 'power3.out', delay: 0.2 }
        );
    }, [percentage]);

    return (
        <div className="w-full bg-[#16181C] border border-[#2F3336] rounded-2xl p-4 my-4">
            <div className="flex justify-between items-center mb-2">
                <span className="text-[#E7E9EA] font-bold text-sm">Toxicity Risk: <span style={{ color }}>{riskLevel}</span></span>
                <span className="text-[#71767B] text-xs font-mono">{percentage}%</span>
            </div>
            <div className="w-full h-2 bg-[#2F3336] rounded-full overflow-hidden">
                <div ref={barRef} className="h-full rounded-full" style={{ backgroundColor: color }} />
            </div>
        </div>
    );
};

export default RiskMeter;
