const LiveTicker = () => {
    return (
        <div className="flex items-center space-x-6 text-xs font-mono text-gray-400 overflow-hidden whitespace-nowrap">
            <div className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-(--accent-green) animate-pulse mr-2"></span>
                <span className="text-(--accent-green)">GPT-5: ONLINE</span>
            </div>
            <div className="flex items-center">
                <span className="text-gray-500 mr-1">NVDA:</span>
                <span className="text-(--accent-green)">▲ 2.4%</span>
            </div>
            <div className="flex items-center">
                <span className="text-gray-500 mr-1">ETH:</span>
                <span className="text-red-400">▼ 0.8%</span>
            </div>
             <div className="flex items-center">
                <span className="text-gray-500 mr-1">ENERGY:</span>
                <span className="text-yellow-400">⚡ 98% CAP</span>
            </div>
             <div className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-(--accent-blue) animate-pulse mr-2"></span>
                <span className="text-(--accent-green)">News Stream: LIVE</span>
            </div>
        </div>
    );
};

export default LiveTicker;
