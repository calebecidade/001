/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  MapPin, 
  Users, 
  MessageSquare, 
  Lightbulb, 
  Mic2, 
  ArrowRight, 
  Menu, 
  X, 
  ChevronRight,
  Car,
  ShieldCheck,
  Clock,
  Globe,
  Zap,
  Cpu
} from 'lucide-react';

const COLORS = {
  primary: '#0056b3',
  secondary: '#ffcc00',
  accent: '#00d4ff',
  white: '#ffffff',
  light: '#f0f7ff',
};

const GlassButton = ({ children, className = "", primary = false, ...props }: any) => (
  <motion.button
    whileHover={{ scale: 1.02, translateY: -2 }}
    whileTap={{ scale: 0.98 }}
    className={`
      relative overflow-hidden px-8 py-4 rounded-2xl font-bold uppercase tracking-widest transition-all
      backdrop-blur-xl border border-white/30 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]
      ${primary 
        ? 'bg-[#ffcc00]/60 text-[#0056b3] border-[#ffcc00]/50' 
        : 'bg-white/10 text-white hover:bg-white/20'}
      ${className}
    `}
    {...props}
  >
    {/* Glass Shine Effect */}
    <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
    
    <div className="relative z-10 flex items-center justify-center gap-2 drop-shadow-sm">
      {children}
    </div>
    
    {/* Animated Shine on Hover */}
    <motion.div 
      initial={{ x: '-100%' }}
      whileHover={{ x: '100%' }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 pointer-events-none"
    />
  </motion.button>
);

const Nav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'O Evento', href: '#sobre' },
    { name: 'Programação', href: '#programacao' },
    { name: 'Local', href: '#local' },
    { name: 'Inscrição', href: '#inscricao' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-[#0056b3]/90 backdrop-blur-xl border-b border-white/10 py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <img 
              src="/imagens/LOGO CAMPANHA SEM FUNDO.png" 
              alt="Logo Congresso" 
              className="h-10 md:h-12 w-auto object-contain"
            />
            <div className="hidden lg:block">
              <div className="font-black text-xl tracking-tighter text-white leading-none">
                CONGRESSO<span className="text-[#ffcc00]">NACIONAL</span>
              </div>
              <div className="text-[8px] tracking-[0.3em] font-bold opacity-70 uppercase">De Trânsito • Feira de Santana</div>
            </div>
          </motion.div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-xs font-bold uppercase tracking-widest text-white/80 hover:text-[#ffcc00] transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#ffcc00] transition-all group-hover:w-full" />
            </a>
          ))}
          <GlassButton primary className="!py-2.5 !px-6 !text-xs">
            Inscreva-se
          </GlassButton>
        </div>

        <button 
          className="md:hidden text-white p-2 bg-white/10 rounded-lg backdrop-blur-md"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-[#0056b3] border-b border-white/10 md:hidden overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-white font-bold text-lg py-2 border-b border-white/5"
                >
                  {link.name}
                </a>
              ))}
              <GlassButton primary className="w-full mt-4">
                INSCREVA-SE AGORA
              </GlassButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0056b3] pt-24 md:pt-32">
      {/* Tech Grid Background */}
      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:40px_40px]" />
      
      {/* Clean Background with subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0056b3] via-[#004494] to-[#0056b3]" />

      {/* Floating Tech Elements */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-10 w-64 h-64 bg-gradient-to-br from-[#ffcc00]/10 to-transparent rounded-full blur-3xl"
      />
      <motion.div 
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 left-10 w-96 h-96 bg-gradient-to-tr from-[#00d4ff]/10 to-transparent rounded-full blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.img 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            src="/imagens/LOGO CAMPANHA SEM FUNDO.png" 
            alt="Logo Congresso Nacional de Trânsito" 
            className="h-32 md:h-56 mx-auto mb-12 drop-shadow-[0_0_40px_rgba(255,204,0,0.3)]"
          />
          
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 text-[#ffcc00] font-bold text-sm mb-12 tracking-widest uppercase shadow-lg">
            <Zap size={16} /> 13 e 14 de Maio • Centro de Convenções
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black leading-tight tracking-tighter mb-12 uppercase text-white">
            O TRÂNSITO MUDA <br />
            <span className="text-[#ffcc00] drop-shadow-[0_0_30px_rgba(255,204,0,0.5)]">QUANDO VOCÊ MUDA</span>
          </h1>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-12">
            <GlassButton 
              primary 
              className="w-full sm:w-auto !px-16 !py-6 !text-xl shadow-2xl"
              onClick={() => window.open('https://www.sympla.com.br', '_blank')}
            >
              Garantir minha vaga (Grátis)
              <ArrowRight className="ml-2" />
            </GlassButton>
            <GlassButton 
              className="w-full sm:w-auto !px-16 !py-6 !text-xl"
              onClick={() => document.getElementById('programacao')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Ver Programação
            </GlassButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const HighlightsBar = () => {
  return (
    <div className="bg-[#f0f7ff] py-16 border-b border-gray-100 relative z-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between items-center gap-12">
        {[
          { icon: <Users size={32} />, title: "Palestrantes", text: "Renomados nacionalmente" },
          { icon: <Globe size={32} />, title: "Referência", text: "O maior evento do setor" },
          { icon: <Cpu size={32} />, title: "Inovação", text: "Tecnologia de ponta" },
        ].map((item, i) => (
          <motion.div 
            key={i} 
            whileHover={{ y: -5 }}
            className="flex items-center gap-6 group"
          >
            <div className="w-20 h-20 rounded-3xl bg-white flex items-center justify-center text-[#0056b3] shadow-xl shadow-blue-900/5 group-hover:bg-[#ffcc00] group-hover:text-[#0056b3] transition-all duration-500">
              {item.icon}
            </div>
            <div>
              <p className="font-black text-[#0056b3] uppercase tracking-tighter text-xl leading-none mb-1">{item.title}</p>
              <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest opacity-60">{item.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const FullOpacityImage = () => {
  return (
    <section className="relative w-full h-[60vh] md:h-screen overflow-hidden">
      <img 
        src="/imagens/Use_the_image_4k_202602191503.jpeg" 
        alt="3D City View" 
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0056b3] via-transparent to-transparent opacity-60" />
      <div className="absolute bottom-20 left-0 w-full">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-white/10 backdrop-blur-xl p-12 rounded-[3rem] border border-white/20 inline-block max-w-2xl"
          >
            <h2 className="text-4xl md:text-6xl font-black text-white uppercase leading-none mb-6">
              TECNOLOGIA <br />
              <span className="text-[#ffcc00]">EM MOVIMENTO</span>
            </h2>
            <p className="text-white/80 text-xl font-medium leading-relaxed">
              Feira de Santana se transforma no epicentro da inovação em mobilidade urbana.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ProgrammingSection = () => {
  const activities = [
    { icon: <MessageSquare />, title: "Debates com especialistas", desc: "Discussões profundas sobre legislação e mobilidade urbana." },
    { icon: <Lightbulb />, title: "Experiências e boas práticas", desc: "Cases de sucesso de diversas prefeituras e órgãos de trânsito." },
    { icon: <Mic2 />, title: "Palestras", desc: "Keynotes com referências nacionais do setor." },
    { icon: <Users />, title: "Mesa redonda", desc: "Interatividade e troca direta de conhecimentos entre especialistas." },
    { icon: <Car />, title: "Painéis temáticos", desc: "Foco em tecnologia, educação e engenharia de tráfego." },
  ];

  return (
    <section id="programacao" className="py-32 bg-[#0056b3] relative overflow-hidden">
      {/* Tech Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 blur-[120px] rounded-full" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
          <div className="text-left">
            <h2 className="text-5xl md:text-8xl font-black text-white mb-6 uppercase leading-none">
              PROGRAMAÇÃO <br />
              <span className="text-[#ffcc00]">COMPLETA</span>
            </h2>
            <p className="text-white/60 max-w-xl text-xl leading-relaxed">
              Uma jornada tecnológica e educativa focada no futuro das nossas cidades.
            </p>
          </div>
          <div className="flex gap-6">
            <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#ffcc00] hover:text-[#0056b3] hover:border-[#ffcc00] transition-all cursor-pointer">
              <ChevronRight className="rotate-180" size={32} />
            </div>
            <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#ffcc00] hover:text-[#0056b3] hover:border-[#ffcc00] transition-all cursor-pointer">
              <ChevronRight size={32} />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-5 gap-6">
          {activities.map((activity, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -15, backgroundColor: 'rgba(255,255,255,0.1)' }}
              className="bg-white/5 backdrop-blur-md p-10 rounded-[2.5rem] border border-white/10 transition-all group"
            >
              <div className="w-16 h-16 bg-[#ffcc00] rounded-2xl flex items-center justify-center text-[#0056b3] mb-10 shadow-[0_0_30px_rgba(255,204,0,0.4)]">
                {activity.icon}
              </div>
              <h3 className="text-xl font-black text-white mb-6 uppercase tracking-tight leading-tight group-hover:text-[#ffcc00] transition-colors">
                {activity.title}
              </h3>
              <p className="text-white/50 text-base leading-relaxed">
                {activity.desc}
              </p>
              <div className="mt-10 pt-10 border-t border-white/10">
                <ArrowRight className="text-white/30 group-hover:text-[#ffcc00] group-hover:translate-x-3 transition-all" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CityShowcase = () => {
  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-[0_40px_80px_-15px_rgba(0,86,179,0.2)] relative z-10"
            >
              <img 
                src="/imagens/Use_the_image_4k_202602191451.jpeg" 
                alt="3D City Render" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0056b3]/60 to-transparent" />
              <div className="absolute bottom-12 left-12 text-white">
                <p className="text-sm font-black uppercase tracking-[0.3em] mb-3 text-[#ffcc00]">Feira de Santana</p>
                <h3 className="text-4xl font-black uppercase tracking-tighter">O Futuro é Agora</h3>
              </div>
            </motion.div>
            {/* Decorative Elements */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#ffcc00] rounded-full blur-[100px] opacity-20" />
            <div className="absolute -bottom-12 -left-12 w-72 h-72 bg-[#00d4ff] rounded-full blur-[120px] opacity-15" />
          </div>

          <div>
            <h2 className="text-6xl md:text-8xl font-black text-[#0056b3] mb-10 uppercase leading-[0.9] tracking-tighter">
              TECNOLOGIA <br />
              <span className="text-[#ffcc00]">A SERVIÇO</span> <br />
              DA VIDA
            </h2>
            <p className="text-2xl text-gray-600 mb-12 leading-relaxed font-medium uppercase">
              PARTICIPE DE UM ESPAÇO DE DIÁLOGO, ATUALIZAÇÃO TÉCNICA E TROCA DE EXPERIÊNCIAS COM PALESTRANTES RENOMADOS NACIONALMENTE.
            </p>
            
            <div className="space-y-8">
              {[
                { title: "Mobilidade 4.0", desc: "Integração total de sistemas urbanos." },
                { title: "Segurança Inteligente", desc: "IA aplicada à prevenção de acidentes." },
                { title: "Educação Digital", desc: "Novas formas de conscientização viária." },
              ].map((item, i) => (
                <div key={i} className="flex gap-6 items-start p-8 rounded-3xl bg-[#f0f7ff] border border-[#0056b3]/5 hover:border-[#ffcc00]/40 transition-all shadow-sm">
                  <div className="w-14 h-14 rounded-2xl bg-[#0056b3] flex items-center justify-center text-white shrink-0 shadow-lg shadow-[#0056b3]/20">
                    <Zap size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-[#0056b3] uppercase tracking-tight mb-2">{item.title}</h4>
                    <p className="text-gray-500 text-lg leading-snug">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Partners = () => {
  return (
    <section className="py-24 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-xs font-black uppercase tracking-[0.5em] text-gray-400 mb-16">Realização e Apoio</p>
        <div className="flex flex-wrap justify-center items-center gap-16 md:gap-32 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
          <div className="flex flex-col items-center gap-4">
            <div className="w-32 h-16 bg-gray-100 rounded-xl" />
            <span className="text-[10px] font-black tracking-widest uppercase">FEIRA PREFEITURA</span>
          </div>
          <div className="flex flex-col items-center gap-4">
            <div className="w-32 h-16 bg-gray-100 rounded-xl" />
            <span className="text-[10px] font-black tracking-widest uppercase">SMT TRANSITO</span>
          </div>
          <div className="flex flex-col items-center gap-4">
            <div className="w-32 h-16 bg-gray-100 rounded-xl" />
            <span className="text-[10px] font-black tracking-widest uppercase">CONSELHO NACIONAL</span>
          </div>
          <div className="flex flex-col items-center gap-4">
            <div className="w-32 h-16 bg-gray-100 rounded-xl" />
            <span className="text-[10px] font-black tracking-widest uppercase">MINISTERIO TRANSPORTES</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#0056b3] py-24 text-white relative overflow-hidden">
      {/* Tech Background */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:30px_30px]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-20 mb-24">
          <div className="col-span-2">
            <div className="flex items-center gap-6 mb-10">
              <img 
                src="/imagens/LOGO CAMPANHA SEM FUNDO.png" 
                alt="Logo Congresso" 
                className="h-16 w-auto object-contain brightness-0 invert"
              />
              <div className="font-black text-5xl tracking-tighter">
                CONGRESSO<span className="text-[#ffcc00]">NACIONAL</span>
              </div>
            </div>
            <p className="text-white/60 max-w-md text-xl leading-relaxed font-medium">
              Transformando o trânsito através do diálogo, tecnologia e conscientização. Feira de Santana, Bahia.
            </p>
          </div>
          
          <div>
            <h4 className="font-black uppercase tracking-[0.3em] text-[#ffcc00] mb-10 text-sm">Navegação</h4>
            <ul className="space-y-6 text-white/70 font-bold text-lg">
              <li><a href="#sobre" className="hover:text-white transition-colors">O Evento</a></li>
              <li><a href="#programacao" className="hover:text-white transition-colors">Programação</a></li>
              <li><a href="#local" className="hover:text-white transition-colors">Localização</a></li>
              <li><a href="#inscricao" className="hover:text-white transition-colors">Inscrições</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black uppercase tracking-[0.3em] text-[#ffcc00] mb-10 text-sm">Contato</h4>
            <ul className="space-y-6 text-white/70 font-bold text-lg">
              <li>contato@congressotransito.com.br</li>
              <li>(75) 3602-1234</li>
              <li>Feira de Santana - BA</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8 text-white/40 text-[10px] font-black uppercase tracking-[0.4em]">
          <p>© 2024 Congresso Nacional de Trânsito. All rights reserved.</p>
          <div className="flex gap-12">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="bg-white selection:bg-[#ffcc00] selection:text-[#0056b3]">
      <Nav />
      <main>
        <Hero />
        
        <HighlightsBar />

        <FullOpacityImage />

        <section id="sobre" className="relative">
          <CityShowcase />
        </section>

        <ProgrammingSection />

        <section id="local">
          <div className="py-32 bg-white">
            <div className="max-w-7xl mx-auto px-6">
              <div className="bg-[#0056b3] rounded-[3rem] md:rounded-[5rem] p-8 md:p-24 text-white relative overflow-hidden shadow-[0_60px_120px_-20px_rgba(0,86,179,0.4)]">
                <div className="absolute inset-0 bg-white/5 backdrop-blur-3xl z-0" />
                <div className="relative z-10 flex flex-col lg:flex-row gap-16 items-center">
                  <div className="w-full lg:w-1/2">
                    <h2 className="text-5xl md:text-8xl font-black mb-10 uppercase leading-none tracking-tighter">
                      CENTRO DE <br />
                      <span className="text-[#ffcc00]">CONVENÇÕES</span>
                    </h2>
                    <p className="text-xl md:text-2xl opacity-80 mb-12 leading-relaxed font-medium">
                      Um espaço moderno e preparado para receber os maiores nomes do trânsito nacional com total conforto e tecnologia.
                    </p>
                    <div className="flex flex-col gap-8">
                      <div className="flex items-center gap-6">
                        <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-[#ffcc00] shadow-lg shrink-0">
                          <MapPin size={32} />
                        </div>
                        <p className="font-black text-xl md:text-2xl tracking-tight">R. Cel. José Pinto dos Santos, S/N - São João</p>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-[#ffcc00] shadow-lg shrink-0">
                          <Calendar size={32} />
                        </div>
                        <p className="font-black text-xl md:text-2xl tracking-tight">13 e 14 de Maio de 2024</p>
                      </div>
                    </div>
                  </div>
                  <div className="w-full lg:w-1/2 aspect-video rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-white/20 shadow-2xl relative z-10">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3899.274714658144!2d-38.95!3d-12.25!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDE1JzAwLjAiUyAzOMKwNTcnMDAuMCJX!5e0!3m2!1spt-BR!2sbr!4v1620000000000!5m2!1spt-BR!2sbr" 
                      width="100%" 
                      height="100%" 
                      style={{ border: 0 }} 
                      allowFullScreen 
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Partners />

        {/* Final CTA */}
        <section id="inscricao" className="py-48 bg-[#ffcc00] relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#0056b3_1px,transparent_1px),linear-gradient(to_bottom,#0056b3_1px,transparent_1px)] bg-[size:40px_40px]" />
          <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-6xl md:text-9xl font-black text-[#0056b3] mb-12 uppercase leading-[0.85] tracking-tighter">
                O TRÂNSITO <br />
                MUDA QUANDO <br />
                <span className="text-white drop-shadow-xl">VOCÊ MUDA</span>
              </h2>
              <p className="text-2xl text-[#0056b3] mb-20 font-bold opacity-80 max-w-3xl mx-auto">
                Junte-se a nós nesta transformação. As vagas são limitadas e a inscrição é gratuita.
              </p>
              <GlassButton 
                className="!bg-[#0056b3]/60 !text-white !px-24 !py-10 !text-3xl !rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,86,179,0.4)]"
                onClick={() => window.open('https://www.sympla.com.br', '_blank')}
              >
                INSCREVA-SE AGORA (GRÁTIS)
              </GlassButton>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
