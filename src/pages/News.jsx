import React from 'react';
import { Link } from 'react-router-dom';
import { articles } from '../data/articles';
import SEO from '../components/SEO';

const News = () => {
    const aiArticles = articles.filter(article => article.type === 'ai');

    return (
        <div className="min-h-screen bg-[var(--bg-dark)] pt-24 pb-12 px-4 sm:px-6 lg:px-8">
            <SEO 
                title="AI News & Insights" 
                description="Latest news on Artificial Intelligence, Machine Learning, and the future of work."
                url="/news"
            />
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-extrabold text-white sm:text-4xl flex items-center justify-center">
                        <span className="w-2 h-8 bg-[var(--accent-blue)] mr-3 rounded-sm"></span>
                        AI News & Insights
                    </h1>
                    <p className="mt-4 text-xl text-gray-400 max-w-2xl mx-auto">
                        Explore in-depth articles on the future of technology, from Agentic AI to Robotics.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {aiArticles.map((article) => (
                        <div key={article.id} className="flex flex-col glass-panel rounded-xl overflow-hidden hover:bg-white/5 transition-colors group">
                            <Link to={`/news/${article.slug}`} className="block h-48 overflow-hidden relative">
                                <img 
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100" 
                                    src={article.image} 
                                    alt={article.title} 
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-dark)] via-transparent to-transparent"></div>
                            </Link>
                            <div className="flex-1 p-6 flex flex-col">
                                <div className="text-xs font-bold text-[var(--accent-blue)] uppercase tracking-wider mb-2">
                                    {article.category}
                                </div>
                                <Link to={`/news/${article.slug}`} className="block mt-1">
                                    <h3 className="text-xl font-bold text-white mb-2 line-clamp-2 group-hover:text-[var(--accent-blue)] transition-colors">
                                        {article.title}
                                    </h3>
                                </Link>
                                <p className="mt-2 text-gray-400 text-sm line-clamp-3 mb-4 flex-1">
                                    {article.summary}
                                </p>
                                <div className="mt-auto flex items-center justify-between text-xs text-gray-500 border-t border-gray-800 pt-4">
                                    <span>{article.author}</span>
                                    <span>{article.date}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default News;
