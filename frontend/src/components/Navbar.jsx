import React from 'react';

const Navbar = () => {
    return (
        <nav className="w-full border-b border-[#2F3336] p-4 bg-black/80 backdrop-blur-md sticky top-0 z-50">
            <div className="max-w-3xl mx-auto flex items-center justify-between">
                <div className="flex items-center space-x-2">
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="w-8 h-8 fill-[#E7E9EA]">
                        <g><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></g>
                    </svg>
                    <span className="text-[#E7E9EA] font-bold text-xl">Insight</span>
                </div>
                <div className="text-[#1DA1F2] cursor-pointer hover:bg-white/10 px-4 py-2 rounded-full transition-colors font-semibold text-sm">
                    Analytics Dashboard
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
