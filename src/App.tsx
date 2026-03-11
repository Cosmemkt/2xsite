/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Menu, X, MessageCircle, TrendingUp, Users, Target, 
  CheckCircle2, ChevronRight, BarChart3, Megaphone, 
  Briefcase, Mail, Instagram, ArrowRight
} from 'lucide-react';

const WHATSAPP_LINK = `https://wa.me/554891844173?text=Vim%20pelo%20site%20da%202x%20e%20gostaria%20de%20receber%20mais%20informa%C3%A7%C3%B5es.`;

const FadeIn = ({ children, delay = 0, direction = 'up' }: { children: React.ReactNode, delay?: number, direction?: 'up' | 'left' | 'right' }) => {
  const variants = {
    hidden: { 
      opacity: 0, 
      y: direction === 'up' ? 40 : 0,
      x: direction === 'left' ? 40 : direction === 'right' ? -40 : 0
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      x: 0,
      transition: { duration: 0.6, delay, ease: "easeOut" } 
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'O que fazemos', href: '#solucoes' },
    { name: 'Nossa Equipe', href: '#equipe' },
    { name: 'Clientes', href: '#clientes' },
  ];

  return (
    <div className="min-h-screen bg-brand-dark selection:bg-brand-orange selection:text-white">
      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-brand-darker/90 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center">
            <img 
              src="https://lh3.googleusercontent.com/d/1EJtO9YB9XnAQFRsmoA3w65PUXHfHCSbu" 
              alt="2x Aceleração de Negócios" 
              className="h-10 sm:h-12 w-auto"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-blue hover:bg-blue-600 text-white px-6 py-2.5 rounded-full font-medium transition-all transform hover:scale-105 shadow-lg shadow-blue-500/20"
            >
              Falar com Especialista
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-300 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 right-0 bg-brand-darker border-t border-white/10 p-4 md:hidden flex flex-col gap-4 shadow-2xl"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-base font-medium text-gray-300 hover:text-white p-2 rounded-lg hover:bg-white/5"
              >
                {link.name}
              </a>
            ))}
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-blue text-center text-white px-6 py-3 rounded-lg font-medium mt-2"
            >
              Falar com Especialista
            </a>
          </motion.div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section id="inicio" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/40 via-brand-dark to-brand-dark -z-10"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="max-w-2xl">
                <FadeIn>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-brand-orange text-sm font-medium mb-6">
                    <TrendingUp size={16} />
                    <span>Performance & Vendas</span>
                  </div>
                </FadeIn>
                <FadeIn delay={0.1}>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                    Aceleramos o seu crescimento com <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-yellow-500">previsibilidade</span> de vendas.
                  </h1>
                </FadeIn>
                <FadeIn delay={0.2}>
                  <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                    Integramos tráfego qualificado, processos comerciais sólidos e comunicação estratégica para transformar leads em clientes reais.
                  </p>
                </FadeIn>
                <FadeIn delay={0.3}>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <a 
                      href={WHATSAPP_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-brand-orange hover:bg-brand-orange-hover text-white px-8 py-4 rounded-full font-semibold text-lg transition-all transform hover:scale-105 shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2"
                    >
                      Quero acelerar meu negócio
                      <ArrowRight size={20} />
                    </a>
                  </div>
                </FadeIn>
              </div>
              <div className="relative hidden lg:block">
                <FadeIn delay={0.4} direction="left">
                  <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-brand-card p-2">
                    <img 
                      src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000" 
                      alt="Dashboard de crescimento" 
                      className="rounded-xl w-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500"
                    />
                    {/* Floating elements */}
                    <motion.div 
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute -bottom-6 -left-6 bg-brand-darker p-4 rounded-xl border border-white/10 shadow-xl flex items-center gap-4"
                    >
                      <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center text-green-500">
                        <TrendingUp size={24} />
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Conversão</p>
                        <p className="text-xl font-bold">+142%</p>
                      </div>
                    </motion.div>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* Soluções (3 Pilares) */}
        <section id="solucoes" className="py-24 bg-brand-darker">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <FadeIn>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">O Método 2x: Marketing e Vendas em total sintonia.</h2>
                <p className="text-gray-400 text-lg">Nossa abordagem integrada garante que nenhum lead seja desperdiçado e que seu investimento traga retorno real.</p>
              </FadeIn>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Target className="w-8 h-8 text-brand-blue" />,
                  title: "Tráfego Pago (Google e Meta)",
                  desc: "Captamos leads qualificados onde seu cliente está, otimizando seu investimento para o máximo de retorno."
                },
                {
                  icon: <Briefcase className="w-8 h-8 text-brand-orange" />,
                  title: "Assessoria Comercial",
                  desc: "Implementamos processos e treinamentos para que sua equipe converta mais oportunidades em contratos assinados."
                },
                {
                  icon: <Megaphone className="w-8 h-8 text-purple-500" />,
                  title: "Comunicação Estratégica",
                  desc: "Criação de vídeos e imagens orientados ao funil de vendas, gerando desejo e autoridade para sua marca."
                }
              ].map((item, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="bg-brand-card border border-white/5 rounded-2xl p-8 h-full hover:border-white/10 transition-colors group">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Sobre */}
        <section className="py-24 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <FadeIn direction="right">
                <div className="relative">
                  <div className="aspect-square rounded-full bg-brand-blue/10 absolute -inset-4 blur-3xl"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" 
                    alt="Equipe trabalhando" 
                    className="rounded-2xl relative z-10 border border-white/10 shadow-2xl"
                  />
                </div>
              </FadeIn>
              <div>
                <FadeIn>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">Muito além de uma agência, seu braço direito em performance.</h2>
                  <div className="space-y-4 text-gray-300 text-lg mb-8">
                    <p>
                      A 2x Aceleração de Negócios nasceu para resolver o maior problema das empresas modernas: a falta de integração entre o marketing e o comercial.
                    </p>
                    <p>
                      Nossa missão é acelerar o crescimento de pequenas e médias empresas através de estratégias baseadas em dados, transparência e execução de alto nível.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {['Resultado', 'Inovação', 'Parceria', 'Transparência', 'Execução'].map((valor, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="text-brand-orange w-5 h-5" />
                        <span className="font-medium">{valor}</span>
                      </div>
                    ))}
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* Equipe */}
        <section id="equipe" className="py-24 bg-brand-darker">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <FadeIn>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Especialistas que jogam o seu jogo.</h2>
                <p className="text-gray-400 text-lg">Uma equipe sênior dedicada a fazer o seu negócio crescer.</p>
              </FadeIn>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "Morgana Oliveira",
                  role: "Especialista em Marketing e Performance Comercial",
                  desc: "Com atuação consultiva, Morgana alinha marketing, atendimento e vendas para acelerar resultados comerciais. Desenvolve estratégias focadas no fundo do funil, conduz treinamentos e orienta ações baseadas em dados e comportamento do consumidor. Sua principal entrega é transformar investimento em mídia em oportunidades reais de venda.",
                  image: "https://lh3.googleusercontent.com/d/1qO-7ksEDUl29TXygc9zMSoYYFNATC6w1"
                },
                {
                  name: "Lucas Ramos",
                  role: "Especialista em Tráfego Pago e Produção Visual",
                  desc: "Lucas combina performance e criatividade para entregar anúncios que realmente vendem. Responsável pela gestão de tráfego nas principais plataformas (Google e Meta), criando campanhas altamente segmentadas e otimizadas.",
                  image: "https://lh3.googleusercontent.com/d/1BN_nq0yUtY52vQ5tHZo1RyYezGljM2XZ"
                },
                {
                  name: "Cosme Araújo",
                  role: "Especialista em Prospecção e Estratégias Comerciais",
                  desc: "Cosme é responsável pela geração de oportunidades e consultoria comercial. Com visão analítica de negócios, desenvolve estratégias comerciais que geram previsibilidade em vendas e estrutura processos de prospecção ativa e passiva.",
                  image: "https://lh3.googleusercontent.com/d/1W7S0AafJ3qKDllcF5IcWFCjIQwB9J5Tg"
                }
              ].map((member, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="bg-brand-card border border-white/5 rounded-2xl p-8 h-full flex flex-col items-center text-center">
                    <div className="w-24 h-24 mb-6 relative">
                      <div className="absolute inset-0 bg-brand-orange rounded-full blur-md opacity-50"></div>
                      <img 
                        src={member.image} 
                        alt={member.name} 
                        className="w-full h-full object-cover rounded-full relative z-10 border-2 border-brand-orange"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                    <p className="text-brand-orange text-sm font-medium mb-4">{member.role}</p>
                    <p className="text-gray-400 text-sm leading-relaxed flex-grow">{member.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Metodologia */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <FadeIn>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Como chegamos ao seu resultado</h2>
                <p className="text-gray-400 text-lg">Um processo claro, validado e focado em conversão.</p>
              </FadeIn>
            </div>

            <div className="relative">
              {/* Line connecting steps */}
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-white/10 -translate-y-1/2 z-0"></div>
              
              <div className="grid md:grid-cols-4 gap-8 relative z-10">
                {[
                  { step: "01", title: "Diagnóstico", desc: "Entendemos sua maturidade e gargalos." },
                  { step: "02", title: "Captação", desc: "Ativamos fontes de leads qualificados." },
                  { step: "03", title: "Processos", desc: "Estruturamos seu comercial para não perder vendas." },
                  { step: "04", title: "Acompanhamento", desc: "Gestão contínua baseada em KPIs e performance." }
                ].map((item, i) => (
                  <FadeIn key={i} delay={i * 0.1}>
                    <div className="bg-brand-darker border border-white/10 rounded-2xl p-6 relative text-center md:text-left">
                      <div className="w-12 h-12 bg-brand-blue rounded-full flex items-center justify-center font-bold text-lg mb-4 mx-auto md:mx-0 shadow-lg shadow-blue-500/20">
                        {item.step}
                      </div>
                      <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Clientes (Prova Social) */}
        <section id="clientes" className="py-24 bg-brand-darker">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <FadeIn>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Clientes e parceiros que confiam em nossas metodologias.</h2>
              </FadeIn>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
              <FadeIn delay={0.1}>
                <div>
                  <h3 className="text-xl font-bold mb-6 text-brand-orange border-b border-white/10 pb-2">Varejo</h3>
                  <ul className="grid grid-cols-2 gap-3 text-gray-400">
                    {['Evomax', 'JM Imóveis', 'Elite Iphone', 'Central do Iphone', 'B7 Iphone', 'Simon Store', 'G Store', 'CM Imports', 'Simpet', 'GL App Works', 'Cia do Carro'].map(client => (
                      <li key={client} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-blue"></div>
                        {client}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
              
              <FadeIn delay={0.2}>
                <div>
                  <h3 className="text-xl font-bold mb-6 text-brand-orange border-b border-white/10 pb-2">Imobiliária</h3>
                  <ul className="grid grid-cols-1 gap-3 text-gray-400">
                    {['Dubettu', 'Bilcom', 'Gil Fonseca Imobiliaria', 'Divine Imóveis', 'Amazon Farm'].map(client => (
                      <li key={client} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-blue"></div>
                        {client}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>

              <FadeIn delay={0.3}>
                <div>
                  <h3 className="text-xl font-bold mb-6 text-brand-orange border-b border-white/10 pb-2">Proteção Veicular</h3>
                  <ul className="grid grid-cols-1 gap-3 text-gray-400">
                    {['Supra', 'Aproc', 'Top Sul', 'Smartt'].map(client => (
                      <li key={client} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-blue"></div>
                        {client}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-blue/10"></div>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Pronto para acelerar suas vendas?</h2>
              <p className="text-xl text-gray-300 mb-10">Fale com um de nossos especialistas e descubra como o Método 2x pode transformar o seu negócio.</p>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-brand-orange hover:bg-brand-orange-hover text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-xl shadow-orange-500/20"
              >
                <MessageCircle size={24} />
                Falar com Especialista Agora
              </a>
            </FadeIn>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#050a12] pt-16 pb-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center mb-6">
                <img 
                  src="https://lh3.googleusercontent.com/d/1EJtO9YB9XnAQFRsmoA3w65PUXHfHCSbu" 
                  alt="2x Aceleração de Negócios" 
                  className="h-10 sm:h-12 w-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Focados em crescimento previsível. Integramos marketing e vendas para gerar resultados reais para sua empresa.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-6">Links Rápidos</h4>
              <ul className="space-y-3">
                {navLinks.map(link => (
                  <li key={link.name}>
                    <a href={link.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">Contato</h4>
              <ul className="space-y-4">
                <li>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-400 hover:text-white text-sm transition-colors">
                    <MessageCircle size={18} />
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href="mailto:contato@2xaceleracao.com.br" className="flex items-center gap-3 text-gray-400 hover:text-white text-sm transition-colors">
                    <Mail size={18} />
                    contato@2xaceleracao.com.br
                  </a>
                </li>
                <li>
                  <a href="#" className="flex items-center gap-3 text-gray-400 hover:text-white text-sm transition-colors">
                    <Instagram size={18} />
                    @2xaceleracao
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <p>&copy; {new Date().getFullYear()} 2x Aceleração de Negócios. Todos os direitos reservados.</p>
            <div className="flex gap-4">
              <span>CNPJ: 00.000.000/0000-00</span>
              <a href="#" className="hover:text-gray-300">Política de Privacidade</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/30 transition-transform transform hover:scale-110 hover:-translate-y-1"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}
