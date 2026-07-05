/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Check, 
  ChevronDown, 
  ChevronUp, 
  Phone, 
  ShieldCheck, 
  HelpCircle,
  ArrowRight,
  Clock,
  Building,
  CheckCircle2,
  Wrench,
  Droplet
} from 'lucide-react';
import { motion } from 'motion/react';
import { LandingNichePreset } from '../types';
import TermoconLogo from './TermoconLogo';

interface LandingPageProps {
  preset: LandingNichePreset;
  whatsAppNumber: string;
  whatsAppMessage: string;
}

export default function LandingPage({ preset, whatsAppNumber, whatsAppMessage }: LandingPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Clean phone number for wa.me API
  const cleanPhone = whatsAppNumber.replace(/\D/g, '');
  const whatsAppLink = `https://wa.me/55${cleanPhone}?text=${encodeURIComponent(whatsAppMessage)}`;

  // Open WhatsApp immediately without redirect messages or delays
  const handleCtaClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open(whatsAppLink, '_blank', 'noopener,noreferrer');
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 selection:bg-[#0A051D] selection:text-[#00D2FC] font-sans overflow-x-hidden antialiased">

      {/* SECTION 1: HEADER (Clean, simple, highly prominent CTA) */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm" id="landing-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Brand */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 cursor-pointer hover:opacity-90 active:scale-[0.98] transition-all"
            title="Voltar ao início"
          >
            <TermoconLogo size={42} className="shrink-0" />
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-2xl tracking-tight text-[#0A051D] leading-none">
                Termocon
              </span>
              <span className="text-[9px] uppercase tracking-widest font-bold text-[#8B5CF6] font-mono mt-1">
                Climatização Profissional
              </span>
            </div>
          </div>

          {/* Contact Details & WhatsApp Button */}
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="hidden lg:flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#8B5CF6]" />
              <div className="text-right">
                <p className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold leading-none">
                  Atendimento Rápido
                </p>
                <p className="text-sm font-extrabold text-[#0A051D] font-mono mt-1 leading-none">
                  {whatsAppNumber}
                </p>
              </div>
            </div>

            <button
              onClick={handleCtaClick}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00D2FC] text-slate-950 hover:bg-[#33F3FF] text-xs sm:text-sm font-extrabold transition-all cursor-pointer shadow-md shadow-[#00D2FC]/20 hover:-translate-y-0.5 active:translate-y-0"
              id="header-cta-btn"
            >
              <Phone className="w-4 h-4 text-slate-950 shrink-0 fill-slate-950/20" />
              <span>Chamar no WhatsApp</span>
            </button>
          </div>

        </div>
      </header>
      <div className="h-20 w-full shrink-0" />

      {/* SECTION 2: HERO (Emotional copywriting selling RESULT) */}
      <section 
        className="relative pt-12 pb-16 md:py-24 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white" 
        id="landing-section-hero"
      >
        {/* Subtle blur highlights */}
        <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-[#8B5CF6]/5 blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-80 h-80 rounded-full bg-[#00D2FC]/5 blur-3xl pointer-events-none" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Solution and Copywriting */}
            <div className="lg:col-span-7 space-y-7 text-left">
              
              <div className="inline-flex">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#F5F3FF] text-[#8B5CF6] border border-[#DDD6FE] shadow-sm font-mono">
                  <CheckCircle2 className="w-4 h-4 text-[#00D2FC]" />
                  <span>Serviço Premium de Climatização</span>
                </span>
              </div>

              {/* Solução, Confiança e Profissionalismo */}
              <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-[#0A051D] tracking-tight leading-[1.15] max-w-2xl">
                Seu Ar-Condicionado Gelando Como Novo, <span className="text-[#8B5CF6]">Sem Sujeira</span> e Com <span className="text-[#00D2FC] bg-[#0A051D] px-2 py-0.5 rounded-lg inline-block">Garantia de Especialistas</span>
              </h1>

              {/* Subtítulo curto e direto explicando Instalação, Manutenção, Limpeza, Remoção e Reinstalação */}
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Atendemos rapidamente residências e empresas com profissionais qualificados em <strong className="text-[#0A051D]">Instalação</strong>, <strong className="text-[#0A051D]">Manutenção</strong>, <strong className="text-[#0A051D]">Limpeza</strong> e <strong className="text-[#0A051D]">Remoção e Reinstalação</strong> de ar-condicionado de todas as marcas.
              </p>

              {/* Fast Benefits Checklist */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 pt-1">
                {[
                  'Atendimento rápido e pontual',
                  'Profissionais qualificados',
                  'Atendimento residencial e comercial',
                  'Orçamento sem compromisso'
                ].map((benefit, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-slate-700 text-sm sm:text-base">
                    <div className="w-5.5 h-5.5 rounded-full bg-[#E2F8FF] border border-[#B3F4FF] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-[#00D2FC] stroke-[3]" />
                    </div>
                    <span className="font-semibold">{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* Massive CTA Section */}
              <div className="pt-4 space-y-3">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <button
                    onClick={handleCtaClick}
                    className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3.5 px-10 py-5 rounded-2xl bg-[#00D2FC] text-slate-950 hover:bg-[#33F3FF] font-black text-lg shadow-xl shadow-[#00D2FC]/30 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer border border-[#00D2FC]/10"
                    id="hero-main-cta-btn"
                  >
                    <Phone className="w-5.5 h-5.5 text-slate-950 fill-slate-950/20 shrink-0" />
                    <span>Falar no WhatsApp e Solicitar Orçamento</span>
                    <ArrowRight className="w-5 h-5 text-[#8B5CF6] transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
                
                {/* Microcopy */}
                <p className="text-xs sm:text-sm text-slate-500 font-medium pl-1">
                  Resposta rápida pelo WhatsApp durante o horário de atendimento.
                </p>
              </div>

            </div>

            {/* Right Column Contextual Photo */}
            <div className="lg:col-span-5 relative" id="hero-image-panel">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-4 bg-gradient-to-tr from-[#8B5CF6]/15 to-[#00D2FC]/15 rounded-3xl blur-xl opacity-50 pointer-events-none" />
                
                <div className="relative bg-white p-3.5 rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600" 
                    alt="Técnico de ar-condicionado qualificado trabalhando"
                    className="w-full h-[300px] sm:h-[380px] object-cover rounded-2xl"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Trust badge overlay */}
                  <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-xl border border-slate-100 shadow-lg flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#E2F8FF] text-[#00D2FC] flex items-center justify-center shrink-0 border border-[#B3F4FF]">
                      <ShieldCheck className="w-6 h-6 stroke-[2]" />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold text-[#0A051D]">Serviço Limpo e Seguro</p>
                      <p className="text-[10.5px] text-slate-500 mt-0.5 leading-tight font-medium">Executado conforme normas dos fabricantes, sem sujeira no seu ambiente.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: SERVIÇOS + BENEFÍCIOS (Single cohesive section) */}
      <section 
        className="py-16 md:py-24 bg-slate-50 border-t border-b border-slate-100" 
        id="landing-section-services-benefits"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Title */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest uppercase text-[#8B5CF6] font-mono block mb-2">
              Nossos Serviços
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#0A051D] tracking-tight">
              O Que Fazemos Por Você
            </h2>
            <p className="text-slate-600 mt-2 text-sm sm:text-base">
              Soluções completas e diretas para resolver qualquer necessidade do seu ar-condicionado.
            </p>
          </div>

          {/* Cards: Exactly 4 services with exact specifications */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16" id="services-cards-container">
            
            {/* 1. Instalação */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:border-[#00D2FC]/40 hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-11 h-11 rounded-xl bg-cyan-50 text-[#00D2FC] flex items-center justify-center">
                  <Wrench className="w-6 h-6 stroke-[2]" />
                </div>
                <h3 className="font-display font-extrabold text-lg text-[#0A051D]">
                  Instalação Profissional
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Garante que seu aparelho novo funcione com máxima eficiência, sem riscos de vazamento ou perda da garantia do fabricante.
                </p>
              </div>
            </div>

            {/* 2. Manutenção */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:border-[#8B5CF6]/30 hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-11 h-11 rounded-xl bg-[#F5F3FF] text-[#8B5CF6] flex items-center justify-center">
                  <Clock className="w-6 h-6 stroke-[2]" />
                </div>
                <h3 className="font-display font-extrabold text-lg text-[#0A051D]">
                  Manutenção Ágil
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Resolve problemas de aparelhos que não gelam ou apresentam ruídos, evitando o aumento na conta de energia.
                </p>
              </div>
            </div>

            {/* 3. Limpeza */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:border-[#00D2FC]/30 hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-11 h-11 rounded-xl bg-cyan-50 text-[#00D2FC] flex items-center justify-center">
                  <Droplet className="w-6 h-6 stroke-[2]" />
                </div>
                <h3 className="font-display font-extrabold text-lg text-[#0A051D]">
                  Limpeza e Higienização
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Elimina fungos, bactérias e o mau cheiro do aparelho, devolvendo um ar puro para proteger a saúde da sua família.
                </p>
              </div>
            </div>

            {/* 4. Remoção e Reinstalação */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:border-[#8B5CF6]/30 hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-11 h-11 rounded-xl bg-[#F5F3FF] text-[#8B5CF6] flex items-center justify-center">
                  <Building className="w-6 h-6 stroke-[2]" />
                </div>
                <h3 className="font-display font-extrabold text-lg text-[#0A051D]">
                  Remoção e Reinstalação
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Permite mudar o aparelho de endereço ou cômodo de forma segura e sem perder o gás refrigerante.
                </p>
              </div>
            </div>

          </div>

          {/* Benefícios: Selos Visuais e Escaneáveis */}
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-100">
            <div className="text-center mb-10">
              <h3 className="font-display font-black text-xl sm:text-2xl text-[#0A051D]">
                Por que escolher a Termocon?
              </h3>
              <p className="text-slate-500 text-sm mt-1">Benefícios focados em garantir a sua total tranquilidade.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto" id="benefits-cards-container">
              {[
                'Atendimento Rápido',
                'Profissionais Qualificados',
                'Serviço Limpo e Organizado',
                'Residencial e Comercial',
                'Equipamentos Adequados',
                'Orçamento sem Compromisso'
              ].map((title, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100/50 hover:bg-slate-100/30 transition-all">
                  <div className="w-8 h-8 rounded-full bg-[#E2F8FF] border border-[#B3F4FF] flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-[#00D2FC] stroke-[3]" />
                  </div>
                  <span className="font-bold text-slate-800 text-sm md:text-base leading-tight">{title}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 4: EQUIPE + FAQ + CTA FINAL (Single cohesive section) */}
      <section 
        className="relative py-16 md:py-24 bg-white" 
        id="landing-section-team-faq-cta"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
            
            {/* Left Column: Focused on Picture Authority and Less Text */}
            <div className="lg:col-span-5 space-y-6" id="team-presentation-card">
              <div>
                <span className="text-xs font-bold tracking-widest uppercase text-[#8B5CF6] font-mono block mb-2">
                  Confiança e Autoridade
                </span>
                <h2 className="font-display font-black text-2xl sm:text-3xl text-[#0A051D] tracking-tight">
                  Serviço Técnico de Confiança
                </h2>
                <p className="text-slate-500 text-sm mt-1">
                  Nossos técnicos são totalmente qualificados, identificados e focados em entregar excelência rápida e limpa.
                </p>
              </div>

              {/* Large, high-emphasis Photography Frame */}
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-100">
                <img 
                  src="https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=500" 
                  alt="Carlos Augusto de Souza, Diretor Técnico"
                  className="w-full h-[320px] object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A051D]/90 via-[#0A051D]/40 to-transparent p-5 text-white">
                  <p className="text-base font-extrabold font-display">Carlos Augusto de Souza</p>
                  <p className="text-[11px] font-bold text-[#00D2FC] uppercase tracking-wider font-mono mt-0.5">Diretor Técnico Termocon</p>
                  <p className="text-[12px] text-slate-200 mt-2 italic font-medium leading-relaxed">
                    "Garantimos um serviço extremamente técnico, rápido e sem qualquer sujeira no seu ambiente."
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: FAQ */}
            <div className="lg:col-span-7 space-y-6" id="faq-accordion-container">
              <div>
                <span className="text-xs font-bold tracking-widest uppercase text-slate-400 font-mono block mb-2">
                  Dúvidas Frequentes
                </span>
                <h2 className="font-display font-black text-2xl text-[#0A051D] tracking-tight">
                  Perguntas Respondidas
                </h2>
              </div>

              {/* FAQ Accordion list */}
              <div className="space-y-3.5">
                {[
                  {
                    question: 'Vocês fazem orçamento?',
                    answer: 'Sim! O orçamento prévio é 100% gratuito e enviado rapidamente pelo WhatsApp.'
                  },
                  {
                    question: 'Atendem residências?',
                    answer: 'Atendemos casas, sobrados e apartamentos de todos os padrões com total cuidado com seu ambiente.'
                  },
                  {
                    question: 'Atendem empresas?',
                    answer: 'Sim, prestamos serviços para escritórios, comércios, clínicas e empresas com emissão de nota fiscal.'
                  },
                  {
                    question: 'Como funciona a remoção e reinstalação?',
                    answer: 'Desinstalamos de forma segura recolhendo todo o gás original para reinstalar no novo endereço sem perdas.'
                  },
                  {
                    question: 'O transporte está incluso?',
                    answer: 'Não. Realizamos todo o procedimento técnico, mas o transporte físico do aparelho é responsabilidade do cliente.'
                  },
                  {
                    question: 'Quanto tempo demora uma instalação?',
                    answer: 'Uma instalação padrão leva de 2 a 4 horas, dependendo da complexidade do local.'
                  }
                ].map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div 
                      key={idx} 
                      className={`rounded-xl border transition-all ${
                        isOpen 
                          ? 'border-[#00D2FC]/30 bg-[#F4F7FB]/40' 
                          : 'border-slate-100 bg-white hover:border-slate-200'
                      }`}
                    >
                      <button
                        onClick={() => toggleFaq(idx)}
                        className="w-full text-left px-5 py-4 flex justify-between items-center gap-4 cursor-pointer"
                        id={`faq-btn-${idx}`}
                      >
                        <span className="font-bold text-slate-800 text-sm sm:text-base font-display flex items-center gap-2">
                          <HelpCircle size={16} className="text-slate-400 shrink-0" />
                          {faq.question}
                        </span>
                        <div className={`w-6 h-6 rounded flex items-center justify-center shrink-0 ${isOpen ? 'bg-[#00D2FC]/20 text-slate-900' : 'bg-slate-50 text-slate-400'}`}>
                          {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-4 pt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100/40 font-medium">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* FINAL CTA BLOCK */}
          <div className="relative overflow-hidden rounded-3xl" id="final-cta-block">
            {/* Deep Space Purple backdrop */}
            <div className="absolute inset-0 bg-[#0A051D]" />
            <div className="absolute inset-0 bg-radial-gradient from-[#8B5CF6]/20 via-transparent to-transparent pointer-events-none" />
            
            <div className="relative z-10 px-6 py-14 md:p-16 text-center max-w-3xl mx-auto space-y-6">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full text-[10px] font-bold text-[#00D2FC] uppercase tracking-widest font-mono bg-[#0A051D] border border-[#00D2FC]/30">
                Atendimento Técnico Direto
              </span>
              
              <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight leading-tight">
                Garante o Melhor Conforto e Funcionamento do Seu Ar Hoje!
              </h2>
              
              <p className="text-slate-300 text-sm sm:text-base font-medium max-w-xl mx-auto">
                Clique no botão abaixo para iniciar uma conversa rápida no WhatsApp e agendar ou solicitar seu orçamento sem custos.
              </p>

              <div className="pt-4">
                <button
                  onClick={handleCtaClick}
                  className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3.5 px-10 py-5 rounded-2xl bg-[#00D2FC] text-slate-950 hover:bg-[#33F3FF] font-black text-base sm:text-lg shadow-2xl shadow-[#00D2FC]/20 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer border border-[#00D2FC]/20"
                  id="final-cta-btn"
                >
                  <Phone className="w-5.5 h-5.5 text-slate-950 shrink-0 fill-current" />
                  <span>Solicitar Orçamento pelo WhatsApp</span>
                  <ArrowRight className="w-5 h-5 text-[#8B5CF6] transition-transform group-hover:translate-x-1" />
                </button>
              </div>

              {/* Stress-reducing microcopy */}
              <p className="text-xs text-slate-400 font-medium">
                Nossa equipe responderá o mais rápido possível.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0A051D] border-t border-[#120E2E] text-slate-400 py-12 text-xs text-center" id="landing-footer">
        <div className="max-w-7xl mx-auto px-4 space-y-4">
          <div className="flex items-center justify-center gap-2 font-medium text-white">
            <TermoconLogo size={22} className="opacity-90" />
            <span className="font-display font-bold text-sm tracking-wide">Termocon Climatização</span>
          </div>
          
          <p className="text-[11px] text-slate-400 max-w-2xl mx-auto leading-relaxed">
            © 2026 Termocon. Todos os direitos reservados. Serviços prestados com ética, compromisso técnico e organização.
          </p>
          <p className="max-w-xl mx-auto text-[9.5px] text-slate-600 leading-relaxed">
            Esta página possui fins de simulação e conversão. Todas as marcas comerciais citadas pertencem aos seus respectivos fabricantes e proprietários oficiais.
          </p>
        </div>
      </footer>

      {/* FLOATING ROUND WHATSAPP BUTTON */}
      <motion.button
        onClick={handleCtaClick}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#00D2FC] text-slate-950 hover:bg-[#33F3FF] shadow-2xl shadow-[#00D2FC]/40 cursor-pointer border border-[#00D2FC]/20"
        title="Falar no WhatsApp"
        aria-label="Falar no WhatsApp"
        id="floating-round-wa-btn"
      >
        <div className="absolute inset-0 rounded-full bg-[#00D2FC] animate-ping opacity-25" />
        <Phone className="w-6 h-6 text-slate-950 fill-current relative z-10" />
      </motion.button>

    </div>
  );
}
