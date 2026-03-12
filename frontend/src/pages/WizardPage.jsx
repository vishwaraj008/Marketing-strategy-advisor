import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const INDUSTRIES = [
    { value: 'retail', label: 'Retail & E-commerce' },
    { value: 'food', label: 'Food & Beverage' },
    { value: 'services', label: 'Professional Services' },
    { value: 'beauty', label: 'Beauty & Wellness' },
    { value: 'education', label: 'Education & Training' },
    { value: 'health', label: 'Health & Fitness' },
    { value: 'tech', label: 'Technology & SaaS' },
    { value: 'other', label: 'Other' },
];

const STEPS = [
    { id: 1, title: 'Business Info', icon: 'store' },
    { id: 2, title: 'Target Audience', icon: 'groups' },
    { id: 3, title: 'Resources', icon: 'savings' },
];

export default function WizardPage() {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        business_name: '',
        industry: '',
        product_description: '',
        target_age_range: '25-45',
        target_gender: '',
        target_location: 'local',
        target_interests: '',
        monthly_budget: 5000,
        weekly_hours: 10,
    });

    const totalSteps = STEPS.length;
    const progress = Math.round((currentStep / totalSteps) * 100);

    const updateField = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const canProceed = () => {
        if (currentStep === 1) {
            return formData.business_name.trim() && formData.industry && formData.product_description.trim();
        }
        if (currentStep === 2) {
            return formData.target_age_range && formData.target_location && formData.target_interests.trim();
        }
        return true;
    };

    const handleNext = () => {
        if (currentStep < totalSteps) {
            setCurrentStep((s) => s + 1);
        } else {
            // Save to sessionStorage and navigate to loading
            sessionStorage.setItem('strategyFormData', JSON.stringify(formData));
            navigate('/loading');
        }
    };

    const handleBack = () => {
        if (currentStep > 1) setCurrentStep((s) => s - 1);
        else navigate('/');
    };

    return (
        <div className="min-h-screen bg-bg-light font-display text-slate-900">
            {/* Header */}
            <header className="flex items-center justify-between border-b border-primary/10 bg-white px-6 md:px-10 py-3 sticky top-0 z-50">
                <div className="flex items-center gap-3 text-primary cursor-pointer" onClick={() => navigate('/')}>
                    <div className="w-8 h-8 flex items-center justify-center bg-primary rounded-lg text-white">
                        <span className="material-symbols-outlined text-lg">auto_awesome</span>
                    </div>
                    <h2 className="text-primary text-xl font-bold tracking-tight">Stitch AI</h2>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-400 hidden sm:inline">Step {currentStep} of {totalSteps}</span>
                </div>
            </header>

            <div className="flex flex-1 flex-col md:flex-row">
                {/* Sidebar */}
                <aside className="w-full md:w-64 bg-white border-r border-primary/10 flex-col hidden md:flex">
                    <div className="p-6">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined">person</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-semibold text-slate-900">Marketing Wizard</span>
                                <span className="text-slate-500 text-xs">Step-by-step setup</span>
                            </div>
                        </div>
                        <nav className="space-y-1">
                            {STEPS.map((step) => (
                                <button
                                    key={step.id}
                                    onClick={() => step.id <= currentStep && setCurrentStep(step.id)}
                                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left ${step.id === currentStep
                                        ? 'bg-primary text-white font-medium shadow-md shadow-primary/20'
                                        : step.id < currentStep
                                            ? 'text-primary bg-primary/5 font-medium'
                                            : 'text-slate-400 cursor-not-allowed'
                                        }`}
                                >
                                    <span className="material-symbols-outlined text-xl">{step.icon}</span>
                                    <span className="text-sm">{step.title}</span>
                                    {step.id < currentStep && (
                                        <span className="material-symbols-outlined ml-auto text-lg">check_circle</span>
                                    )}
                                </button>
                            ))}
                        </nav>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 overflow-y-auto bg-slate-50">
                    <div className="max-w-3xl mx-auto px-6 py-10">
                        {/* Progress Section */}
                        <div className="mb-8 bg-white p-6 rounded-xl border border-primary/10 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">Input Wizard</h3>
                                    <p className="text-slate-500 text-sm">
                                        Step {currentStep} of {totalSteps}: {STEPS[currentStep - 1].title}
                                    </p>
                                </div>
                                <span className="text-primary font-bold text-sm bg-primary/10 px-3 py-1 rounded-full">
                                    {progress}% Complete
                                </span>
                            </div>
                            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                                <div
                                    className="bg-primary h-full transition-all duration-500 rounded-full"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                            <p className="mt-3 text-xs text-slate-400">Your progress is saved automatically.</p>
                        </div>

                        {/* Form Container */}
                        <div className="bg-white rounded-xl border border-primary/10 shadow-lg p-6 md:p-10 fade-in-up">
                            {/* Step 1: Business Info */}
                            {currentStep === 1 && (
                                <>
                                    <div className="mb-8">
                                        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
                                            Tell us about your business
                                        </h1>
                                        <p className="text-slate-600 leading-relaxed">
                                            Our AI needs a few details to build your custom marketing engine. Don't worry, you can change these anytime.
                                        </p>
                                    </div>
                                    <div className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-semibold text-slate-700" htmlFor="business-name">
                                                    Business Name
                                                </label>
                                                <input
                                                    id="business-name"
                                                    type="text"
                                                    placeholder="e.g. Sunny's Bakery"
                                                    value={formData.business_name}
                                                    onChange={(e) => updateField('business_name', e.target.value)}
                                                    className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-semibold text-slate-700" htmlFor="industry">
                                                    Industry
                                                </label>
                                                <select
                                                    id="industry"
                                                    value={formData.industry}
                                                    onChange={(e) => updateField('industry', e.target.value)}
                                                    className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none appearance-none"
                                                >
                                                    <option value="" disabled>Select industry...</option>
                                                    {INDUSTRIES.map((ind) => (
                                                        <option key={ind.value} value={ind.value}>{ind.label}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-700" htmlFor="product-desc">
                                                Product / Service Description
                                            </label>
                                            <textarea
                                                id="product-desc"
                                                rows={3}
                                                placeholder="Describe what your business offers..."
                                                value={formData.product_description}
                                                onChange={(e) => updateField('product_description', e.target.value)}
                                                className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none resize-none"
                                            />
                                            <p className="text-xs text-slate-400 italic">
                                                Be specific — the more detail, the better the strategy.
                                            </p>
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* Step 2: Target Audience */}
                            {currentStep === 2 && (
                                <>
                                    <div className="mb-8">
                                        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
                                            Who is your target audience?
                                        </h1>
                                        <p className="text-slate-600 leading-relaxed">
                                            Help us understand who you're trying to reach so we can build the right strategy.
                                        </p>
                                    </div>
                                    <div className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-sm font-semibold text-slate-700" htmlFor="age-range">
                                                    Age Range
                                                </label>
                                                <select
                                                    id="age-range"
                                                    value={formData.target_age_range}
                                                    onChange={(e) => updateField('target_age_range', e.target.value)}
                                                    className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none appearance-none"
                                                >
                                                    <option value="18-24">18–24</option>
                                                    <option value="25-34">25–34</option>
                                                    <option value="25-45">25–45</option>
                                                    <option value="35-54">35–54</option>
                                                    <option value="45-65">45–65</option>
                                                    <option value="all">All Ages</option>
                                                </select>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-semibold text-slate-700" htmlFor="gender">
                                                    Gender <span className="text-slate-400 font-normal">(optional)</span>
                                                </label>
                                                <select
                                                    id="gender"
                                                    value={formData.target_gender}
                                                    onChange={(e) => updateField('target_gender', e.target.value)}
                                                    className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none appearance-none"
                                                >
                                                    <option value="">All genders</option>
                                                    <option value="male">Male</option>
                                                    <option value="female">Female</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-700" htmlFor="location">
                                                Location Scope
                                            </label>
                                            <div className="flex gap-3">
                                                {['local', 'national'].map((loc) => (
                                                    <button
                                                        key={loc}
                                                        type="button"
                                                        onClick={() => updateField('target_location', loc)}
                                                        className={`flex-1 py-3 rounded-lg border-2 font-semibold text-sm transition-all ${formData.target_location === loc
                                                            ? 'border-primary bg-primary/5 text-primary'
                                                            : 'border-slate-200 text-slate-500 hover:border-slate-300'
                                                            }`}
                                                    >
                                                        <span className="material-symbols-outlined text-lg align-middle mr-1">
                                                            {loc === 'local' ? 'location_on' : 'public'}
                                                        </span>
                                                        {loc.charAt(0).toUpperCase() + loc.slice(1)}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-slate-700" htmlFor="interests">
                                                Customer Interests / Pain Points
                                            </label>
                                            <input
                                                id="interests"
                                                type="text"
                                                placeholder="e.g. Local families interested in organic bread"
                                                value={formData.target_interests}
                                                onChange={(e) => updateField('target_interests', e.target.value)}
                                                className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                                            />
                                            <p className="text-xs text-slate-400 italic">
                                                Describe who typically buys from you or what problems they face.
                                            </p>
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* Step 3: Resources */}
                            {currentStep === 3 && (
                                <>
                                    <div className="mb-8">
                                        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
                                            Your marketing resources
                                        </h1>
                                        <p className="text-slate-600 leading-relaxed">
                                            Tell us about your budget and time so we can create a realistic strategy that fits your lifestyle.
                                        </p>
                                    </div>
                                    <div className="space-y-10">
                                        {/* Budget Slider */}
                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center">
                                                <label className="text-sm font-semibold text-slate-700">Monthly Ads Budget</label>
                                                <span className="text-primary font-bold bg-primary/5 px-3 py-1 rounded-lg border border-primary/20">
                                                    ₹{formData.monthly_budget.toLocaleString('en-IN')}
                                                </span>
                                            </div>
                                            <input
                                                type="range"
                                                min="0"
                                                max="50000"
                                                step="500"
                                                value={formData.monthly_budget}
                                                onChange={(e) => updateField('monthly_budget', parseInt(e.target.value))}
                                                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer slider-thumb accent-accent"
                                            />
                                            <div className="flex justify-between text-xs text-slate-400 font-medium px-1">
                                                <span>₹0</span>
                                                <span>₹25,000</span>
                                                <span>₹50,000+</span>
                                            </div>
                                        </div>

                                        {/* Hours Slider */}
                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center">
                                                <label className="text-sm font-semibold text-slate-700">Available Weekly Hours for Marketing</label>
                                                <span className="text-primary font-bold bg-primary/5 px-3 py-1 rounded-lg border border-primary/20">
                                                    {formData.weekly_hours} hrs
                                                </span>
                                            </div>
                                            <input
                                                type="range"
                                                min="0"
                                                max="40"
                                                step="1"
                                                value={formData.weekly_hours}
                                                onChange={(e) => updateField('weekly_hours', parseInt(e.target.value))}
                                                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer slider-thumb accent-accent"
                                            />
                                            <div className="flex justify-between text-xs text-slate-400 font-medium px-1">
                                                <span>0 hrs</span>
                                                <span>20 hrs</span>
                                                <span>40+ hrs</span>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* Navigation Buttons */}
                            <div className="pt-8 mt-8 border-t border-slate-100 flex items-center justify-between gap-4">
                                <button
                                    onClick={handleBack}
                                    className="flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 transition-colors"
                                >
                                    <span className="material-symbols-outlined">arrow_back</span>
                                    Back
                                </button>
                                <button
                                    onClick={handleNext}
                                    disabled={!canProceed()}
                                    className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-10 py-3 rounded-lg font-bold transition-all ${canProceed()
                                        ? 'bg-accent text-white hover:opacity-90 shadow-lg shadow-accent/20'
                                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                        }`}
                                >
                                    {currentStep === totalSteps ? 'Generate Strategy' : 'Continue'}
                                    <span className="material-symbols-outlined">
                                        {currentStep === totalSteps ? 'auto_awesome' : 'arrow_forward'}
                                    </span>
                                </button>
                            </div>
                        </div>

                        {/* Info Card */}
                        <div className="mt-8 flex items-start gap-4 p-4 bg-primary/5 rounded-xl border border-primary/10">
                            <div className="w-10 h-10 shrink-0 flex items-center justify-center bg-primary/10 rounded-full text-primary">
                                <span className="material-symbols-outlined">lightbulb</span>
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-slate-900">
                                    {currentStep === 1 && 'Why are we asking this?'}
                                    {currentStep === 2 && 'Better targeting = Better results'}
                                    {currentStep === 3 && 'We stay realistic'}
                                </h4>
                                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                                    {currentStep === 1 && 'Understanding your business helps our AI craft a strategy unique to your industry, products, and competitive landscape.'}
                                    {currentStep === 2 && 'The more we know about your customers, the more precise your marketing channels, messaging, and content will be.'}
                                    {currentStep === 3 && 'By knowing your budget and available time, Stitch AI suggests platforms and strategies that actually fit your lifestyle, not just general advice.'}
                                </p>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
