import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Professional SVG Icons (No Emojis)
const Icons = {
  Scale: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 01-2.031.352 5.989 5.989 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971z" /></svg>,
  Gavel: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.67.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.67-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" /></svg>,
  Shield: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" /></svg>,
  Arrow: () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
};

const App = () => {
  const [lang, setLang] = useState('en');
  const [activeModal, setActiveModal] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const params = new URLSearchParams(window.location.search);
  const brandName = params.get('name') ? params.get('name').toUpperCase() : "HAMMOURI & PARTNERS";
  const lawType = params.get('type') || 'corporate'; 

  const themes = {
    corporate: {
      bg: "bg-[#0f172a]", // Slate 900
      accent: "bg-[#b45309]", // Amber 700 (Gold)
      text: "text-slate-100",
      hero: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920", // Skyscraper/Glass
      doc: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600", // Suit
      tagline: "STRATEGIC. PRECISE. UNRELENTING.",
      services: [
        { name: "Mergers & Acquisitions", desc: "Complex cross-border transactions." },
        { name: "Contract Law", desc: "Ironclad agreements and dispute resolution." },
        { name: "Intellectual Property", desc: "Protecting your corporate assets." }
      ]
    },
    criminal: {
      bg: "bg-[#000000]", // Pure Black
      accent: "bg-[#dc2626]", // Red 600 (Urgent)
      text: "text-zinc-100",
      hero: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1920", // Gavel/Dark
      doc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600", // Serious
      tagline: "WHEN FREEDOM IS ON THE LINE.",
      services: [
        { name: "Felony Defense", desc: "Aggressive representation for serious charges." },
        { name: "White Collar", desc: "Financial crimes and fraud defense." },
        { name: "Appeals", desc: "Fighting for justice in higher courts." }
      ]
    },
    family: {
      bg: "bg-[#27272a]", // Zinc 800 (Softer Dark)
      accent: "bg-[#d4b996]", // Beige/Gold
      text: "text-zinc-100",
      hero: "https://images.unsplash.com/photo-1462206092226-f46025ffe607?w=500&auto=format&fit=crop", // Abstract/Calm
      doc: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600", // Empathetic
      tagline: "PROTECTING WHAT MATTERS MOST.",
      services: [
        { name: "Divorce & Custody", desc: "Navigating complex family transitions." },
        { name: "Estate Planning", desc: "Securing your legacy for generations." },
        { name: "Mediation", desc: "Amicable solutions for private matters." }
      ]
    },
    realestate: {
      bg: "bg-[#022c22]", // Deep Green (Land/Money)
      accent: "bg-[#fbbf24]", // Amber 400
      text: "text-emerald-50",
      hero: "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=1920", // Building
      doc: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600", // Architect vibe
      tagline: "BUILDING YOUR FUTURE ON SOLID GROUND.",
      services: [
        { name: "Commercial Property", desc: "Acquisitions, zoning, and development." },
        { name: "Construction Law", desc: "Contractor disputes and regulations." },
        { name: "Land Disputes", desc: "Title resolution and boundary litigation." }
      ]
    }
  };

  const active = themes[lawType] || themes.corporate;
  const isEn = lang === 'en';

  const stats = [
    { num: "25+", label: isEn ? "Years Experience" : "سنة خبرة" },
    { num: "JD 50M+", label: isEn ? "Recovered" : "مبالغ مستردة" },
    { num: "98%", label: isEn ? "Success Rate" : "نسبة نجاح" },
  ];

  return (
    <div className={`min-h-screen ${active.bg} ${active.text} font-serif selection:bg-white selection:text-black relative overflow-x-hidden`} dir={isEn ? 'ltr' : 'rtl'}>
      
      {/* 0. TEXTURE OVERLAY */}
      <div className="fixed inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }}></div>

      {/* 1. AUTHORITY NAV */}
      <nav className={`fixed top-0 w-full z-[100] px-6 md:px-12 py-4 flex justify-between items-center transition-all border-b border-white/10 ${scrolled ? 'bg-black/90 backdrop-blur-md' : 'bg-transparent'}`}>
        <div className="flex items-center gap-3">
           <div className={`w-1 h-8 ${active.accent}`}></div>
           <div className="font-serif font-bold text-xl tracking-widest uppercase">{brandName}</div>
        </div>
        <div className="flex items-center gap-6">
           <div className="hidden md:flex gap-6 text-[10px] font-sans font-bold uppercase tracking-[0.2em] opacity-70">
              <button className="hover:text-white transition-colors">{isEn ? 'The Firm' : 'الشركة'}</button>
              <button className="hover:text-white transition-colors">{isEn ? 'Practice Areas' : 'مجالات العمل'}</button>
              <button className="hover:text-white transition-colors">{isEn ? 'Results' : 'النتائج'}</button>
           </div>
           <button onClick={() => setLang(isEn ? 'ar' : 'en')} className="border border-white/30 px-3 py-1 text-[10px] font-sans font-bold uppercase hover:bg-white hover:text-black transition-all">
              {isEn ? 'عربي' : 'ENG'}
           </button>
        </div>
      </nav>

      {/* 2. STATUESQUE HERO */}
      <header className="relative min-h-screen flex flex-col justify-center px-6 md:px-24 pt-20">
        <div className="absolute inset-0 z-0">
          <img src={active.hero} className="w-full h-full object-cover opacity-40 grayscale" alt="Law Office" />
          <div className={`absolute inset-0 bg-gradient-to-t ${lawType === 'criminal' ? 'from-black via-black/80' : 'from-[#0f172a] via-[#0f172a]/80'} to-transparent`}></div>
        </div>

        <div className="relative z-10 max-w-5xl">
          <motion.div initial={{ width: 0 }} animate={{ width: "100px" }} className={`h-1 ${active.accent} mb-8`}></motion.div>
          
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-8xl font-bold uppercase leading-none tracking-tight mb-8">
            {active.tagline}
          </motion.h1>
          
          <p className="font-sans text-lg md:text-xl opacity-70 max-w-2xl mb-12 leading-relaxed font-light">
             {isEn ? "We provide uncompromising legal representation for those who demand excellence. In the courtroom or the boardroom, we play to win." : "نقدم تمثيلاً قانونياً لا هوادة فيه لأولئك الذين يطلبون التميز. في قاعة المحكمة أو غرفة الاجتماعات، نحن نلعب للفوز."}
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
             <button onClick={() => setActiveModal('booking')} className={`font-sans ${active.accent} text-white px-10 py-5 text-xs font-bold uppercase tracking-[0.3em] hover:brightness-110 transition-all flex items-center gap-3 group`}>
                {isEn ? 'Free Case Evaluation' : 'تقييم مجاني للقضية'} <span className="group-hover:translate-x-1 transition-transform"><Icons.Arrow /></span>
             </button>
             <button className="font-sans border border-white/30 px-10 py-5 text-xs font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all">
                {isEn ? 'Our Attorneys' : 'فريق المحامين'}
             </button>
          </div>
        </div>

        {/* Floating Stats Strip */}
        <div className="absolute bottom-0 left-0 w-full border-t border-white/10 bg-black/20 backdrop-blur-sm py-8 px-6 md:px-24 flex flex-col md:flex-row justify-between items-center gap-8">
           {stats.map((s, i) => (
              <div key={i} className="text-center md:text-left">
                 <div className="text-3xl font-bold mb-1">{s.num}</div>
                 <div className="font-sans text-[10px] font-bold uppercase opacity-50 tracking-widest">{s.label}</div>
              </div>
           ))}
        </div>
      </header>

      {/* 3. PRACTICE AREAS (Bento Grid) */}
      <section className="py-24 px-6 md:px-24">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
           <div>
              <div className="font-sans text-xs font-bold uppercase tracking-[0.4em] opacity-50 mb-4">{isEn ? 'Areas of Practice' : 'مجالات التخصص'}</div>
              <h2 className="text-4xl md:text-5xl font-bold uppercase">{isEn ? 'Legal Expertise' : 'الخبرة القانونية'}</h2>
           </div>
           <div className={`h-[1px] flex-1 bg-white/10 hidden md:block mx-12`}></div>
           <button className="font-sans text-xs font-bold uppercase tracking-widest underline decoration-1 underline-offset-8 decoration-white/30 hover:decoration-white transition-all">
             {isEn ? 'View All Practice Areas' : 'عرض جميع التخصصات'}
           </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
           {active.services.map((s, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -10 }}
                className="bg-white/5 border border-white/10 p-10 hover:bg-white/10 transition-colors cursor-pointer group"
                onClick={() => setActiveModal('booking')}
              >
                 <div className={`w-12 h-12 mb-8 ${active.text.replace('text-', 'text-opacity-80 ')}`}>
                    {i === 0 ? <Icons.Scale /> : i === 1 ? <Icons.Shield /> : <Icons.Gavel />}
                 </div>
                 <h3 className="text-2xl font-bold mb-4">{s.name}</h3>
                 <p className="font-sans text-sm opacity-60 leading-relaxed mb-8">{s.desc}</p>
                 <div className="font-sans text-[10px] font-bold uppercase tracking-widest opacity-40 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                    {isEn ? 'Consult Attorney' : 'استشر محامي'} <Icons.Arrow />
                 </div>
              </motion.div>
           ))}
        </div>
      </section>

      {/* 4. THE PARTNER (Bio Section - NO SIGNATURE) */}
      <section className="py-24 bg-white text-black px-6 md:px-24">
         <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
               <div className="font-sans text-xs font-bold uppercase tracking-[0.4em] opacity-40 mb-6 text-black">{isEn ? 'Managing Partner' : 'الشريك المدير'}</div>
               <h2 className="text-5xl font-bold mb-8">{brandName.split(' ')[0]}</h2>
               <div className={`w-24 h-1 ${active.accent} mb-8`}></div>
               <p className="font-sans text-lg opacity-70 leading-relaxed mb-8">
                  {isEn ? 
                    "Justice is not given; it is earned. We have spent decades building a reputation for relentless advocacy and strategic brilliance. When you hire us, you don't just get a lawyer—you get a legion." : 
                    "العدالة لا تُمنح، بل تُنتزع. لقد قضينا عقوداً في بناء سمعة للمرافعات القوية والبراعة الاستراتيجية. عندما توظفنا، فأنت لا تحصل فقط على محامٍ، بل على فيلق كامل."}
               </p>
            </div>
            <div className="order-1 md:order-2 relative">
               <div className={`absolute top-4 -right-4 w-full h-full ${active.accent} opacity-20`}></div>
               <img src={active.doc} className="relative w-full grayscale contrast-125 shadow-2xl" alt="Lawyer" />
            </div>
         </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black py-16 px-6 md:px-24 text-center md:text-left border-t border-white/10">
         <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
               <div className="font-serif font-bold text-2xl tracking-widest uppercase mb-6">{brandName}</div>
               <p className="font-sans text-sm opacity-50 max-w-sm">
                  {isEn ? "Amman's premier legal firm dedicated to excellence, integrity, and results." : "شركة المحاماة الرائدة في عمان، مكرسة للتميز والنزاهة والنتائج."}
               </p>
            </div>
            <div>
               <h4 className="font-sans text-xs font-bold uppercase tracking-widest opacity-50 mb-6">{isEn ? 'Contact' : 'تواصل معنا'}</h4>
               <p className="font-sans text-sm mb-2">info@mawqeijo.law</p>
               <p className="font-sans text-sm">+962 6 500 0000</p>
            </div>
            <div>
               <h4 className="font-sans text-xs font-bold uppercase tracking-widest opacity-50 mb-6">{isEn ? 'Office' : 'المكتب'}</h4>
               <p className="font-sans text-sm">Abdali Boulevard, Floor 18<br/>Amman, Jordan</p>
            </div>
         </div>
         <div className="font-sans text-[10px] font-bold uppercase tracking-widest opacity-20 text-center">
            © 2025 {brandName} • Powered by Mawqeijo
         </div>
      </footer>

      {/* MODAL (Case Eval) */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveModal(null)} className="absolute inset-0 bg-black/90 backdrop-blur-md"></motion.div>
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="relative w-full max-w-lg bg-[#111] p-12 border border-white/10 shadow-2xl">
               <h2 className="text-3xl font-bold mb-2 uppercase">{isEn ? 'Case Evaluation' : 'تقييم القضية'}</h2>
               <p className="font-sans text-sm opacity-50 mb-8">{isEn ? 'Confidential & Complimentary.' : 'سري ومجاني.'}</p>
               
               <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-2 gap-6">
                     <input type="text" placeholder={isEn ? "First Name" : "الاسم الأول"} className="w-full bg-white/5 border-b border-white/20 p-4 outline-none focus:border-white font-sans text-sm" />
                     <input type="text" placeholder={isEn ? "Last Name" : "اسم العائلة"} className="w-full bg-white/5 border-b border-white/20 p-4 outline-none focus:border-white font-sans text-sm" />
                  </div>
                  <input type="tel" placeholder={isEn ? "Phone Number" : "رقم الهاتف"} className="w-full bg-white/5 border-b border-white/20 p-4 outline-none focus:border-white font-sans text-sm" />
                  <textarea placeholder={isEn ? "Brief Case Description" : "وصف مختصر للقضية"} className="w-full bg-white/5 border-b border-white/20 p-4 outline-none focus:border-white font-sans text-sm h-32"></textarea>
                  
                  <button className={`w-full py-5 ${active.accent} text-white font-sans font-bold uppercase tracking-[0.3em] hover:brightness-110 transition-all`}>
                    {isEn ? 'Submit for Review' : 'إرسال للمراجعة'}
                  </button>
               </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;