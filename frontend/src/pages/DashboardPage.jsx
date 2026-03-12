import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const MIX_ICONS = {
    Product: 'inventory_2',
    Price: 'payments',
    Promotion: 'campaign',
    Place: 'near_me',
    People: 'groups',
    Process: 'account_tree',
    'Physical Evidence': 'layers',
    Physical: 'layers',
};

const CONTENT_STYLE = {
    Instagram: { bg: 'bg-pink-100', text: 'text-pink-600', icon: 'camera_alt' },
    Facebook: { bg: 'bg-indigo-100', text: 'text-indigo-600', icon: 'public' },
    'Twitter/X': { bg: 'bg-sky-100', text: 'text-sky-600', icon: 'tag' },
    'WhatsApp/Email': { bg: 'bg-green-100', text: 'text-green-600', icon: 'mail' },
    SMS: { bg: 'bg-blue-100', text: 'text-blue-600', icon: 'sms' },
};

const PHASE_COLORS = {
    '30': { border: 'border-t-primary', badge: 'bg-primary/10 text-primary', label: 'Foundation' },
    '60': { border: 'border-t-accent', badge: 'bg-accent/10 text-accent', label: 'Growth' },
    '90': { border: 'border-t-emerald-500', badge: 'bg-emerald-500/10 text-emerald-600', label: 'Optimization' },
};

const ALLOC_COLORS = ['bg-primary', 'bg-accent', 'bg-emerald-500', 'bg-violet-500', 'bg-slate-300'];
const SVG_COLORS = ['text-primary', 'text-accent', 'text-emerald-500', 'text-violet-500', 'text-slate-300'];

