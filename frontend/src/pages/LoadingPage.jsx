import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateStrategy } from '../services/api';

const LOADING_MESSAGES = [
    { icon: 'search', text: 'Analyzing your business profile...' },
    { icon: 'psychology', text: 'Building your marketing persona...' },
    { icon: 'campaign', text: 'Crafting your marketing mix...' },
    { icon: 'edit_note', text: 'Writing ready-to-use content...' },
    { icon: 'timeline', text: 'Designing your 90-day roadmap...' },
    { icon: 'verified', text: 'Finalizing your strategy...' },
];

export default function LoadingPage() {
    const navigate = useNavigate();
    const [messageIdx, setMessageIdx] = useState(0);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Cycle through loading messages
        const interval = setInterval(() => {
            setMessageIdx((prev) => (prev + 1) % LOADING_MESSAGES.length);
        }, 2500);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const formDataRaw = sessionStorage.getItem('strategyFormData');
        if (!formDataRaw) {
            navigate('/wizard');
            return;
        }

        const formData = JSON.parse(formDataRaw);

        generateStrategy(formData)
            .then((strategy) => {
                sessionStorage.setItem('strategyResult', JSON.stringify(strategy));
                sessionStorage.setItem('businessName', formData.business_name);
                navigate('/dashboard');
            })
            .catch((err) => {
                console.error('Strategy generation failed:', err);
                setError(err.message || 'Something went wrong. Please try again.');
            });
    }, [navigate]);

    const currentMessage = LOADING_MESSAGES[messageIdx];

    return (
        <div className="min-h-screen bg-bg-light font-display flex flex-col items-center justify-center px-6">
            <div className="max-w-md w-full text-center">
                {!error ? (
                    <>
                        {/* Animated AI Icon */}
                        <div className="mb-10">
                            <div className="w-24 h-24 mx-auto rounded-2xl bg-primary flex items-center justify-center pulse-glow animate-float">
                                <span className="material-symbols-outlined text-white text-5xl">auto_awesome</span>
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-slate-900 mb-3">
                            Building Your Strategy
                        </h2>
                        <p className="text-slate-500 mb-10">
                            Our AI is analyzing your business and crafting a personalized marketing plan.
                        </p>

                        {/* Animated Message */}
                        <div className="flex items-center justify-center gap-3 bg-white rounded-xl border border-primary/10 p-4 shadow-sm mb-8 transition-all">
                            <span className="material-symbols-outlined text-primary">{currentMessage.icon}</span>
                            <span className="text-sm font-medium text-slate-700">{currentMessage.text}</span>
                        </div>

                        {/* Progress Dots */}
                        <div className="flex items-center justify-center gap-2">
                            {LOADING_MESSAGES.map((_, i) => (
                                <div
                                    key={i}
                                    className={`h-2 rounded-full transition-all duration-300 ${i === messageIdx ? 'w-8 bg-primary' : i < messageIdx ? 'w-2 bg-primary/40' : 'w-2 bg-slate-200'
                                        }`}
                                />
                            ))}
                        </div>
                    </>
                ) : (
                    <>
                        {/* Error State */}
                        <div className="w-20 h-20 mx-auto rounded-2xl bg-red-50 border-2 border-red-100 flex items-center justify-center mb-6">
                            <span className="material-symbols-outlined text-red-500 text-4xl">error</span>
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-3">Generation Failed</h2>
                        <p className="text-slate-500 mb-6 text-sm">{error}</p>
                        <div className="flex gap-3 justify-center">
                            <button
                                onClick={() => navigate('/wizard')}
                                className="px-6 py-3 rounded-lg border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 transition-colors"
                            >
                                Edit Inputs
                            </button>
                            <button
                                onClick={() => window.location.reload()}
                                className="px-6 py-3 rounded-lg bg-primary text-white font-bold hover:bg-primary-light transition-all shadow-md"
                            >
                                Retry
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
