import React, { useState } from 'react';
import { fetchTweet, analyzeText } from '../services/api';
import Loader from './Loader';
import ResultCard from './ResultCard';

const Analyzer = () => {
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');

    const handleAnalyze = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        setLoading(true);
        setError('');
        setResult(null);

        let textToAnalyze = input;
        let username = "Unknown";

        try {
            if (input.match(/https?:\/\/(www\.)?(twitter|x)\.com\/.+\/status\/\d+/)) {
                const fetched = await fetchTweet(input);
                textToAnalyze = fetched.tweet_text;
                username = fetched.username;
            }

            const res = await analyzeText(textToAnalyze, username);
            setResult(res);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto w-full px-4 py-8">
            <div className="bg-[#16181C] rounded-2xl border border-[#2F3336] p-4 relative shadow-2xl overflow-hidden focus-within:border-[#1DA1F2] transition-colors">
                <form onSubmit={handleAnalyze} className="flex flex-col space-y-4">
                    <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-[#2F3336] shrink-0 border-2 border-transparent focus-within:border-[#1DA1F2]">
                            <div className="w-full h-full bg-gradient-to-tr from-[#1DA1F2] to-[#125B8A]" />
                        </div>
                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Paste X URL or type text to analyze..."
                            className="flex-1 bg-transparent border-none text-[#E7E9EA] text-lg lg:text-xl placeholder-[#71767B] resize-none focus:ring-0 outline-none pb-4"
                            rows={3}
                        />
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-[#2F3336]">
                        <div className="flex space-x-2 text-[#1DA1F2]">
                            <div className="p-2 hover:bg-[#1DA1F2]/10 rounded-full cursor-pointer transition-colors">
                                <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 fill-current"><g><path d="M3 5.5C3 4.119 4.119 3 5.5 3h13C19.881 3 21 4.119 21 5.5v13c0 1.381-1.119 2.5-2.5 2.5h-13C4.119 21 3 19.881 3 18.5v-13zM5.5 5c-.276 0-.5.224-.5.5v9.086l3-3 3 3 5-5 3 3V5.5c0-.276-.224-.5-.5-.5h-13zM19 15.414l-3-3-5 5-3-3-3 3V18.5c0 .276.224.5.5.5h13c.276 0 .5-.224.5-.5v-3.086zM9.75 7C8.784 7 8 7.784 8 8.75s.784 1.75 1.75 1.75 1.75-.784 1.75-1.75S10.716 7 9.75 7z"></path></g></svg>
                            </div>
                        </div>
                        <button
                            type="submit"
                            disabled={loading || !input.trim()}
                            className="bg-[#1DA1F2] text-white px-6 py-2 rounded-full font-bold transition-all hover:bg-[#1A8CD8] disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95 shadow-lg shadow-[#1DA1F2]/20"
                        >
                            Post Analysis
                        </button>
                    </div>
                </form>
            </div>

            {loading && <div className="mt-8"><Loader /></div>}
            {error && <div className="mt-4 p-4 text-center text-[#F4212E] bg-red-900/10 rounded-xl border border-red-900/50">{error}</div>}
            {result && <ResultCard result={result} />}
        </div>
    );
};

export default Analyzer;
