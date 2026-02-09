import SEO from '../components/SEO';

const About = () => {


    const team = [
        {
            name: "Abhishek Suhag",
            role: "Founder & Tech Advisor",
            image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200&h=200", // Placeholder profile
            bio: "Visionary leader bridging the gap between complex code and human impact."
        },
        {
            name: "Anjeet Gehlawat",
            role: "Head of AI Research",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200", // Placeholder profile
            bio: "Deep diving into algorithms to uncover the next big leap in artificial intelligence."
        },
        {
            name: "Tushar",
            role: "Lead Strategy Officer",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200", // Placeholder profile
            bio: "Strategizing the ethical and effective deployment of future technologies."
        }
    ];

    const coverageAreas = [
        {
            title: "Agentic AI",
            description: "The transition from chatbots to autonomous digital coworkers.",
            icon: "🤖"
        },
        {
            title: "Physical Intelligence",
            description: "The integration of AI into humanoid robotics and manufacturing.",
            icon: "🦾"
        },
        {
            title: "The Silicon Frontier",
            description: "Breakthroughs in semi-conductors, edge computing, and sustainable hardware.",
            icon: "💾"
        },
        {
            title: "Tech Ethics & Policy",
            description: "Navigating the legal and moral frameworks of a post-AGI world.",
            icon: "⚖️"
        }
    ];

    return (
        <div className="bg-[var(--bg-dark)] min-h-screen font-sans text-gray-300">
            <SEO 
                title="About Us" 
                description="Meet the team behind Zolulu and understand our mission to demystify the future of technology."
                url="/about"
            />
            {/* Hero Section */}
            <div className="relative w-full h-96 bg-gray-900 overflow-hidden">
                <img 
                    src="https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?auto=format&fit=crop&q=80&w=2670" 
                    alt="Nature meets Technology" 
                    className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-dark)]/50 to-[var(--bg-dark)]"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pt-16">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-4 drop-shadow-[0_0_15px_rgba(0,122,255,0.5)]">
                        Where Humanity Meets the Horizon
                    </h1>
                    <p className="text-xl md:text-2xl text-[var(--accent-blue)] max-w-3xl drop-shadow-md font-mono">
                        Decoding the Intelligence of Tomorrow.
                    </p>
                </div>
            </div>

            <section className="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
                <p className="text-xl text-gray-400 leading-relaxed">
                    To <span className="font-semibold text-[var(--accent-green)]">demystify the future</span>. Our goal is simple: to provide deep, rigorous, and accessible reporting on the technologies that are reshaping our world. We don't just report on code and hardware; we explore the impact of innovation on society, ethics, and the human experience.
                </p>
            </section>

            <section className="py-16 relative">
                 <div className="absolute inset-0 bg-[var(--accent-blue)]/5 skew-y-3 transform origin-top-left -z-10"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-white">Why Zolulu?</h2>
                        <p className="mt-4 text-lg text-gray-400">Prioritizing depth over speed and insight over hype.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="glass-panel p-8 rounded-xl hover:bg-white/5 transition-colors">
                            <h3 className="text-xl font-bold text-white mb-3 text-[var(--accent-blue)]">Expert Analysis</h3>
                            <p className="text-gray-400">Our team consists of tech veterans, AI researchers, and investigative journalists who look beyond the press release.</p>
                        </div>
                        <div className="glass-panel p-8 rounded-xl hover:bg-white/5 transition-colors">
                            <h3 className="text-xl font-bold text-white mb-3 text-[var(--accent-blue)]">Human-Centric Tech</h3>
                            <p className="text-gray-400">We believe technology should serve humanity. Our coverage focuses on how AI and robotics solve real-world problems.</p>
                        </div>
                        <div className="glass-panel p-8 rounded-xl hover:bg-white/5 transition-colors">
                            <h3 className="text-xl font-bold text-white mb-3 text-[var(--accent-blue)]">Forward-Looking</h3>
                            <p className="text-gray-400">From the rise of Agentic AI to the frontiers of Quantum Computing, we bring you news from the edge of tomorrow.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-white mb-12 text-center">What We Cover</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {coverageAreas.map((area, index) => (
                        <div key={index} className="flex flex-col items-center text-center p-6 glass-panel rounded-lg hover:border-[var(--accent-green)] transition-all duration-300 group">
                            <div className="text-4xl mb-4 grayscale group-hover:grayscale-0 transition-all">{area.icon}</div>
                            <h3 className="text-lg font-semibold text-white mb-2">{area.title}</h3>
                            <p className="text-sm text-gray-400">{area.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-gradient-to-r from-blue-900/40 to-black py-16 border-y border-gray-800">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold mb-6 text-white">Our Story</h2>
                    <p className="text-lg text-gray-300 leading-relaxed mb-6">
                        Zolulu was founded in 2024 by a group of enthusiasts who realized that the "tech news" of the past was no longer sufficient for the AI era. We saw a gap between technical academic papers and oversimplified headlines. We built this platform to be the bridge—a place for the curious, the professional, and the visionary.
                    </p>
                </div>
            </section>

            <section className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-white mb-12 text-center">The Humans Behind the Screens</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {team.map((member, index) => (
                        <div key={index} className="flex flex-col items-center text-center group">
                            <div className="relative">
                                <div className="absolute inset-0 bg-[var(--accent-blue)] rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
                                <img 
                                    src={member.image} 
                                    alt={member.name} 
                                    className="relative w-32 h-32 rounded-full object-cover mb-4 shadow-xl border-2 border-gray-700 group-hover:border-[var(--accent-blue)] transition-colors"
                                />
                            </div>
                            <h3 className="text-xl font-bold text-white">{member.name}</h3>
                            <p className="text-[var(--accent-blue)] font-medium mb-2">{member.role}</p>
                            <p className="text-gray-500 text-sm max-w-xs">{member.bio}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-16 border-t border-gray-800">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-2xl font-bold text-white mb-6">Join the Conversation</h2>
                    <p className="text-gray-400 mb-8">
                        Technology is not a spectator sport. Whether you are an AI developer, a tech-curious professional, or someone looking to understand how the future will affect your career, you belong here.
                    </p>
                    <div className="flex justify-center space-x-4 mb-12">
                        <button className="bg-[var(--accent-blue)] hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-full transition-colors duration-200">
                            Subscribe to Newsletter
                        </button>
                        <button className="bg-transparent hover:bg-white/10 text-[var(--accent-blue)] font-bold py-2 px-6 rounded-full border border-[var(--accent-blue)] transition-colors duration-200">
                            Contact Us
                        </button>
                    </div>

                    <div className="mt-12 pt-8 border-t border-gray-800">
                         <div className="inline-flex items-center justify-center px-4 py-2 bg-yellow-900/20 text-yellow-500 text-xs font-medium rounded-full border border-yellow-700/50">
                            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                            </svg>
                            Transparency: We practice what we preach. Some research and editing workflows for Zolulu are augmented by AI tools.
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