export default function DashboardPage() {
    const navigate = useNavigate();
    const dashboardRef = useRef(null);
    const [strategy, setStrategy] = useState(null);
    const [businessName, setBusinessName] = useState('');
    const [copiedIdx, setCopiedIdx] = useState(null);
    const [downloading, setDownloading] = useState(false);

    useEffect(() => {
        const raw = sessionStorage.getItem('strategyResult');
        const name = sessionStorage.getItem('businessName');
        if (!raw) {
            navigate('/wizard');
            return;
        }
        setStrategy(JSON.parse(raw));
        setBusinessName(name || 'Your Business');
    }, [navigate]);

    const handleCopy = (text, idx) => {
        navigator.clipboard.writeText(text);
        setCopiedIdx(idx);
        setTimeout(() => setCopiedIdx(null), 2000);
    };

    const handleDownloadPDF = async () => {
        if (!dashboardRef.current) return;
        setDownloading(true);
        try {
            const canvas = await html2canvas(dashboardRef.current, {
                scale: 2,
                useCORS: true,
                backgroundColor: '#f6f6f8',
                logging: false,
            });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4',
            });
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            const imgWidth = canvas.width;
            const imgHeight = canvas.height;
            const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
            const scaledWidth = imgWidth * ratio;
            const totalPages = Math.ceil((imgHeight * ratio) / pdfHeight);

            for (let page = 0; page < totalPages; page++) {
                if (page > 0) pdf.addPage();
                pdf.addImage(
                    imgData,
                    'PNG',
                    0,
                    -(page * pdfHeight),
                    scaledWidth,
                    imgHeight * ratio
                );
            }
            pdf.save(`${businessName.replace(/\s+/g, '_')}_Marketing_Strategy.pdf`);
        } catch (err) {
            console.error('PDF generation failed:', err);
        } finally {
            setDownloading(false);
        }
    };

    if (!strategy) return null;

    // Build SVG donut paths
    const allocations = strategy.resource_allocation || [];
    let cumulativeDeg = 0;
    const donutSegments = allocations.map((alloc, i) => {
        const circumference = 2 * Math.PI * 70;
        const dashLength = (alloc.percentage / 100) * circumference;
        const dashOffset = circumference - dashLength;
        const rotation = cumulativeDeg;
        cumulativeDeg += (alloc.percentage / 100) * 360;
        return { ...alloc, dashOffset, circumference, rotation, colorClass: SVG_COLORS[i % SVG_COLORS.length] };
    });

    const totalBudget = allocations.reduce((sum, a) => {
        const amt = a.amount ? parseFloat(a.amount.replace(/[^0-9.]/g, '')) : 0;
        return sum + amt;
    }, 0);

    const allContent = [
        ...(strategy.social_media_content || []),
        ...(strategy.messaging_templates || []),
    ];

    return (
        <div className="min-h-screen bg-bg-light font-display text-slate-900">
            {/* Top Navigation */}
            <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3 lg:px-10 sticky top-0 z-50">
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
                        <div className="bg-primary p-1.5 rounded-lg text-white">
                            <span className="material-symbols-outlined block">auto_awesome</span>
                        </div>
                        <h1 className="text-xl font-extrabold tracking-tight text-primary">Stitch AI</h1>
                    </div>
                    <nav className="hidden md:flex items-center gap-6">
                        <a className="text-sm font-semibold text-primary border-b-2 border-primary pb-1" href="#">Dashboard</a>
                        <button onClick={() => navigate('/wizard')} className="text-sm font-medium text-slate-500 hover:text-primary transition-colors">New Strategy</button>
                    </nav>
                </div>
                <div className="flex items-center gap-4">
                    <button
                        onClick={handleDownloadPDF}
                        disabled={downloading}
                        className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-primary-light transition-all shadow-sm disabled:opacity-50"
                    >
                        <span className="material-symbols-outlined text-lg">
                            {downloading ? 'hourglass_top' : 'picture_as_pdf'}
                        </span>
                        <span className="hidden sm:inline">
                            {downloading ? 'Generating...' : 'Download as PDF'}
                        </span>
                    </button>
                </div>
            </header>

            {/* Dashboard Content */}
            <main ref={dashboardRef} className="max-w-[1400px] mx-auto w-full p-4 lg:p-8 space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 fade-in-up">
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Marketing Strategy Dashboard</h2>
                        <p className="text-slate-500 mt-1">
                            Personalized growth roadmap for <span className="font-semibold text-primary">{businessName}</span>
                        </p>
                    </div>
                    <div className="flex items-center gap-2 text-sm bg-blue-50 text-primary px-4 py-2 rounded-full font-medium border border-blue-100">
                        <span className="material-symbols-outlined text-lg">verified</span>
                        AI-Generated Strategy • Validated for Small Business
                    </div>
                </div>

                {/* Top Grid: USP + Budget */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* USP Card */}
                    <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-slate-100 relative overflow-hidden group fade-in-up fade-in-up-delay-1">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                            <span className="material-symbols-outlined text-9xl">emoji_objects</span>
                        </div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-4 text-accent">
                                <span className="material-symbols-outlined">star</span>
                                <span className="uppercase tracking-widest text-xs font-bold">The Core Advantage</span>
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Unique Selling Proposition (USP)</h3>
                            <div className="bg-primary/5 border-l-4 border-primary p-4 rounded-r-lg">
                                <p className="text-lg text-slate-800 italic leading-relaxed">
                                    "{strategy.core_message}"
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Budget Allocation Donut */}
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 fade-in-up fade-in-up-delay-2">
                        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">pie_chart</span>
                            Budget Allocation
                        </h3>
                        <div className="relative flex items-center justify-center h-48">
                            <svg className="w-40 h-40 transform -rotate-90">
                                <circle
                                    cx="80" cy="80" r="70"
                                    fill="transparent" stroke="currentColor" strokeWidth="12"
                                    className="text-slate-100"
                                />
                                {donutSegments.map((seg, i) => (
                                    <circle
                                        key={i}
                                        cx="80" cy="80" r="70"
                                        fill="transparent" stroke="currentColor" strokeWidth="12"
                                        strokeDasharray={seg.circumference}
                                        strokeDashoffset={seg.dashOffset}
                                        className={seg.colorClass}
                                        transform={`rotate(${seg.rotation} 80 80)`}
                                    />
                                ))}
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-2xl font-black">
                                    ₹{totalBudget >= 1000 ? `${(totalBudget / 1000).toFixed(1)}k` : totalBudget.toFixed(0)}
                                </span>
                                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">Total/Mo</span>
                            </div>
                        </div>
                        <div className="mt-6 grid grid-cols-2 gap-2 text-xs">
                            {allocations.map((alloc, i) => (
                                <div key={i} className="flex items-center gap-2">
                                    <div className={`w-3 h-3 rounded-full ${ALLOC_COLORS[i % ALLOC_COLORS.length]}`}></div>
                                    <span>{alloc.category} ({alloc.percentage}%)</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 30/60/90 Day Roadmap */}
                <section className="space-y-4 fade-in-up fade-in-up-delay-3">
                    <h3 className="text-xl font-bold px-1">Actionable Roadmap</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {(strategy.roadmap_30_60_90 || []).map((phase, idx) => {
                            const colors = PHASE_COLORS[phase.phase] || PHASE_COLORS['30'];
                            return (
                                <div key={idx} className={`bg-white rounded-xl p-6 shadow-sm border border-slate-100 border-t-4 ${colors.border}`}>
                                    <div className="flex justify-between items-start mb-4">
                                        <span className="text-3xl font-black text-slate-200">{phase.phase}</span>
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${colors.badge}`}>
                                            {colors.label}
                                        </span>
                                    </div>
                                    <h4 className="font-bold mb-4">{phase.title}</h4>
                                    <ul className="space-y-4">
                                        {(phase.tasks || []).map((task, tIdx) => (
                                            <li key={tIdx} className="flex gap-3 text-slate-500">
                                                <span className="material-symbols-outlined shrink-0 text-slate-300">radio_button_unchecked</span>
                                                <p className="text-sm">{task}</p>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* 7Ps Marketing Mix */}
                <section className="space-y-4 fade-in-up fade-in-up-delay-4">
                    <h3 className="text-xl font-bold px-1">7Ps Marketing Mix</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                        {(strategy.marketing_mix || []).map((item, i) => (
                            <div key={i} className="bg-white p-4 rounded-xl border border-slate-100 text-center space-y-2 hover:shadow-md transition-shadow">
                                <span className="material-symbols-outlined text-primary">
                                    {MIX_ICONS[item.name] || 'category'}
                                </span>
                                <p className="text-[10px] font-bold uppercase text-slate-400">{item.name}</p>
                                <p className="text-xs font-semibold">{item.strategy}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Content + Warnings Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Plug-and-Play Content */}
                    <div className="lg:col-span-2 space-y-4 fade-in-up">
                        <h3 className="text-xl font-bold px-1">Plug-and-Play Content</h3>
                        <div className="space-y-3">
                            {allContent.map((item, i) => {
                                const style = CONTENT_STYLE[item.platform] || { bg: 'bg-slate-100', text: 'text-slate-600', icon: 'article' };
                                return (
                                    <div key={i} className="bg-white rounded-xl border border-slate-100 p-4 flex items-center justify-between gap-4 hover:shadow-sm transition-shadow">
                                        <div className="flex items-center gap-4 min-w-0">
                                            <div className={`w-10 h-10 rounded-lg ${style.bg} ${style.text} flex items-center justify-center shrink-0`}>
                                                <span className="material-symbols-outlined">{style.icon}</span>
                                            </div>
                                            <div className="min-w-0">
                                                <p className={`text-[10px] font-bold uppercase ${style.text}`}>
                                                    {item.platform} {item.type}
                                                </p>
                                                <p className="text-sm truncate">{item.content}</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleCopy(item.content, i)}
                                            className="text-slate-400 hover:text-primary transition-colors p-2 shrink-0"
                                            title="Copy to clipboard"
                                        >
                                            <span className="material-symbols-outlined">
                                                {copiedIdx === i ? 'check' : 'content_copy'}
                                            </span>
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Strategic Guardrails */}
                    <div className="space-y-4 fade-in-up">
                        <h3 className="text-xl font-bold px-1">Strategic Guardrails</h3>
                        <div className="bg-red-50 rounded-xl border border-red-100 p-6 space-y-4">
                            <div className="flex items-center gap-2 text-red-600 font-bold">
                                <span className="material-symbols-outlined">warning</span>
                                <h4>Do Not Do</h4>
                            </div>
                            <ul className="space-y-3">
                                {(strategy.mistakes_to_avoid || []).map((mistake, i) => (
                                    <li key={i} className="flex gap-2 items-start text-sm text-red-800">
                                        <span className="text-red-500 font-bold shrink-0">•</span>
                                        <span>{mistake}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Tool Recommendations */}
                        <h3 className="text-xl font-bold px-1 pt-2">Recommended Tools</h3>
                        <div className="space-y-3">
                            {(strategy.recommended_tools || []).map((tool, i) => (
                                <div key={i} className="bg-white rounded-xl border border-slate-100 p-4 hover:shadow-sm transition-shadow">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="material-symbols-outlined text-primary text-lg">build</span>
                                        <span className="font-bold text-sm">{tool.name}</span>
                                    </div>
                                    <p className="text-xs text-slate-500 leading-relaxed">{tool.description}</p>
                                    {tool.url && (
                                        <a
                                            href={tool.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-xs text-primary font-medium mt-1 inline-block hover:underline"
                                        >
                                            Visit →
                                        </a>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            {/* Mobile Bottom Bar */}
            <div className="md:hidden sticky bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 flex justify-between items-center z-50">
                <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase text-slate-400">Strategy for</span>
                    <span className="text-sm font-bold">{businessName}</span>
                </div>
                <button
                    onClick={handleDownloadPDF}
                    className="bg-accent text-white h-10 w-10 rounded-lg flex items-center justify-center shadow-lg shadow-accent/20"
                >
                    <span className="material-symbols-outlined">download</span>
                </button>
            </div>
        </div>
    );
}
