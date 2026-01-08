import React, { useState } from 'react';
import { Icons } from './components/Icons';
import FadeIn from './components/FadeIn';
import LanguageSwitcher from './components/LanguageSwitcher';
import InsightCompass from './components/InsightCompass';
import ContactForm from './components/ContactForm';
import { CONTENT } from './constants';
import { LanguageCode } from './types';

const Section: React.FC<{ id: string; className?: string; children: React.ReactNode }> = ({ id, className = '', children }) => (
    <section id={id} className={`py-20 md:py-32 px-6 md:px-12 ${className}`}>
        <div className="max-w-6xl mx-auto">
            {children}
        </div>
    </section>
);

const App: React.FC = () => {
    const [lang, setLang] = useState<LanguageCode>('en');
    const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const t = CONTENT[lang];

    const scrollTo = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMobileMenuOpen(false);
        }
    };

    return (
        <div className="min-h-screen bg-pale_blue font-sans text-rich_black selection:bg-soft_teal/30 selection:text-deep_teal">
            {/* Navigation */}
            <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-pale_blue z-40">
                <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
                    <div className="font-serif text-2xl font-bold text-deep_teal tracking-tight cursor-pointer" onClick={() => window.scrollTo(0,0)}>
                        YX Insight
                    </div>
                    <div className="hidden md:flex items-center gap-8">
                        <button onClick={() => scrollTo('about')} className="text-rich_black/70 hover:text-deep_teal transition-colors text-sm font-medium tracking-wide uppercase">{t.nav.about}</button>
                        <button onClick={() => scrollTo('bring')} className="text-rich_black/70 hover:text-deep_teal transition-colors text-sm font-medium tracking-wide uppercase">{t.nav.expertise}</button>
                        <button onClick={() => scrollTo('services')} className="text-rich_black/70 hover:text-deep_teal transition-colors text-sm font-medium tracking-wide uppercase">{t.nav.services}</button>
                        <button onClick={() => scrollTo('roots')} className="text-rich_black/70 hover:text-deep_teal transition-colors text-sm font-medium tracking-wide uppercase">{t.nav.roots}</button>
                        <button onClick={() => scrollTo('contact')} className="text-rich_black/70 hover:text-deep_teal transition-colors text-sm font-medium tracking-wide uppercase">{t.nav.contact}</button>
                        <div className="h-6 w-px bg-pale_blue mx-2"></div>
                        <LanguageSwitcher currentLang={lang} setLang={setLang} isOpen={isLangMenuOpen} toggle={() => setIsLangMenuOpen(!isLangMenuOpen)} />
                    </div>
                    <div className="flex md:hidden items-center gap-4">
                        <LanguageSwitcher currentLang={lang} setLang={setLang} isOpen={isLangMenuOpen} toggle={() => setIsLangMenuOpen(!isLangMenuOpen)} />
                        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-rich_black/70">
                            {isMobileMenuOpen ? <Icons.X size={24} /> : <Icons.Menu size={24} />}
                        </button>
                    </div>
                </div>
                {isMobileMenuOpen && (
                    <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-pale_blue p-6 flex flex-col gap-4 shadow-lg">
                        <button onClick={() => scrollTo('about')} className="text-left text-lg font-medium text-rich_black">{t.nav.about}</button>
                        <button onClick={() => scrollTo('bring')} className="text-left text-lg font-medium text-rich_black">{t.nav.expertise}</button>
                        <button onClick={() => scrollTo('services')} className="text-left text-lg font-medium text-rich_black">{t.nav.services}</button>
                        <button onClick={() => scrollTo('roots')} className="text-left text-lg font-medium text-rich_black">{t.nav.roots}</button>
                        <button onClick={() => scrollTo('contact')} className="text-left text-lg font-medium text-rich_black">{t.nav.contact}</button>
                    </div>
                )}
            </nav>

            {/* Hero Section */}
            <section className="min-h-screen pt-20 flex flex-col md:flex-row items-center justify-center px-6 md:px-12 bg-gradient-to-br from-pale_blue to-pale_peach/50">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div className="order-2 md:order-1 space-y-8">
                        <FadeIn>
                            <span className="inline-block py-1 px-3 border border-soft_teal rounded-full text-deep_teal text-xs font-bold tracking-wider uppercase bg-soft_teal/10 mb-4">{t.hero.tagline}</span>
                            <h1 className="font-serif text-5xl md:text-7xl font-bold text-deep_teal leading-[1.1]">{t.hero.title}</h1>
                            <p className="text-xl text-rich_black/80 leading-relaxed max-w-lg">{t.hero.subtitle}</p>
                            <div className="flex flex-wrap gap-4 mt-8">
                                <button onClick={() => scrollTo('services')} className="group flex items-center gap-3 bg-deep_teal text-white px-8 py-4 rounded-full font-medium hover:bg-deep_teal/90 transition-all hover:shadow-lg">
                                    {t.hero.cta}
                                    <Icons.ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </FadeIn>
                    </div>
                    <div className="order-1 md:order-2 flex justify-center md:justify-end">
                        <FadeIn delay={200}>
                            <div className="relative w-72 h-72 md:w-[28rem] md:h-[28rem]">
                                <div className="absolute inset-0 bg-deep_teal rounded-full opacity-5 transform translate-x-4 translate-y-4"></div>
                                <div className="absolute inset-0 border-2 border-soft_teal rounded-full transform -translate-x-4 -translate-y-4"></div>
                                <div className="absolute inset-0 rounded-full overflow-hidden bg-pale_blue shadow-2xl border-4 border-white">
                                    <img src="https://duk.tw/yg7kSV.jpg" alt="Yuzhu Xia, Ph.D." className="w-full h-full object-cover" />
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <Section id="about" className="bg-white">
                <div className="max-w-4xl mx-auto">
                    <FadeIn>
                        <h2 className="font-serif text-3xl md:text-4xl text-deep_teal mb-8">{t.about.title}</h2>
                        <p className="text-lg md:text-xl text-rich_black/80 mb-8 leading-relaxed">{t.about.p1}</p>
                        <div className="bg-pale_blue border-l-4 border-deep_teal p-8 my-12 rounded-r-lg">
                            <ul className="space-y-4">
                                {t.about.questions.map((q, i) => (<li key={i} className="font-serif text-xl md:text-2xl text-deep_teal italic">"{q}"</li>))}
                            </ul>
                        </div>
                        <p className="text-lg text-rich_black/80 mb-8 leading-relaxed">{t.about.p2} <strong className="text-deep_teal font-medium">{t.about.highlight}</strong></p>
                        <p className="text-lg text-rich_black/80 leading-relaxed">{t.about.p3}</p>
                    </FadeIn>
                </div>
            </Section>

            {/* Expertise / What I Bring */}
            <Section id="bring" className="bg-deep_teal text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-soft_teal rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-deep_teal rounded-full mix-blend-multiply filter blur-3xl opacity-50 translate-y-1/2 -translate-x-1/2"></div>
                <div className="relative z-10">
                    <FadeIn>
                        <h2 className="font-serif text-3xl md:text-4xl mb-16 text-center">{t.bring.title}</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {t.bring.cards.map((card, idx) => (
                                <div key={idx} className="bg-deep_teal/50 backdrop-blur-sm p-8 rounded-xl border border-soft_teal/30 hover:bg-deep_teal/80 transition-colors">
                                    <div className="mb-6 text-soft_teal">
                                        {idx === 0 && <Icons.BookOpen size={32} />}
                                        {idx === 1 && <Icons.Brain size={32} />}
                                        {idx === 2 && <Icons.Users size={32} />}
                                        {idx === 3 && <Icons.Globe size={32} />}
                                    </div>
                                    <h3 className="font-serif text-xl font-bold mb-3">{card.title}</h3>
                                    <p className="text-pale_blue leading-relaxed text-sm">{card.desc}</p>
                                </div>
                            ))}
                        </div>
                    </FadeIn>
                </div>
            </Section>

            {/* Services */}
            <Section id="services" className="bg-pale_blue">
                <div className="max-w-7xl mx-auto">
                    <FadeIn>
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <h2 className="font-serif text-3xl md:text-4xl text-deep_teal mb-6">{t.services.title}</h2>
                            <p className="text-lg text-rich_black/80">{t.services.intro}</p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8 mb-16">
                            {t.services.offerings.map((service, i) => (
                                <div key={i} className="bg-white rounded-xl shadow-sm border border-soft_teal/20 hover:shadow-lg transition-shadow flex flex-col overflow-hidden">
                                    <div className="h-2 bg-deep_teal"></div>
                                    <div className="p-8 flex-1 flex flex-col">
                                        <h3 className="font-serif text-2xl text-deep_teal mb-2 leading-tight">{service.title}</h3>
                                        <p className="text-sm text-terracotta font-bold uppercase tracking-wider mb-6">{service.tagline}</p>
                                        <p className="text-rich_black/80 mb-6 flex-1 text-sm leading-relaxed">{service.desc}</p>
                                        <div className="bg-pale_blue p-4 rounded-lg mb-6">
                                            <ul className="space-y-2">
                                                {service.focus.map((item, j) => (
                                                    <li key={j} className="flex items-start gap-2 text-sm text-rich_black/80">
                                                        <Icons.ArrowRight size={14} className="mt-1 text-soft_teal shrink-0" />
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <button onClick={() => scrollTo('contact')} className="text-deep_teal font-bold hover:text-deep_teal/80 transition-colors flex items-center gap-2">
                                            {service.cta} <Icons.ArrowRight size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="bg-deep_teal text-white rounded-2xl p-8 md:p-12 text-center">
                            <h3 className="font-serif text-2xl md:text-3xl mb-8">{t.services.howWeWork.title}</h3>
                            <div className="flex flex-col md:flex-row justify-center gap-6 md:gap-12 mb-8">
                                {t.services.howWeWork.points.map((point, i) => (
                                    <div key={i} className="flex items-center justify-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-soft_teal"></div>
                                        <span className="text-lg">{point}</span>
                                    </div>
                                ))}
                            </div>
                            <p className="text-soft_teal italic">{t.services.howWeWork.note}</p>
                        </div>
                    </FadeIn>
                </div>
            </Section>

            {/* AI Tool */}
            <Section id="tool" className="bg-white">
                <div className="max-w-3xl mx-auto">
                    <FadeIn>
                        <InsightCompass t={t} lang={lang} />
                    </FadeIn>
                </div>
            </Section>

            {/* Roots */}
            <Section id="roots" className="bg-pale_blue">
                <div className="max-w-4xl mx-auto">
                    <FadeIn>
                        <div className="flex flex-col items-center text-center mb-12">
                            <div className="p-3 bg-pale_peach text-terracotta rounded-full mb-6">
                                <Icons.Heart size={32} />
                            </div>
                            <h2 className="font-serif text-3xl md:text-4xl text-deep_teal">{t.roots.title}</h2>
                        </div>
                        <div className="prose prose-lg prose-stone mx-auto text-center text-rich_black/80">
                            <p className="mb-6">{t.roots.p1}</p>
                            <p className="mb-6">{t.roots.p2}</p>
                            <p className="font-serif text-xl md:text-2xl text-deep_teal mt-12 leading-relaxed">"{t.roots.final}"</p>
                        </div>
                    </FadeIn>
                </div>
            </Section>

            {/* Contact */}
            <Section id="contact" className="bg-white">
                <div className="grid md:grid-cols-2 gap-12 items-start">
                    <FadeIn>
                        <h2 className="font-serif text-3xl md:text-4xl text-deep_teal mb-6">{t.contact.title}</h2>
                        <p className="text-xl text-rich_black/80 mb-8">{t.contact.subtitle}</p>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-pale_blue text-deep_teal rounded-lg"><Icons.Mail size={24} /></div>
                                <div>
                                    <h4 className="font-bold text-rich_black">Email</h4>
                                    <a href={`mailto:${t.contact.email}`} className="text-deep_teal hover:underline">{t.contact.email}</a>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-pale_blue text-deep_teal rounded-lg"><Icons.MapPin size={24} /></div>
                                <div>
                                    <h4 className="font-bold text-rich_black">Location</h4>
                                    <p className="text-rich_black/80">{t.contact.location}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-pale_blue text-deep_teal rounded-lg"><Icons.Phone size={24} /></div>
                                <div>
                                    <h4 className="font-bold text-rich_black">Phone</h4>
                                    <p className="text-rich_black/80">{t.contact.phone}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-pale_blue text-deep_teal rounded-lg"><Icons.Linkedin size={24} /></div>
                                <div>
                                    <h4 className="font-bold text-rich_black">LinkedIn</h4>
                                    <a href={`https://${t.contact.linkedin}`} target="_blank" rel="noreferrer" className="text-deep_teal hover:underline">{t.contact.linkedin}</a>
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                    <FadeIn delay={200}>
                        <div className="bg-white rounded-2xl shadow-xl border border-pale_blue p-8">
                            <ContactForm t={t} />
                        </div>
                    </FadeIn>
                </div>
            </Section>

            {/* Footer */}
            <footer className="bg-rich_black text-pale_blue/60 py-12 px-6 text-center">
                <div className="max-w-7xl mx-auto flex flex-col items-center gap-6">
                    <div className="font-serif text-2xl text-pale_blue font-bold">YX Insight</div>
                    <p className="text-sm">{t.footer.copyright}</p>
                </div>
            </footer>
        </div>
    );
};

export default App;
