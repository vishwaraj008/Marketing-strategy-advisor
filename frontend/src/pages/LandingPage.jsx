import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-bg-light flex flex-col font-display">
            {/* Navigation */}
            <header className="flex items-center justify-between px-6 md:px-12 py-4 bg-white border-b border-primary/10 sticky top-0 z-50">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 flex items-center justify-center bg-primary rounded-lg text-white">
                        <span className="material-symbols-outlined text-xl">auto_awesome</span>
                    </div>
                    <h1 className="text-primary text-xl font-extrabold tracking-tight">Stitch AI</h1>
                </div>
                <nav className="hidden md:flex items-center gap-8">
                    <a href="#features" className="text-sm font-medium text-slate-500 hover:text-primary transition-colors">Features</a>
                    <a href="#how-it-works" className="text-sm font-medium text-slate-500 hover:text-primary transition-colors">How it works</a>
                </nav>
                <button
                    onClick={() => navigate('/wizard')}
                    className="px-5 py-2.5 bg-primary text-white text-sm font-bold rounded-lg hover:bg-primary-light transition-all shadow-md shadow-primary/20"
                >
                    Get Started
                </button>
            </header>

            {/* Hero Section */}
            <main className="flex-1 flex items-center justify-center px-6">
                <div className="max-w-4xl mx-auto text-center py-16 md:py-24">
                    <div className="fade-in-up">
                        <div className="inline-flex items-center gap-2 bg-primary/5 border border-primary/15 rounded-full px-4 py-1.5 mb-8">
                            <span className="material-symbols-outlined text-primary text-sm">bolt</span>
                            <span className="text-xs font-semibold text-primary tracking-wide uppercase">AI-Powered Marketing</span>
                        </div>
                    </div>

                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight mb-6 fade-in-up fade-in-up-delay-1">
                        Your Complete<br />
                        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Marketing Strategy</span><br />
                        in Minutes
                    </h2>

                    <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed fade-in-up fade-in-up-delay-2">
                        Stop guessing. Our AI analyzes your business, budget, and goals to create a
                        ready-to-execute marketing plan — complete with content templates, timelines, and tool recommendations.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 fade-in-up fade-in-up-delay-3">
                        <button
                            onClick={() => navigate('/wizard')}
                            className="flex items-center gap-3 px-8 py-4 bg-accent text-white text-lg font-bold rounded-xl hover:opacity-90 shadow-xl shadow-accent/25 transition-all hover:shadow-2xl hover:shadow-accent/30 hover:-translate-y-0.5"
                        >
                            <span className="material-symbols-outlined">rocket_launch</span>
                            Generate My Marketing Strategy
                        </button>
                        <p className="text-sm text-slate-400">No sign-up required • Free to use</p>
                    </div>

                    {/* Feature Pills */}
                    <div id="features" className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 fade-in-up fade-in-up-delay-4">
                        {[
                            { icon: 'auto_awesome', title: 'AI-Powered', desc: 'Powered by Google Gemini for smart, industry-specific strategies' },
                            { icon: 'schedule', title: 'Ready in Minutes', desc: 'Get a complete 90-day marketing plan in under 60 seconds' },
                            { icon: 'download', title: 'Export as PDF', desc: 'Download your strategy and share it with your team instantly' },
                        ].map((f, i) => (
                            <div key={i} className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
                                <div className="w-12 h-12 flex items-center justify-center bg-primary/10 rounded-xl text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                                    <span className="material-symbols-outlined">{f.icon}</span>
                                </div>
                                <h3 className="font-bold text-slate-900 mb-1">{f.title}</h3>
                                <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="border-t border-slate-100 py-6 text-center">
                <p className="text-xs text-slate-400">
                    Built with <span className="text-accent">♥</span> for small businesses — Powered by Google Gemini AI
                </p>
            </footer>
        </div>
    );
}
