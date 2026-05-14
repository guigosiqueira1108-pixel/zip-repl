import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  Star, FlaskConical, ShieldCheck,
  Download, Award, SearchX,
  CircleCheck, FileText, Check, Lock, Atom, Rocket,
  Lightbulb, BrainCircuit, Heart
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import UpgradePopup from "@/components/UpgradePopup";

const CHECKOUT_BASIC = "#";
const CHECKOUT_COMPLETE = "#";
const VSL_URL = "/images/vsl.mp4";

export default function Home() {
  const [upgradePopupOpen, setUpgradePopupOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) videoRef.current.volume = val;
    setIsMuted(val === 0);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    videoRef.current.muted = newMuted;
    if (!newMuted && volume === 0) {
      setVolume(0.5);
      videoRef.current.volume = 0.5;
    }
  };

  const scrollToPricing = () => {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleBasicClick = () => {
    setUpgradePopupOpen(true);
  };

  const handleUpgrade = () => {
    setUpgradePopupOpen(false);
    window.open(CHECKOUT_COMPLETE, "_blank");
  };

  const handleContinueBasic = () => {
    setUpgradePopupOpen(false);
    window.open(CHECKOUT_BASIC, "_blank");
  };

  const today = new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });

  return (
    <div className="flex flex-col min-h-screen bg-white">

      {/* BARRA PROMOCIONAL FIXA */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-[#CC0000] shadow-[0_2px_20px_rgba(204,0,0,0.6)]">
        <motion.div
          animate={{ opacity: [1, 0.75, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center justify-center gap-2 px-4 py-2.5"
        >
          <span className="text-base">⚠️</span>
          <p className="text-white font-black uppercase tracking-widest text-xs md:text-sm text-center leading-tight drop-shadow-sm">
            Oferta válida apenas hoje&nbsp;—&nbsp;{today}
          </p>
          <span className="text-base">⚠️</span>
        </motion.div>
      </div>

      {/* 1. HERO */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#1E3A8A] via-[#2E1065] to-[#4C1D95] text-white pt-28 pb-32">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight">
                <span className="text-yellow-400">+100 Dinâmicas</span><br />
                que tornam o <span className="text-yellow-400">aprendizado</span> <span className="text-yellow-400">5x</span> mais <span className="text-yellow-400">criativo</span> para qualquer jovem
              </h1>

              <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto font-medium">
                Atividades educativas, experiências divertidas e desafios científicos usando materiais simples que você já tem em casa.
              </p>

              {/* VSL */}
              <div className="mx-auto mb-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20 bg-black relative group" style={{ width: "min(340px, 100%)" }}>
                <div className="relative w-full" style={{ paddingBottom: "177.78%" }}>
                  <video
                    ref={videoRef}
                    src={VSL_URL}
                    className="absolute inset-0 w-full h-full object-cover"
                    playsInline
                    onEnded={() => setIsPlaying(false)}
                  />

                  {/* Play button overlay */}
                  {!isPlaying && (
                    <button
                      onClick={togglePlay}
                      className="absolute inset-0 flex items-center justify-center z-10"
                    >
                      <div className="w-20 h-20 rounded-full bg-white/20 border-2 border-white/60 backdrop-blur-sm flex items-center justify-center shadow-2xl hover:bg-white/30 hover:scale-110 transition-all duration-200">
                        <svg className="w-9 h-9 text-white ml-1.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </button>
                  )}

                  {/* Pause button (visible on hover when playing) */}
                  {isPlaying && (
                    <button
                      onClick={togglePlay}
                      className="absolute inset-0 flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <div className="w-16 h-16 rounded-full bg-black/30 border border-white/30 backdrop-blur-sm flex items-center justify-center gap-1.5">
                        <div className="w-1.5 h-6 bg-white rounded-full" />
                        <div className="w-1.5 h-6 bg-white rounded-full" />
                      </div>
                    </button>
                  )}

                  {/* Volume control — bottom right corner */}
                  <div className="absolute bottom-3 right-3 z-20 flex items-center gap-2 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1.5">
                    <button onClick={toggleMute} className="text-white hover:text-yellow-300 transition-colors">
                      {isMuted || volume === 0 ? (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                        </svg>
                      ) : volume < 0.5 ? (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z"/>
                        </svg>
                      ) : (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                        </svg>
                      )}
                    </button>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={isMuted ? 0 : volume}
                      onChange={handleVolumeChange}
                      className="w-16 h-1 accent-yellow-400 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <Button
                onClick={scrollToPricing}
                size="lg"
                className="bg-[#10B981] hover:bg-[#059669] text-white text-xl font-bold py-8 px-12 rounded-2xl shadow-xl pulse-glow border-2 border-green-300/50"
                data-testid="button-hero-cta"
              >
                QUERO MINHAS DINÂMICAS PRONTAS
              </Button>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none" style={{ marginBottom: '-1px' }}>
          <svg className="relative block w-full h-[52px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <rect x="0" y="110" width="1200" height="10" fill="white" />
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,120.22,196.18,108.62,240.28,100.86,281.42,75.46,321.39,56.44Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* 2. O QUE VOCÊ VAI RECEBER */}
      <section className="py-20 bg-white mt-[-2px]">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4">O que você vai <span className="text-[#FCD34D]">receber</span></h2>
            <div className="w-24 h-1.5 bg-[#FCD34D] mx-auto rounded-full mb-6"></div>
            <p className="text-gray-600 text-lg">Tudo o que você precisa para transformar o aprendizado do seu filho em diversão científica.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              { title: "+100 Dinâmicas Científicas", desc: "O manual completo com todas as atividades catalogadas por tema e dificuldade.", icon: FileText, color: "bg-blue-100 text-blue-600" },
              { title: "Experimentos Divertidos", desc: "Testados e aprovados para garantir a diversão segura em qualquer faixa etária.", icon: FlaskConical, color: "bg-purple-100 text-purple-600" },
              { title: "Passo a Passo Simples", desc: "Instruções claras e ilustradas que qualquer pessoa consegue seguir.", icon: CircleCheck, color: "bg-green-100 text-green-600" },
              { title: "Materiais Fáceis", desc: "Use vinagre, bicarbonato, corante e outros itens que você já tem em casa.", icon: SearchX, color: "bg-yellow-100 text-yellow-600" },
              { title: "Explicações Científicas", desc: "O \"por que\" de cada experimento, explicado de forma simples para crianças.", icon: Atom, color: "bg-pink-100 text-pink-600" },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5, boxShadow: "0 12px 32px rgba(0,0,0,0.10)" }}
                className="flex gap-4 p-6 rounded-2xl border border-gray-200 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.07)] transition-all duration-200"
                data-testid={`card-receive-${i}`}
              >
                <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center ${item.color}`}>
                  <item.icon size={24} />
                </div>
                <div>
                  <h3 className="font-black text-lg text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BÔNUS EXCLUSIVOS */}
      <section className="py-20 bg-gradient-to-br from-[#7C3AED] to-[#4C1D95] text-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-96 bg-[#FCD34D]/20 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-[#FCD34D] text-[#4C1D95] px-4 py-2 rounded-full mb-6 font-bold uppercase tracking-wider text-sm">
              <Star size={16} fill="currentColor" /> Presentes Especiais
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">BÔNUS EXCLUSIVOS — Apenas por hoje</h2>
            <p className="text-purple-100 text-lg">Comprando agora, você leva esses materiais complementares de graça.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 max-w-5xl mx-auto mb-12">
            {[
              { title: "Manual do Pequeno Cientista", val: "R$ 47", img: "/images/bonus-manual-cientista.png" },
              { title: "+30 Curiosidades Científicas", val: "R$ 37", img: "/images/bonus-curiosidades.png" },
              { title: "Curiosidades dos Dinossauros", val: "R$ 27", img: "/images/bonus-dinossauros.png" },
              { title: "Quadro de +40 Missões Científicas", val: "R$ 47", img: "/images/bonus-missoes.png" },
            ].map((bonus, i) => (
              <div key={i} className="relative flex flex-col rounded-2xl overflow-hidden shadow-2xl group hover:scale-105 transition-transform duration-300" data-testid={`card-bonus-${i}`}>
                <img
                  src={bonus.img}
                  alt={bonus.title}
                  className="w-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-[#FCD34D] text-[#4C1D95] text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow-lg">
                    BÔNUS GRÁTIS
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3">
                  <p className="text-white font-bold text-xs leading-tight">{bonus.title}</p>
                  <p className="text-gray-300 text-[10px] line-through mt-0.5">Valor: {bonus.val}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center bg-white/5 border border-white/10 rounded-2xl p-6 max-w-2xl mx-auto">
            <p className="text-xl">
              Valor Total dos Bônus: <span className="line-through opacity-70">R$ 158,00</span>
              <br />
              <span className="text-[#FCD34D] font-black text-2xl mt-2 block">Seu hoje: GRÁTIS com sua compra</span>
            </p>
          </div>
        </div>
      </section>

      {/* 3.5 DOR + SOLUÇÃO */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-black text-[#1E3A8A] leading-tight">
              Seu Filho Também <span className="text-[#FCD34D]">Está Assim?</span>
            </h2>
            <p className="text-gray-600 mt-3 text-base font-medium">Se você se identificou com alguma situação abaixo, temos a solução perfeita.</p>
          </div>

          {/* Pain cards */}
          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-5 mb-5">
            {[
              { emoji: "📱", title: "Muito tempo no celular", text: "Seu filho passa horas nas telas e perde o interesse por atividades educativas?" },
              { emoji: "😩", title: "Falta de atividades criativas", text: "Difícil encontrar brincadeiras que realmente prendam a atenção das crianças." },
              { emoji: "🧠", title: "Pouco interesse em aprender", text: "Muitas crianças acham aprendizado algo chato e cansativo." },
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-red-50 border border-red-200 rounded-2xl p-7 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-full bg-red-100 border border-red-200 flex items-center justify-center text-base shrink-0">
                    ❌
                  </div>
                  <h3 className="font-black text-red-800 text-lg leading-tight">{card.title}</h3>
                </div>
                <p className="text-red-700 text-sm leading-relaxed font-medium">"{card.text}"</p>
              </motion.div>
            ))}
          </div>

          {/* Divider arrow */}
          <div className="max-w-5xl mx-auto flex items-center justify-center gap-4 mb-5">
            <div className="flex-1 h-px bg-gray-300" />
            <div className="flex flex-col items-center gap-1">
              <span className="text-2xl">👇</span>
              <span className="text-xs font-black uppercase tracking-widest text-gray-500">A solução</span>
            </div>
            <div className="flex-1 h-px bg-gray-300" />
          </div>

          {/* Solution card */}
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 md:p-10 shadow-sm"
            >
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center text-base shrink-0">
                      ✅
                    </div>
                    <h3 className="font-black text-emerald-900 text-2xl leading-tight">A Solução Divertida Para Aprender Brincando</h3>
                  </div>
                  <p className="text-emerald-800 leading-relaxed mb-6 font-medium">"Com as Dinâmicas Científicas, as crianças se divertem enquanto aprendem de forma criativa, prática e educativa."</p>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      "Experiências divertidas",
                      "Aprendizado na prática",
                      "Atividades longe das telas",
                      "Criatividade e curiosidade",
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-emerald-900 text-sm font-bold">
                        <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center shrink-0">
                          <Check size={12} className="text-white" strokeWidth={3.5} />
                        </div>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="hidden md:flex flex-col items-center justify-center bg-emerald-100 rounded-2xl p-8 text-center min-w-[180px] border border-emerald-200">
                  <span className="text-6xl mb-3">🎉</span>
                  <p className="text-emerald-900 font-black text-lg leading-tight">Crianças aprendem<br/>brincando!</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. OFERTA */}
      <section id="pricing" className="py-24 bg-white relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-black text-[#1E3A8A] mb-6">
              Escolha Seu <span className="text-[#FCD34D]">Plano</span>
            </h2>
            <div className="inline-flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 font-black uppercase tracking-wider text-sm px-6 py-3 rounded-xl">
              <span className="text-xl">⚠️</span>
              Últimas unidades por esse valor promocional
            </div>
          </div>
          <div className="flex flex-col lg:flex-row justify-center gap-6 max-w-5xl mx-auto items-stretch">

            {/* PLANO BÁSICO */}
            <div className="flex-1 bg-white border-2 border-gray-200 rounded-2xl p-6 flex flex-col" data-testid="card-plan-basic">
              <div className="mb-4">
                <h3 className="text-xl font-bold text-[#1E3A8A]">PLANO BÁSICO</h3>
              </div>
              <div className="mb-5 text-center">
                <span className="text-gray-400 line-through text-sm block">De R$ 97,00</span>
                <div className="flex items-baseline justify-center text-[#1E3A8A]">
                  <span className="text-lg font-bold mr-1">R$</span>
                  <span className="text-5xl font-black">9,90</span>
                </div>
              </div>
              <ul className="space-y-3 mb-6 flex-1">
                {["+100 Dinâmicas Científicas", "Acesso Imediato", "Passo a Passo Simples"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-700 text-sm">
                    <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                      <Check size={12} className="text-green-600" />
                    </div>
                    {item}
                  </li>
                ))}
                <li className="flex items-center gap-2 text-gray-300 text-sm line-through">
                  <SearchX size={14} className="shrink-0" /> Bônus exclusivos
                </li>
                <li className="flex items-center gap-2 text-gray-300 text-sm line-through">
                  <SearchX size={14} className="shrink-0" /> Atualizações futuras
                </li>
              </ul>
              <Button size="lg" onClick={handleBasicClick} className="w-full font-black bg-[#10B981] hover:bg-[#059669] text-white h-14 rounded-2xl shadow-xl pulse-glow" data-testid="button-buy-basic">
                COMPRAR AGORA
              </Button>
            </div>

            {/* PLANO PREMIUM */}
            <div className="flex-1 relative" data-testid="card-plan-complete">
              <div className="absolute inset-0 bg-[#FCD34D]/20 blur-3xl rounded-3xl scale-105 pointer-events-none"></div>

              <div className="relative border-4 border-[#FCD34D] rounded-3xl overflow-hidden shadow-2xl bg-white flex flex-col h-full">
                {/* Top badge */}
                <div className="bg-[#FCD34D] text-[#1E3A8A] text-center py-3 font-black uppercase tracking-widest text-sm">
                  MAIS VENDIDO
                </div>

                <div className="p-7 flex flex-col flex-1">
                  {/* Header + Price */}
                  <div className="mb-6 text-center">
                    <h3 className="text-2xl font-black text-[#1E3A8A] mb-1">PLANO COMPLETO</h3>
                    <div className="mt-3">
                      <span className="text-gray-400 line-through text-sm block">De R$ 197,00</span>
                      <div className="flex items-baseline justify-center text-[#1E3A8A]">
                        <span className="text-lg font-bold mr-1">R$</span>
                        <span className="text-5xl font-black">27,00</span>
                      </div>
                    </div>
                  </div>

                  {/* Main product block */}
                  <div className="mb-5">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-6 h-6 rounded-full bg-[#10B981] flex items-center justify-center shrink-0">
                        <Check size={14} className="text-white" />
                      </div>
                      <span className="font-black text-[#10B981] text-base">+100 Dinâmicas Científicas para Crianças:</span>
                    </div>
                    <ul className="space-y-1.5 pl-8">
                      {[
                        "Experimentos Divertidos testados e aprovados",
                        "Passo a Passo Completo e ilustrado",
                        "Explicações Científicas fáceis",
                        "Materiais Simples de encontrar em casa",
                        "Arquivo Digital Completo (PDF)",
                        "Acesso Vitalício — para sempre",
                        "Atualizações Futuras incluídas",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-700 text-sm">
                          <span className="text-gray-400 mt-0.5">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bonus box — matches reference style */}
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-5" data-testid="bonus-box">
                    <div className="flex items-center gap-2 mb-3">
                      <Award size={18} className="text-[#7C3AED] shrink-0" />
                      <span className="font-black text-[#7C3AED] text-base">Mais de R$ 158 em bônus GRÁTIS:</span>
                    </div>
                    <ul className="space-y-1.5">
                      {[
                        "Manual do Pequeno Cientista",
                        "+30 Curiosidades Científicas",
                        "Curiosidades Incríveis dos Dinossauros",
                        "Quadro de +40 Missões Científicas",
                      ].map((bonus, i) => (
                        <li key={i} className="flex items-center gap-2 text-gray-700 text-sm">
                          <span className="text-gray-400">•</span>
                          {bonus}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Feature badges — matches reference icon list */}
                  <div className="space-y-2 mb-6">
                    {[
                      { icon: FlaskConical, label: "Ciência na prática com materiais de casa", color: "text-blue-500" },
                      { icon: Download, label: "Entrega Imediata", color: "text-purple-500" },
                      { icon: Lightbulb, label: "Para Ensino Fundamental e Médio", color: "text-yellow-500" },
                      { icon: BrainCircuit, label: "Alinhado às diretrizes da BNCC", color: "text-orange-500" },
                      { icon: Heart, label: "Suporte 24h", color: "text-pink-500" },
                      { icon: ShieldCheck, label: "Garantia de 14 dias", color: "text-[#1E3A8A]" },
                    ].map((feat, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className={`w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center shrink-0 ${feat.color}`}>
                          <feat.icon size={15} />
                        </div>
                        <span className={`font-bold text-sm ${feat.color}`}>{feat.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <Button
                    size="lg"
                    className="w-full bg-[#10B981] hover:bg-[#059669] text-white text-xl font-black py-6 rounded-xl shadow-xl pulse-glow mb-3"
                    data-testid="button-buy-complete"
                  >
                    COMPRAR AGORA
                  </Button>
                  <div className="flex items-center justify-center gap-1 text-gray-400 text-xs">
                    <Lock size={12} /> Ambiente seguro para pagamentos
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. DEPOIMENTOS */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-2 rounded-full mb-4 text-sm font-semibold">
              <Star size={14} fill="currentColor" /> Avaliações verificadas
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-2">O que dizem sobre as <span className="font-black text-[#FCD34D]">Dinâmicas</span></h2>
            <p className="text-gray-500 text-base">Famílias e professoras que já usaram e aprovaram 💛</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                name: "Fernanda S.",
                role: "Mãe do Lucas, 8 anos",
                loc: "São Paulo – SP",
                text: "Meu filho simplesmente AMOU kkkk largou o celular e ficou a tarde toda fazendo os experimentos. Nunca vi ele tão animado assim com coisa de aprendizado. Recomendo demais! 🥰",
                img: "/images/testimonial-fernanda.png",
                highlight: "bg-blue-50 border-blue-100"
              },
              {
                name: "Prof. Carla M.",
                role: "Professora do Ensino Fundamental",
                loc: "Belo Horizonte – MG",
                text: "Como professora, foi uma das melhores descobertas que fiz esse ano. Usei em sala e as crianças ficaram eufóricas 😂 Cada experimento tem uma explicação muito bem feita, dá pra usar direto na aula.",
                img: "/images/testimonial-carla.png",
                highlight: "bg-purple-50 border-purple-100"
              },
              {
                name: "Juliana R.",
                role: "Mãe da Sofia, 7 anos",
                loc: "Porto Alegre – RS",
                text: "Achei que ia ser complicado mas é super simples! Os materiais são todos de casa mesmo — vinagre, bicarbonato... Fiz junto com minha filha e a gente se divertiu muito. Valeu cada centavo 🙌",
                img: "/images/testimonial-juliana.png",
                highlight: "bg-green-50 border-green-100"
              },
            ].map((t, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className={`bg-white p-7 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.08)] border ${t.highlight} relative overflow-hidden`}
                data-testid={`card-testimonial-${i}`}
              >
                <div className="absolute top-4 right-5 text-7xl text-gray-100 font-serif leading-none select-none">"</div>
                <div className="flex gap-0.5 text-yellow-400 mb-4">
                  {[1,2,3,4,5].map(j => <Star key={j} size={15} fill="currentColor" />)}
                  <span className="ml-2 text-xs text-gray-400 font-medium self-center">5.0</span>
                </div>
                <p className="text-gray-700 mb-6 relative z-10 leading-relaxed text-[15px]">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-md"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">{t.name}</h4>
                    <p className="text-xs text-gray-500">{t.role}</p>
                    <p className="text-xs text-gray-400">{t.loc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AUTORIDADE */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A]">
              Conheça a Criadora das{" "}
              <span className="text-[#1E3A8A] font-black underline decoration-[#FCD34D] decoration-4 underline-offset-4">
                Dinâmicas Científicas
              </span>
            </h2>
            <div className="w-24 h-1.5 bg-[#FCD34D] mx-auto rounded-full mt-5"></div>
          </div>

          <div className="max-w-3xl mx-auto flex flex-col items-center gap-8">
            {/* Foto */}
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-[#1E3A8A]/20 blur-2xl scale-110 pointer-events-none"></div>
              <div className="relative w-44 h-44 rounded-full border-4 border-[#1E3A8A] p-1 shadow-2xl bg-white">
                <div className="w-full h-full rounded-full border-2 border-[#FCD34D] overflow-hidden">
                  <img
                    src="/images/expert-ana-luiza.png"
                    alt="Prof. Ana Luiza"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Nome */}
            <div className="text-center -mt-2">
              <h3 className="text-2xl font-black text-[#1E3A8A]">Prof. Ana Luiza</h3>
              <p className="text-sm text-gray-500 font-medium mt-1">Especialista em Educação Infantil</p>
            </div>

            {/* Descrição */}
            <div className="text-center max-w-xl">
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                Especialista em atividades educativas infantis e apaixonada por transformar aprendizado em diversão. Há anos desenvolvendo métodos simples, criativos e educativos para ajudar crianças a aprenderem brincando de forma leve e divertida.
              </p>
              <p className="text-gray-600 text-base leading-relaxed">
                Suas dinâmicas já ajudaram <span className="font-bold text-[#1E3A8A]">milhares de pais e professoras</span> a criarem momentos educativos inesquecíveis dentro e fora da sala de aula.
              </p>
            </div>

            {/* Cards de autoridade */}
            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xl">
              {[
                { emoji: "🧪", text: "+8 anos criando atividades educativas" },
                { emoji: "👩‍🏫", text: "Milhares de crianças impactadas" },
              ].map((card, i) => (
                <div
                  key={i}
                  className="flex-1 flex items-center gap-4 bg-white border border-blue-100 rounded-2xl px-6 py-5 shadow-[0_4px_20px_rgba(30,58,138,0.08)]"
                >
                  <span className="text-3xl shrink-0">{card.emoji}</span>
                  <p className="font-bold text-[#1E3A8A] text-sm leading-snug">{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. GARANTIA */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-50 to-indigo-50 rounded-[40px] p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 border border-blue-100">
            <div className="w-32 h-32 shrink-0 bg-white rounded-full flex items-center justify-center shadow-xl border-4 border-yellow-400 relative">
              <ShieldCheck size={64} className="text-[#1E3A8A]" />
              <div className="absolute -bottom-3 bg-yellow-400 text-[#1E3A8A] text-xs font-bold px-3 py-1 rounded-full uppercase">14 Dias</div>
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-black text-[#1E3A8A] mb-3">Garantia Incondicional de 14 Dias</h2>
              <p className="text-gray-600 text-lg">
                Se você ou sua criança não amarem o material, basta enviar um único e-mail e devolveremos 100% do seu dinheiro. Sem perguntas, sem burocracia. O risco é todo nosso.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. DÚVIDAS FREQUENTES */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4">Dúvidas <span className="text-[#FCD34D]">Frequentes</span></h2>
            <div className="w-24 h-1.5 bg-[#FCD34D] mx-auto rounded-full"></div>
          </div>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {[
              { q: "Como vou receber o produto?", a: "Assim que o pagamento for aprovado, você receberá um e-mail com o link de acesso imediato para baixar todo o material em PDF." },
              { q: "O produto é físico?", a: "Não, este é um produto 100% digital. Você não receberá nada em sua casa. Isso permite que você tenha acesso imediato e o custo seja muito menor." },
              { q: "Funciona no celular?", a: "Sim! O arquivo em PDF pode ser aberto em qualquer celular, tablet ou computador. Você pode ler as instruções diretamente da tela." },
              { q: "Tem garantia?", a: "Sim, você tem 14 dias de garantia incondicional. Se não gostar, devolvemos 100% do seu dinheiro sem nenhuma pergunta." },
              { q: "Para crianças de qual idade?", a: "As dinâmicas são recomendadas para crianças de 4 a 12 anos, sempre com a supervisão e participação de um adulto." },
              { q: "Preciso imprimir?", a: "Não é obrigatório. Você pode visualizar tudo pelas telas. Porém, alguns pais preferem imprimir os bônus e o quadro de missões para as crianças pintarem." },
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="bg-white border border-gray-200 rounded-xl px-4 py-2" data-testid={`faq-item-${i}`}>
                <AccordionTrigger className="text-left font-bold text-gray-800 hover:text-[#1E3A8A] text-lg hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 text-base">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-16 bg-white text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <Button
            onClick={scrollToPricing}
            size="lg"
            className="bg-[#10B981] hover:bg-[#059669] text-white font-black text-lg px-10 py-7 rounded-2xl shadow-xl pulse-glow border-0"
          >
            QUERO MINHAS DINÂMICAS PRONTAS
          </Button>
          <p className="text-gray-500 text-sm mt-5">
            Clique acima e tenha acesso imediato às dinâmicas que estão transformando o aprendizado em todo o Brasil.
          </p>
        </div>
      </section>

      {/* 8. RODAPÉ */}
      <footer className="bg-slate-900 text-slate-400 py-12 text-center">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center gap-2 text-white mb-6">
            <Lock size={18} className="text-green-400" />
            <span className="font-medium">Seus dados estão seguros e protegidos</span>
          </div>
          <div className="space-y-2 text-sm">
            <p>© 2026 Dinâmicas Científicas. Todos os direitos reservados.</p>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              <a href="#" className="hover:text-white transition-colors">suporte@dinamicascientificas.com</a>
              <span>•</span>
              <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
              <span>•</span>
              <a href="#" className="hover:text-white transition-colors">Políticas de Privacidade</a>
            </div>
          </div>
        </div>
      </footer>

      <UpgradePopup
        open={upgradePopupOpen}
        onUpgrade={handleUpgrade}
        onContinueBasic={handleContinueBasic}
        onClose={() => setUpgradePopupOpen(false)}
      />
    </div>
  );
}
