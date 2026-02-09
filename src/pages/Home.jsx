
import { Link } from 'react-router-dom';
import { articles } from '../data/articles';
import HeroGrid from '../components/HeroGrid';
import ModelTable from '../components/model-comparison/ModelTable';
import SEO from '../components/SEO';

const Home = () => {
    const recentArticles = articles.slice(0, 15);

    return (
        <div className="min-h-screen bg-[var(--bg-dark)] pt-24 px-4 sm:px-6 lg:px-8">
            <SEO 
                title="Decoding the Intelligence of Tomorrow" 
                description="Zolulu is your source for deep analysis on Agentic AI, Robotics, and the future of human-machine collaboration."
            />
            <div className="max-w-7xl mx-auto">
                <HeroGrid articles={articles} />

                <div className="flex flex-col lg:flex-row gap-12">
                    
                    <div className="lg:w-2/3">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-bold text-white flex items-center">
                                <span className="w-2 h-8 bg-[var(--accent-blue)] mr-3 rounded-sm"></span>
                                Intelligence Feed
                            </h2>
                            <span className="text-xs font-mono text-gray-500">LIVE UPDATES</span>
                        </div>

                        <div className="space-y-6">
                            {recentArticles.map(article => (
                                <div key={article.id} className="glass-panel p-6 rounded-xl hover:bg-white/5 transition-colors group">
                                    <div className="flex flex-col md:flex-row gap-6">
                                        <div className="md:w-1/3">
                                            <div className="h-48 md:h-32 rounded-lg overflow-hidden relative">
                                                <img 
                                                    src={article.image} 
                                                    alt={article.title} 
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                />
                                            </div>
                                        </div>
                                        <div className="md:w-2/3 flex flex-col justify-between">
                                            <div>
                                                <div className="flex items-center space-x-3 mb-2">
                                                    <span className="text-[var(--accent-blue)] text-xs font-bold uppercase tracking-wider">
                                                        {article.category}
                                                    </span>
                                                    <span className="text-gray-500 text-xs">•</span>
                                                    <span className="text-gray-400 text-xs">
                                                        {article.readingTime}
                                                    </span>
                                                    <span className="text-gray-500 text-xs">•</span>
                                                    <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-300 border border-gray-700">
                                                        {article.complexity}
                                                    </span>
                                                </div>
                                                <Link to={`/news/${article.slug}`}>
                                                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[var(--accent-blue)] transition-colors">
                                                        {article.title}
                                                    </h3>
                                                </Link>
                                                <p className="text-gray-400 text-sm line-clamp-2">
                                                    {article.summary}
                                                </p>
                                            </div>
                                            <div className="mt-4 flex items-center justify-between">
                                                <button className="text-xs font-mono text-[var(--accent-green)] hover:underline">
                                                    [ VIEW ANALYSIS ]
                                                </button>
                                                <span className="text-xs text-gray-600">{article.date}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:w-1/3 space-y-8">
                        
                        <div className="glass-panel p-6 rounded-xl">
                            <h3 className="text-lg font-bold text-white mb-2">Join 50,000+ Intelligences</h3>
                            <p className="text-gray-400 text-sm mb-4">No spam. Just high-signal tech analysis delivered to your neural network.</p>
                            <input 
                                type="email" 
                                placeholder="Enter email address" 
                                className="w-full bg-[var(--bg-dark)] border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[var(--accent-blue)] mb-3"
                            />
                            <button className="w-full bg-[var(--accent-blue)] hover:bg-blue-600 text-white font-bold py-3 rounded-lg text-sm transition-colors">
                                SUBSCRIBE
                            </button>
                        </div>

                        <div className="glass-panel p-6 rounded-xl">
                            <h3 className="text-lg font-bold text-white mb-4 border-b border-gray-800 pb-2">
                                Expert Voices
                            </h3>
                            <div className="space-y-4">
                                <div className="group cursor-pointer">
                                    <p className="text-gray-300 text-sm font-medium leading-relaxed group-hover:text-white transition-colors">
                                        "The regulatory framework for autonomous agents is lagging behind the tech by at least 18 months."
                                    </p>
                                    <div className="flex items-center mt-2">
                                        <div className="w-6 h-6 rounded-full bg-gray-700 mr-2"></div>
                                        <span className="text-xs text-[var(--accent-blue)]">Dr. Aris Thorne, AI Policy</span>
                                    </div>
                                </div>
                                <div className="group cursor-pointer">
                                    <p className="text-gray-300 text-sm font-medium leading-relaxed group-hover:text-white transition-colors">
                                        "Quantum supremacy in financial modeling isn't a 'maybe', it's a Q3 2026 certainty."
                                    </p>
                                    <div className="flex items-center mt-2">
                                        <div className="w-6 h-6 rounded-full bg-gray-700 mr-2"></div>
                                        <span className="text-xs text-[var(--accent-blue)]">Sarah Jenkins, FinTech Lead</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                <ModelTable />

            </div>
        </div>
    );
};

export default Home;
