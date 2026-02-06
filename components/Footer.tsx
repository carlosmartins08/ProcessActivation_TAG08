'use client';

import React from 'react';
import Link from 'next/link';
import { Icons } from '../constants';
import { useTranslation } from './LanguageContext';

const Footer: React.FC = () => {
  const { t, setPrivacyModalOpen, setCookieModalOpen } = useTranslation();

  const handleResetCookies = () => {
    localStorage.removeItem('tag08-cookie-preferences');
    window.location.reload();
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { label: t.navbar.menu.desafio, href: '#desafio' },
    { label: t.navbar.menu.ativacao, href: '#ativacao' },
    { label: t.navbar.menu.pilares, href: '#pilares' },
    { label: t.navbar.menu.ciclo, href: '#ciclo' },
    { label: t.navbar.menu.faq, href: '#faq' },
  ];

  const socialLinks = [
    { name: 'Instagram', href: 'http://instagram.com/tag08.com.br', icon: <Icons.Instagram />, aria: 'Siga a TAG08 no Instagram' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/tag08-com-br/', icon: <Icons.Linkedin />, aria: 'Conecte-se conosco no LinkedIn' },
    { name: 'YouTube', href: 'https://www.youtube.com/@tag08portfolio66', icon: <Icons.Youtube />, aria: 'Assista nossos cases no YouTube' },
    { name: 'Facebook', href: 'https://www.facebook.com/tag08.com.br', icon: <Icons.Facebook />, aria: 'Curta nossa página no Facebook' },
    { name: 'Twitter', href: 'https://twitter.com/TAG08_com_br', icon: <Icons.TwitterX />, aria: 'Siga a TAG08 no X (Twitter)' },
    { name: 'Pinterest', href: 'https://br.pinterest.com/contatotag08/', icon: <Icons.Pinterest />, aria: 'Veja nossas inspirações no Pinterest' },
  ];

  return (
    <footer 
      className="relative bg-brand-black text-slate-400 pt-20 pb-12 border-t border-white/5 overflow-hidden bg-noise" 
      itemScope 
      itemType="https://schema.org/Organization"
    >
      <meta itemProp="name" content="TAG08 Studio Creations" />
      <meta itemProp="url" content="https://tag08.com.br" />
      <meta itemProp="logo" content="https://tag08.com.br/logo.png" />
      <meta itemProp="legalName" content="TAG08 STUDIO CREATIONS LTDA" />

      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-lime/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true"></div>
      <div className="absolute bottom-0 left-0 w-full pointer-events-none select-none overflow-hidden z-0 opacity-[0.02]" aria-hidden="true">
        <span className="text-[25vw] font-black leading-none whitespace-nowrap -mb-10 block">TAG08 STUDIO</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid gap-10 lg:grid-cols-[1.6fr,1fr,1fr,1fr]">
          
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-4 group" aria-label="TAG08 Studio - Voltar para Home">
              <Icons.LogoIcon />
              <div>
                <span className="text-3xl font-black text-white tracking-tighter leading-none group-hover:text-brand-lime transition-colors">TAG08</span>
                <span className="text-[10px] font-bold text-white/50 tracking-[0.3em] uppercase leading-none mt-1 block">Studio Creations</span>
              </div>
            </Link>
            <p className="max-w-lg text-sm leading-relaxed text-slate-300 font-medium">
              Transformamos operações de marketing em máquinas de escala. Consultoria estratégica focada em marcas que buscam o topo do mercado digital.
            </p>
            <div className="space-y-4 text-sm text-slate-200">
              <address className="not-italic space-y-1" itemScope itemType="https://schema.org/PostalAddress">
                <p className="text-[10px] uppercase tracking-[0.4em] text-slate-500">Escritório</p>
                <p className="text-base leading-relaxed text-slate-200">
                  <span itemProp="streetAddress">R. Cassimiro de Abreu, Nº60, Sala 05</span><br />
                  <span itemProp="addressLocality">Brisamar</span>, <span itemProp="addressRegion">João Pessoa - PB</span><br />
                  <span itemProp="postalCode">58033-330</span>
                  <meta itemProp="addressCountry" content="BR" />
                </p>
                <p className="text-[10px] uppercase tracking-[0.4em] text-slate-500 mt-3">Email</p>
                <a href="mailto:contato@tag08.com.br" className="text-slate-200 font-bold block" itemProp="email">
                  contato@tag08.com.br
                </a>
                <p className="text-[10px] uppercase tracking-[0.4em] text-slate-500 mt-3">Telefone / WhatsApp</p>
                <a href="tel:+5583998868882" className="text-slate-200 font-bold block" itemProp="telephone">
                  +55 83 9.9886-8882
                </a>
              </address>
            </div>
          </div>

          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 mb-4">Explorar</p>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href}
                    className="text-slate-300 font-bold hover:text-brand-lime transition-colors tracking-tight relative group"
                  >
                    {link.label}
                    <span className="block absolute bottom-0 left-0 right-0 h-[1px] bg-brand-lime scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 mb-4">Institucional</p>
            <nav className="flex flex-col gap-3 text-sm">
              <button 
                onClick={() => setPrivacyModalOpen(true)}
                className="text-slate-300 font-bold text-left hover:text-brand-lime transition-colors tracking-tight relative group outline-none focus-visible:ring-2 focus-visible:ring-brand-lime"
              >
                Privacidade
                <span className="block absolute bottom-0 left-0 right-0 h-[1px] bg-brand-lime scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
              </button>
              <button 
                onClick={() => setCookieModalOpen(true)}
                className="text-slate-300 font-bold text-left hover:text-brand-lime transition-colors tracking-tight relative group outline-none focus-visible:ring-2 focus-visible:ring-brand-lime"
              >
                Política de Cookies
                <span className="block absolute bottom-0 left-0 right-0 h-[1px] bg-brand-lime scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
              </button>
              <button 
                onClick={handleResetCookies}
                className="text-slate-300 font-bold text-left hover:text-brand-lime transition-colors tracking-tight relative group outline-none focus-visible:ring-2 focus-visible:ring-brand-lime"
              >
                Preferências de Privacidade
                <span className="block absolute bottom-0 left-0 right-0 h-[1px] bg-brand-lime scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
              </button>
            </nav>
          </div>

          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 mb-4">Redes Sociais</p>
            <div className="flex flex-wrap gap-3 mb-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.aria}
                  className="h-12 w-12 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center text-white/70 hover:bg-brand-lime hover:text-brand-black transition-all duration-300 interactive-icon"
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <p className="text-xs text-slate-500 uppercase tracking-[0.4em]">
              Acompanhe os bastidores das consultorias e insights diários de gestão.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-white/5 pt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-[9px] uppercase tracking-[0.2em] text-slate-500">
          <div className="flex flex-col gap-2 md:flex-row md:gap-8 text-center md:text-left">
            <p className="text-[9px] font-black">© 2024 TAG08 Studio Creations.</p>
            <p className="text-[9px] font-black">Todos os direitos reservados.</p>
          </div>
          <div className="flex items-center gap-6 md:text-[10px] text-[9px] font-black">
            <span>CNPJ: 26.828.685/0001-52</span>
            <span className="inline-flex items-center gap-2 text-brand-lime">• João Pessoa • Brasil</span>
          </div>
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-3 text-white group outline-none focus-visible:ring-2 focus-visible:ring-brand-lime rounded-lg p-1 self-center"
            aria-label="Voltar ao topo da página"
          >
            <span className="text-[10px] font-black uppercase tracking-[0.3em] group-hover:text-brand-lime transition-colors">Back to top</span>
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-brand-lime group-hover:text-brand-black transition-all duration-500 interactive-icon">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m18 15-6-6-6 6"/>
              </svg>
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
