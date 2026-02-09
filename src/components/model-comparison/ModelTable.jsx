const ModelTable = () => {
    const models = [
        { name: 'GPT-5 (Preview)', company: 'OpenAI', params: '2.5T', context: '1M', score: '98.5' },
        { name: 'Claude 3.5 Opus', company: 'Anthropic', params: 'Unknown', context: '200K', score: '97.2' },
        { name: 'Gemini 1.5 Ultra', company: 'Google', params: '1.8T', context: '2M', score: '96.8' },
        { name: 'Llama 4-400B', company: 'Meta', params: '400B', context: '128K', score: '94.5' },
    ];

    return (
        <div className="glass-panel rounded-2xl p-6 md:p-8 my-16">
            <h3 className="text-xl font-bold text-white mb-6 border-l-4 border-[var(--accent-green)] pl-3">
                Live Model Performance
            </h3>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-gray-400">
                    <thead className="text-xs uppercase bg-white/5 text-gray-300">
                        <tr>
                            <th className="px-4 py-3 rounded-l-lg">Model Name</th>
                            <th className="px-4 py-3">Company</th>
                            <th className="px-4 py-3">Params</th>
                            <th className="px-4 py-3">Context Window</th>
                            <th className="px-4 py-3 rounded-r-lg text-right">Benchmark</th>
                        </tr>
                    </thead>
                    <tbody>
                        {models.map((model, idx) => (
                            <tr key={idx} className="border-b border-gray-800 hover:bg-white/5 transition-colors">
                                <td className="px-4 py-4 font-medium text-[var(--accent-blue)]">
                                    {model.name}
                                </td>
                                <td className="px-4 py-4">{model.company}</td>
                                <td className="px-4 py-4">{model.params}</td>
                                <td className="px-4 py-4">{model.context}</td>
                                <td className="px-4 py-4 text-right font-mono text-[var(--accent-green)]">
                                    {model.score}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ModelTable;
