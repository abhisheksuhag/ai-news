import { useParams, Link } from 'react-router-dom';
import { articles } from '../data/articles';
import SEO from '../components/SEO';

const Article = () => {
    const { slug } = useParams();
    const article = articles.find(a => a.slug === slug);

    if (!article) {
        return (
            <div className="min-h-screen bg-[var(--bg-dark)] pt-32 px-4 text-center">
                <SEO title="Article Not Found" />
                <h2 className="text-3xl font-bold text-white mb-4">Article Not Found</h2>
                <p className="text-gray-400 mb-8">The article you are looking for does not exist.</p>
                <Link to="/news" className="text-[var(--accent-blue)] hover:underline">Back to News</Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[var(--bg-dark)] pt-24 px-4 sm:px-6 lg:px-8">
            <SEO 
                title={article.title}
                description={article.summary}
                image={article.image}
                url={`/news/${article.slug}`}
                type="article"
            />
            <article className="max-w-4xl mx-auto py-12 px-8 glass-panel rounded-2xl mb-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-[var(--accent-blue)] rounded-full mix-blend-screen filter blur-[100px] opacity-10 pointer-events-none"></div>

                <Link to="/news" className="inline-flex items-center text-[var(--accent-blue)] hover:text-white transition-colors mb-8 text-sm font-mono tracking-wide">
                    &larr; BACK TO FEED
                </Link>
                
                <header className="mb-8 relative z-10">
                    <div className="flex items-center space-x-2 text-xs text-[var(--accent-blue)] font-bold uppercase tracking-wider mb-4">
                        <span className="bg-[var(--accent-blue)]/10 px-2 py-1 rounded">{article.category}</span>
                        <span className="text-gray-600">•</span>
                        <span className="text-gray-400">{article.readingTime}</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">
                        {article.title}
                    </h1>
                    <h2 className="text-xl text-gray-300 mb-6 font-medium leading-relaxed border-l-4 border-[var(--accent-green)] pl-4">
                        {article.subtitle}
                    </h2>
                    <div className="flex items-center text-gray-400 text-sm font-mono">
                        <span className="text-white">{article.author}</span>
                        <span className="mx-2 text-gray-600">|</span>
                        <span>{article.date}</span>
                    </div>
                </header>

                <div className="relative h-96 w-full mb-12 rounded-xl overflow-hidden group">
                    <img 
                        src={article.image} 
                        alt={article.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                     <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-dark)]/50 to-transparent"></div>
                </div>

                <div 
                    className="prose prose-lg prose-invert max-w-none text-gray-300 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: article.content }}
                />
                
                <hr className="my-12 border-gray-800" />
                
                <div className="bg-[var(--bg-dark)]/50 border border-gray-800 p-8 rounded-xl text-center">
                    <h3 className="text-xl font-bold text-white mb-2">Subscribe to Zolulu</h3>
                    <p className="text-gray-400 mb-6">Get the latest AI breakthroughs delivered straight to your neural network.</p>
                    <button className="bg-[var(--accent-blue)] text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-600 transition-all shadow-[0_0_20px_rgba(0,122,255,0.3)]">
                        JOIN THE SIMULATION
                    </button>
                </div>
            </article>
        </div>
    );
};

export default Article;
