import React, { useEffect, useRef } from 'react';
import { slideUpCard } from '../animations/gsapAnimations';
import RiskMeter from './RiskMeter';

const ResultCard = ({ result }) => {
    const cardRef = useRef(null);

    useEffect(() => {
        slideUpCard(cardRef.current);
    }, [result]);

    if (!result) return null;

    return (
        <div ref={cardRef} className="mt-6 border border-[#2F3336] rounded-2xl bg-[#000000] overflow-hidden hover:bg-white/[0.02] transition-colors p-4 relative">
            <div className="absolute top-0 left-0 w-1 h-full" style={{ backgroundColor: result.risk_level === 'High' ? '#F4212E' : '#1DA1F2' }} />

            <div className="pl-4">
                <div className="flex items-center space-x-2 mb-4 cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1DA1F2] to-purple-600 shadow-lg" />
                    <div className="flex flex-col">
                        <span className="font-bold text-[#E7E9EA] hover:underline">{result.username}</span>
                        <span className="text-[#71767B] text-sm md:text-xs">Analyzed Tweet</span>
                    </div>
                </div>

                <p className="text-[#E7E9EA] text-base leading-relaxed mb-4">{result.tweet_text}</p>

                <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-[#16181C] p-3 rounded-xl border border-[#2F3336]">
                        <span className="text-[#71767B] text-xs uppercase tracking-wide block mb-1">Tone</span>
                        <span className="text-[#1DA1F2] font-semibold flex items-center gap-2">
                            {result.tone}
                            {result.sarcasm_detected && <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded-full">Sarcasm!</span>}
                        </span>
                    </div>

                    <div className="bg-[#16181C] p-3 rounded-xl border border-[#2F3336]">
                        <span className="text-[#71767B] text-xs uppercase tracking-wide block mb-1">Category</span>
                        <span className="text-[#E7E9EA] font-semibold">{result.classification}</span>
                    </div>
                </div>

                <RiskMeter riskLevel={result.risk_level} toxicityScore={result.toxicity_score} />

                <div className="mt-4 bg-[#16181C] p-4 rounded-xl border border-[#2F3336]">
                    <span className="text-[#1DA1F2] text-xs font-bold uppercase tracking-wider mb-2 flex items-center">
                        <svg className="w-4 h-4 mr-1 text-[#1DA1F2]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12c0 1.33.26 2.61.73 3.77-.32 1.43-1.01 2.87-1.12 3.1-.1.21-.12.44-.04.66.08.22.25.4.47.46.22.06.45.02.64-.1.23-.15 1.77-1.22 3.18-1.46C7.08 19.33 8.49 20 10 20c5.52 2 10-2.48 10-8s-4.48-10-10-10zm0 16c-1.35 0-2.65-.29-3.83-.82-.26-.11-.56-.1-.81.04-1.28.74-2.58 1.48-2.67 1.54.55-1.18 1.05-2.51 1.25-2.95.09-.22.05-.48-.12-.66-1.1-1.16-1.82-2.73-1.82-4.43 0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z" /></svg>
                        AI Summary
                    </span>
                    <p className="text-[#E7E9EA] text-sm italic border-l-2 border-[#1DA1F2] pl-3 py-1">
                        {result.summary}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ResultCard;
