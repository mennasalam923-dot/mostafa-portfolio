import React, { useEffect } from 'react';
import { 
  TrendingUp, 
  Activity, 
  Zap,
  ArrowRight
} from 'lucide-react';

const App = () => {
  useEffect(() => {
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    };

    const observerOptions = {
      threshold: 0.05,
      rootMargin: "0px 0px -60px 0px"
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#02040a] text-slate-100 font-sans selection:bg-indigo-500/10 overflow-hidden relative">
      
      <style dangerouslySetInnerHTML={{__html: `
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #02040a; }
        ::-webkit-scrollbar-thumb { background: linear-gradient(to bottom, #d96116cc, #6365f18f); border-radius: 20px; }
        
        .reveal {
          opacity: 0;
          transform: translateY(40px) scale(0.98);
          transition: all 0.85s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal.active {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
        .delay-100 { transition-delay: 120ms; }
        .delay-200 { transition-delay: 240ms; }
        .delay-300 { transition-delay: 360ms; }

        .premium-card {
          background: linear-gradient(135deg, rgba(15, 23, 42, 0.3) 0%, rgba(3, 7, 18, 0.6) 100%);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(255, 255, 255, 0.02);
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .premium-card:hover {
          border-color: rgba(99, 102, 241, 0.2);
          box-shadow: 0 30px 60px -15px rgba(0,0,0,0.8), 0 0 50px -10px rgba(99, 102, 241, 0.05);
          transform: translateY(-4px);
        }

        .metric-card {
          background: rgba(255, 255, 255, 0.01);
          border: 1px solid rgba(255, 255, 255, 0.02);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .metric-card:hover {
          background: rgba(99, 102, 241, 0.01);
          border-color: rgba(99, 102, 241, 0.1);
          transform: translateY(-2px);
        }
        
        @keyframes pulseGlow {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.08; }
          50% { transform: translate(-50%, -50%) scale(1.08); opacity: 0.15; }
        }
        .animated-glow-1 { animation: pulseGlow 8s infinite ease-in-out; }
        .animated-glow-2 { animation: pulseGlow 12s infinite ease-in-out; }

        .bg-grid-premium {
          background-image: 
            linear-gradient(to right, rgba(255,255,255,0.006) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.006) 1px, transparent 1px);
          background-size: 60px 60px;
        }
      `}} />

      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[500px] bg-[#d96216]/10 rounded-full blur-[140px] -z-10 pointer-events-none animated-glow-1"></div>
      <div className="absolute top-20 right-1/4 w-[600px] h-[500px] bg-[#6366f1]/10 rounded-full blur-[140px] -z-10 pointer-events-none animated-glow-2"></div>
      <div className="absolute inset-0 bg-grid-premium [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)] -z-20 pointer-events-none"></div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#02040a]/60 backdrop-blur-xl border-b border-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tight flex items-center gap-3 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-[#d96216]/10 rounded-full blur-md group-hover:bg-[#6366f1]/20 transition-all"></div>
              <img 
                src="/my-avatar.png" 
                alt="Mostafa" 
                className="w-10 h-10 rounded-full object-cover border border-white/10 relative z-10" 
              />
            </div>
            <span className="text-white font-extrabold tracking-wide transition-colors group-hover:text-[#d96216]">Mostafa<span className="text-[#6366f1]">.</span></span>
          </div>
          <div className="hidden md:flex items-center gap-10 text-xs font-semibold uppercase tracking-widest text-slate-500">
            <a href="#case-studies" className="hover:text-white transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-[#6366f1] hover:after:w-full after:transition-all">Case Studies</a>
            <a href="#contact" className="hover:text-white transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-[#d96216] hover:after:w-full after:transition-all">Contact</a>
          </div>
          <a href="#contact" className="px-6 py-2.5 bg-white/[0.02] hover:bg-gradient-to-r hover:from-[#d96216] hover:to-[#6366f1] border border-white/10 hover:border-transparent rounded-full text-xs font-bold tracking-wide transition-all duration-300 flex items-center gap-2 text-white">
            Let's Talk <ArrowRight size={14} />
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-48 pb-24 lg:pt-56 lg:pb-36 px-6 flex flex-col items-center text-center min-h-[92vh] justify-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/[0.02] border border-[#6366f1]/20 mb-8 reveal">
          <span className="w-1.5 h-1.5 rounded-full bg-[#6366f1] animate-ping"></span>
          <span className="text-[10px] font-bold tracking-widest text-indigo-300 uppercase">Available For New Opportunities</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8 reveal delay-100 leading-[1.1] max-w-5xl text-white">
          Scale Your Brand With <br /> 
          <span className="bg-clip-text text-transparent font-black bg-gradient-to-r from-[#d96216] via-[#be4b08] to-[#6366f1]">
            Precision Ads.
          </span>
        </h1>
        
        <p className="text-base md:text-xl text-slate-400 max-w-2xl mb-14 reveal delay-200 leading-relaxed font-normal tracking-wide">
          Professional Media Buyer & Performance Marketing Specialist. <br />
          <span className="text-slate-400">I turn advertising budgets into measurable, high-ROI business growth.</span>
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 reveal delay-300 w-full sm:w-auto">
          <a 
            href="#case-studies" 
            className="w-full sm:w-auto px-9 py-4 text-white font-bold text-sm rounded-full transition-all duration-300 flex items-center justify-center gap-2 tracking-wide transform hover:-translate-y-0.5 bg-gradient-to-r from-[#d96216] to-[#6366f1] shadow-[0_4px_25px_rgba(99,102,241,0.2)]"
          >
            View Case Studies <TrendingUp size={16} />
          </a>
          <a href="#contact" className="w-full sm:w-auto px-9 py-4 bg-white/[0.01] hover:bg-white/[0.04] border border-white/10 text-white font-bold text-sm rounded-full transition-all duration-300 flex items-center justify-center tracking-wide transform hover:-translate-y-0.5">
            Contact Me
          </a>
        </div>

        {/* Core Expertise */}
        <div className="w-full max-w-4xl mt-36 reveal">
          <p className="text-[10px] text-slate-600 uppercase tracking-widest mb-6 font-extrabold">Core Expertise</p>
          <div className="flex flex-wrap justify-center gap-2.5 max-w-3xl mx-auto">
            {[
              'Facebook Ads', 'Instagram Ads', 'TikTok Ads', 'Snapchat Ads', 
              'Performance Marketing', 'Lead Generation', 'Engagement Campaigns', 
              'Scaling Campaigns', 'Ads Optimization', 'ROAS Strategy'
            ].map((skill, i) => (
              <span key={i} className="px-4 py-2 bg-white/[0.01] text-slate-400 hover:text-white rounded-xl text-xs font-medium border border-white/[0.02] hover:border-[#6366f1]/20 transition-all flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-[#d96216]"></span> {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="case-studies" className="py-32 relative px-6 z-10 bg-[#010206]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20 reveal border-b border-white/[0.02] pb-10">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Campaign Results <span className="text-[#6366f1] font-bold">&</span> Case Studies
            </h2>
            <p className="text-slate-500 text-sm md:text-base mt-3">
              Real numbers. Real growth. Dashboard-level transparency.
            </p>
          </div>

          {/* Case Study 1 */}
          <div className="premium-card rounded-[32px] mb-24 reveal overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 shadow-2xl">
            <div className="lg:col-span-5 bg-[#040710]/30 flex items-center justify-center p-10 border-b lg:border-b-0 lg:border-r border-white/[0.02] group min-h-[380px] relative">
              <img 
                src="/study-case.jpeg"
                alt="High School Teacher Case"
                className="max-h-68 lg:max-h-85 w-auto object-contain rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] relative z-10 border border-white/[0.03]"
              />
            </div>

            <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[#d96216] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6366f1]"></span> Education Sector
                </span>
                <h3 className="text-3xl font-bold text-white mt-4 tracking-tight">High School Teacher</h3>
                <p className="text-slate-400 mt-2 text-sm">Objective: Engagement & Video Views</p>
                
                <div className="mt-5 bg-white/[0.01] border border-white/[0.03] rounded-2xl px-4 py-3 inline-flex items-center gap-3">
                  <Activity className="text-[#6366f1]/70" size={16} />
                  <p className="text-xs text-slate-400">Total Budget Managed: <span className="text-white font-extrabold ml-1">EGP 1,400+</span></p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-10">
                {[
                  { label: "ThruPlays", value: "16,682", trend: "EGP 0.084/result" },
                  { label: "Reach", value: "24,380" },
                  { label: "Impressions", value: "25,077" },
                  { label: "Frequency", value: "1.03" },
                ].map((metric, i) => (
                  <div key={i} className="metric-card rounded-2xl p-5 flex flex-col justify-between min-h-[125px]">
                    <div>
                      <p className="text-2xl font-bold text-white tracking-tight">{metric.value}</p>
                      <p className="text-xs text-slate-500 font-medium mt-1">{metric.label}</p>
                    </div>
                    {metric.trend && <p className="text-[10px] text-white font-bold mt-2 bg-[#6366f1]/20 px-2.5 py-1 rounded-md border border-[#6366f1]/30 w-fit">{metric.trend}</p>}
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-white/[0.005] border border-white/[0.02] p-5 rounded-2xl flex items-start gap-4">
                <div className="p-2 bg-indigo-950/20 rounded-xl shrink-0 text-[#6366f1]"><Zap size={16} /></div>
                <p className="text-xs text-slate-400 leading-relaxed font-normal">
                  <strong className="text-white font-bold block mb-1">Analysis:</strong> This campaign successfully maximized engagement and reach within a highly localized target audience. By optimizing video creatives, we achieved an exceptionally low cost per ThruPlay (EGP 0.084).
                </p>
              </div>
            </div>
          </div>

          {/* Case Study 2 */}
          <div className="premium-card rounded-[32px] mb-16 reveal overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 shadow-2xl">
            <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-between order-2 lg:order-1">
              <div>
                <span className="text-xs font-bold text-[#6366f1] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d96216]"></span> Travel & Tourism
                </span>
                <h3 className="text-3xl font-bold text-white mt-4 tracking-tight">National Egypt for Tourism</h3>
                <p className="text-slate-400 mt-2 text-sm">Objective: Lead Generation via Messages (30 Days)</p>
                
                <div className="flex gap-4 mt-5">
                  <div className="bg-white/[0.01] border border-white/[0.03] rounded-2xl px-5 py-3">
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Total Budget</p>
                    <p className="text-base font-black text-white mt-0.5">100,000 EGP</p>
                  </div>
                  <div className="border border-[#6366f1]/20 rounded-2xl px-6 py-3 relative overflow-hidden bg-[#6366f1]/10">
                    <p className="text-[10px] text-indigo-300 font-bold uppercase tracking-wider">Massive ROAS</p>
                    <p className="text-2xl font-black text-[#6366f1] mt-0.5">19.5x</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
                {[
                  { label: "Est. Revenue", value: "1.95M EGP", highlight: true },
                  { label: "Total Bookings", value: "1,140" },
                  { label: "Cost / Booking", value: "87.7 EGP" },
                  { label: "Conversion Rate", value: "39.4%" },
                ].map((metric, i) => (
                  <div key={i} className="metric-card rounded-2xl p-4 border border-white/[0.02]">
                    <p className={`text-xl font-black ${metric.highlight ? 'text-indigo-400' : 'text-white'}`}>{metric.value}</p>
                    <p className="text-[10px] text-slate-500 font-medium mt-1 uppercase tracking-wider">{metric.label}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10 pt-8 border-t border-white/[0.03]">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 mb-5 uppercase tracking-widest flex items-center gap-2">
                    <TrendingUp size={14} className="text-[#d96216]" /> Conversion Funnel
                  </h4>
                  <div className="space-y-4">
                    {[
                      { name: "Reach / Impressions", val: "2.85M / 6.42M", w: "100%" },
                      { name: "Link Clicks (CTR: 2.32%)", val: "148,700", w: "82%" },
                      { name: "Messages Started (EGP 8.01/msg)", val: "12,480", w: "60%" },
                      { name: "Qualified Leads", val: "4,920", w: "40%" },
                      { name: "Final Bookings", val: "1,140", w: "20%", active: true }
                    ].map((step, idx) => (
                      <div key={idx} className="group/step">
                        <div className="flex justify-between text-[10px] mb-1.5 font-medium">
                          <span className="text-slate-500">{step.name}</span>
                          <span className="text-slate-400 font-bold">{step.val}</span>
                        </div>
                        <div className="w-full bg-[#080d1a] h-1.5 rounded-full overflow-hidden border border-white/[0.02]">
                          <div 
                            className="h-full rounded-full" 
                            style={{ 
                              width: step.w,
                              backgroundImage: step.active ? 'linear-gradient(to right, #d96216, #6366f1)' : 'none',
                              backgroundColor: step.active ? 'transparent' : '#2a61b9',
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-center space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-widest">// Campaign Excellence</h4>
                  {[
                    { title: "Precision Targeting", desc: "Delivered ads to a highly relevant audience, generating 2.85M reach and 148K quality clicks." },
                    { title: "Cost-Effective Acquisition", desc: "Achieved an incredibly low Cost Per Message of 8.01 EGP, coupled with an 81% reply rate." },
                    { title: "Exceptional ROAS", desc: "Turned a 100K EGP budget into ~1.95M EGP estimated revenue. Absolute mastery in scaling profitable campaigns." }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#6366f1] mt-1.5 shrink-0" />
                      <div>
                        <h5 className="text-xs font-extrabold text-white">{item.title}</h5>
                        <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#040710]/30 flex items-center justify-center p-10 border-t lg:border-t-0 lg:border-l border-white/[0.02] group min-h-[380px] order-1 lg:order-2 relative">
              <img 
                src="/study-case2.jpeg"
                alt="Tourism Case Study"
                className="max-h-64 lg:max-h-85 w-auto object-contain rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] relative z-10 border border-white/[0.03]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative overflow-hidden bg-[#02040a]">
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[500px] h-[300px] bg-[#d96216]/[0.03] rounded-full blur-[130px] pointer-events-none"></div>
        <div className="absolute top-1/2 right-1/3 -translate-y-1/2 w-[500px] h-[300px] bg-[#6366f1]/[0.03] rounded-full blur-[130px] pointer-events-none"></div>
        
        <div className="max-w-5xl mx-auto px-6 text-center reveal relative z-10">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight text-white leading-tight">
            Ready To Scale <br /> Your Business With <br />
            <span className="bg-clip-text text-transparent font-black bg-gradient-to-r from-[#d96216] via-[#be4b08] to-[#6366f1]">
              High-Converting Ads?
            </span>
          </h2>
          <p className="text-sm md:text-base text-slate-400 mb-12 max-w-xl mx-auto leading-relaxed font-normal">
            Stop wasting ad spend. Let's build a data-driven strategy that brings qualified leads and measurable revenue.
          </p>

          {/* شبكة الكروت المتناسقة في صف واحد */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            
            {/* WhatsApp */}
            <a href="https://wa.me/201554673122" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-5 bg-[#11192e]/20 hover:bg-[#14203b]/40 border border-white/[0.03] hover:border-[#d96216]/20 rounded-[22px] transition-all duration-300 text-left group cursor-pointer shadow-xl">
              <div className="shrink-0 w-12 h-12 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-slate-500 group-hover:text-[#128c7e] group-hover:fill-[#128c7e]/20 transition-all duration-300">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                </svg>
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">WhatsApp / Call</p>
                <p className="text-[14px] font-bold text-white mt-0.5 tracking-tight group-hover:text-[#d96216] transition-colors duration-300">0155 467 3122</p>
              </div>
            </a>

            {/* LinkedIn */}
            <a href="https://www.linkedin.com/in/mostafa-hamouda-ab2966326" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-5 bg-[#11192e]/20 hover:bg-[#14203b]/40 border border-white/[0.03] hover:border-[#6366f1]/20 rounded-[22px] transition-all duration-300 text-left group cursor-pointer shadow-xl">
              <div className="shrink-0 w-12 h-12 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-slate-500 group-hover:text-[#0077b5] group-hover:fill-[#0077b5]/20 transition-all duration-300">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Connect on</p>
                <p className="text-[14px] font-bold text-white mt-0.5 tracking-tight group-hover:text-[#6366f1] transition-colors duration-300">LinkedIn</p>
              </div>
            </a>

            {/* Instagram */}
            <a href="https://www.instagram.com/m_7am0uda?igsh=aHBpajRoeXpsOTVl&utm_source=qr" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-5 bg-[#11192e]/20 hover:bg-[#14203b]/40 border border-white/[0.03] hover:border-[#6366f1]/20 rounded-[22px] transition-all duration-300 text-left group cursor-pointer shadow-xl">
              <div className="shrink-0 w-12 h-12 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-slate-500 group-hover:text-[#e1306c] group-hover:fill-[#e1306c]/10 transition-all duration-300">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Follow on</p>
                <p className="text-[14px] font-bold text-white mt-0.5 tracking-tight group-hover:text-[#e1306c] transition-colors duration-300">Instagram</p>
              </div>
            </a>

            {/* Facebook */}
            <a href="https://www.facebook.com/share/1HHXqzeMzo/?mibextid=wwXIfr" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-5 bg-[#11192e]/20 hover:bg-[#14203b]/40 border border-white/[0.03] hover:border-[#6366f1]/20 rounded-[22px] transition-all duration-300 text-left group overflow-hidden cursor-pointer shadow-xl">
              <div className="shrink-0 w-12 h-12 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-slate-500 group-hover:text-[#1877f2] group-hover:fill-[#1877f2]/20 transition-all duration-300">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Connect on</p>
                <p className="text-[14px] font-bold text-white mt-0.5 tracking-tight group-hover:text-[#1877f2] transition-colors duration-300">Facebook</p>
              </div>
            </a>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/[0.01] text-center text-slate-600 text-xs bg-[#010205] relative z-10 font-normal">
        <p>© 2026 Mostafa Hamouda. All Rights Reserved. | Performance Marketing</p>
      </footer>
    </div>
  );
};

export default App;