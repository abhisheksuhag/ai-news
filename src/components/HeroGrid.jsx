import { Link } from 'react-router-dom';

const HeroGrid = ({ articles }) => {
    const heroArticle = articles.find(a => a.trending) || articles[0];
    const subArticles = articles.filter(a => a.trending && a.id !== heroArticle.id).slice(0, 2);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            <div className="lg:col-span-2 group relative h-96 rounded-2xl overflow-hidden glass-panel border-[var(--glass-border)]">
                <Link to={`/news/${heroArticle.slug}`} className="block w-full h-full">
                    <img 
                        src={heroArticle.image} 
                        alt={heroArticle.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                        loading="eager"
                        fetchpriority="high"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-dark)] via-transparent to-transparent"></div>
                    <div className="absolute bottom-0 left-0 p-8 w-full">
                        <span className="inline-block px-2 py-1 mb-3 text-xs font-bold tracking-wider text-[var(--bg-dark)] bg-[var(--accent-green)] rounded-sm">
                            LEAD NARRATIVE
                        </span>
                        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight">
                            {heroArticle.title}
                        </h1>
                        <p className="text-gray-300 line-clamp-2 max-w-xl">
                            {heroArticle.summary}
                        </p>
                    </div>
                </Link>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {subArticles.map(article => (
                     <div key={article.id} className="relative h-[186px] rounded-2xl overflow-hidden glass-panel group">
                        <Link to={`/news/${article.slug}`} className="block w-full h-full">
                             <img 
                                src={article.image} 
                                alt={article.title} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-90"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-dark)] via-transparent to-transparent"></div>
                            <div className="absolute bottom-0 left-0 p-6">
                                <span className="text-[var(--accent-blue)] text-xs font-bold tracking-wider uppercase mb-1 block">
                                    Rapid Response
                                </span>
                                <h3 className="text-lg font-bold text-white leading-snug">
                                    {article.title}
                                </h3>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HeroGrid;
