import React from "react";
import { motion } from "framer-motion";
import { 
  Rocket, Star, FlaskConical, Atom, Microscope, ShieldCheck, 
  Download, Award, Smartphone, SearchX, BrainCircuit, 
  Lightbulb, CircleCheck, FileText, Check, ChevronDown, Heart, Lock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Home() {
  const scrollToPricing = () => {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      
      {/* 1. HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#1E3A8A] via-[#2E1065] to-[#4C1D95] text-white pt-20 pb-32">
        {/* Floating Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }} 
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 left-10 text-yellow-400 opacity-60"
          >
            <Star size={48} />
          </motion.div>
          <motion.div 
            animate={{ y: [0, 30, 0], x: [0, 20, 0] }} 
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-40 right-20 text-purple-400 opacity-50"
          >
            <Atom size={64} />
          </motion.div>
          <motion.div 
            animate={{ y: [0, -40, 0] }} 
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-20 left-1/4 text-green-400 opacity-40"
          >
            <FlaskConical size={56} />
          </motion.div>
          <motion.div 
            animate={{ x: [-20, 20, -20], y: [0, 10, 0] }} 
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-40 right-10 text-pink-400 opacity-50"
          >
            <Rocket size={72} />
          </motion.div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/20">
                  <Star className="text-yellow-400" size={16} fill="currentColor" />
                  <span className="text-sm font-semibold tracking-wider uppercase text-yellow-100">+100 Atividades</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">
                    +100 Dinâmicas
                  </span><br />
                  que tornam o aprendizado 5x mais criativo para qualquer jovem
                </h1>
                
                <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto lg:mx-0 font-medium">
                  Atividades educativas, experiências divertidas e desafios científicos usando materiais simples que você já tem em casa.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-8">
                  <Button 
                    onClick={scrollToPricing}
                    size="lg" 
                    className="w-full sm:w-auto bg-[#10B981] hover:bg-[#059669] text-white text-xl font-bold py-8 px-10 rounded-2xl shadow-xl pulse-glow border-2 border-green-300/50"
                  >
                    QUERO ACESSO IMEDIATO
                  </Button>
                </div>

                <div className="flex flex-col items-center lg:items-start gap-4">
                  <div className="flex gap-1 text-yellow-400">
                    {[1,2,3,4,5].map(i => <Star key={i} size={24} fill="currentColor" />)}
                  </div>
                  <p className="text-sm text-blue-200 font-medium">
                    Mais de 5.000 famílias já transformaram o aprendizado
                  </p>
                </div>
                
                <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-8 opacity-80">
                  <div className="flex items-center gap-2 text-sm"><Award size={16}/> Acesso Vitalício</div>
                  <div className="flex items-center gap-2 text-sm"><ShieldCheck size={16}/> Garantia 7 dias</div>
                  <div className="flex items-center gap-2 text-sm"><Download size={16}/> Download Imediato</div>
                </div>
              </motion.div>
            </div>
            
            <div className="flex-1 w-full max-w-lg">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-blue-500 rounded-full blur-3xl opacity-30 mix-blend-screen"></div>
                <img 
                  src="/src/assets/images/product-mockup.png" 
                  alt="100 Dinâmicas Científicas Digital Book" 
                  className="relative z-10 w-full drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
            </div>
          </div>
        </div>
        
        {/* Custom shape divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg className="relative block w-full h-[50px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,120.22,196.18,108.62,240.28,100.86,281.42,75.46,321.39,56.44Z" className="fill-white"></path>
          </svg>
        </div>
      </section>

      {/* 2. PROBLEM SECTION */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4">Você reconhece alguma dessas situações?</h2>
            <div className="w-24 h-1.5 bg-[#FCD34D] mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <motion.div whileHover={{ y: -10 }} className="bg-red-50 p-8 rounded-3xl border border-red-100 text-center shadow-sm">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6 text-red-500">
                <Smartphone size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Criança grudada no celular por horas</h3>
              <p className="text-gray-600">O excesso de telas prejudica o sono, o foco e o desenvolvimento social.</p>
            </motion.div>

            <motion.div whileHover={{ y: -10 }} className="bg-orange-50 p-8 rounded-3xl border border-orange-100 text-center shadow-sm">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6 text-orange-500">
                <SearchX size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Dificuldade de encontrar atividades</h3>
              <p className="text-gray-600">Você quer brincar junto, mas falta tempo e ideias do que fazer.</p>
            </motion.div>

            <motion.div whileHover={{ y: -10 }} className="bg-blue-50 p-8 rounded-3xl border border-blue-100 text-center shadow-sm">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-500">
                <BrainCircuit size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Falta de estímulo intelectual</h3>
              <p className="text-gray-600">A rotina atual não desperta a curiosidade natural do seu filho.</p>
            </motion.div>
          </div>

          <div className="mt-16 text-center">
            <p className="text-2xl font-bold text-[#7C3AED]">Isso tem solução — e é mais simples do que você imagina.</p>
          </div>
        </div>
      </section>

      {/* 3. SOLUTION SECTION */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#FCD34D] opacity-10 rounded-l-[100px]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-6">
                Apresentamos a solução que vai transformar o aprendizado do seu filho
              </h2>
              <p className="text-lg text-gray-600 mb-10">
                Criamos um material focado em tirar as crianças das telas através da ciência. Com materiais que você já tem na cozinha, vocês farão descobertas incríveis juntos.
              </p>

              <div className="space-y-6">
                {[
                  { icon: FlaskConical, title: "Aprender Brincando", desc: "Ciência de verdade com muita diversão e cores." },
                  { icon: Heart, title: "Tempo de Qualidade", desc: "Momentos inesquecíveis em família, longe das telas." },
                  { icon: Lightbulb, title: "Desperta a Genialidade", desc: "Estimula o pensamento crítico e a resolução de problemas." },
                  { icon: CircleCheck, title: "Mão na Massa", desc: "Atividades práticas que desenvolvem a coordenação motora." }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="bg-white p-3 rounded-2xl shadow-sm text-[#7C3AED] border border-gray-100">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl text-gray-800">{item.title}</h4>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex-1 w-full relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-400 to-purple-400 rounded-[40px] transform rotate-3 scale-105 opacity-20"></div>
              <img 
                src="/src/assets/images/children-science.png" 
                alt="Crianças fazendo experiências científicas em casa" 
                className="relative z-10 w-full rounded-[40px] shadow-2xl border-4 border-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHAT THE CHILD WILL LEARN */}
      <section className="py-24 bg-[#1E3A8A] text-white relative">
        {/* Pattern overlay */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">O que a criança vai desenvolver</h2>
            <div className="w-24 h-1.5 bg-[#FCD34D] mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { title: "Criatividade", desc: "Incentivo à imaginação e invenção livre.", color: "text-pink-400", bg: "bg-pink-400/10" },
              { title: "Lógica", desc: "Pensamento estruturado e causa-consequência.", color: "text-blue-400", bg: "bg-blue-400/10" },
              { title: "Curiosidade", desc: "Vontade de entender como o mundo funciona.", color: "text-yellow-400", bg: "bg-yellow-400/10" },
              { title: "Coordenação", desc: "Habilidades motoras finas nos experimentos.", color: "text-green-400", bg: "bg-green-400/10" },
              { title: "Raciocínio", desc: "Análise de resultados e resolução de problemas.", color: "text-purple-400", bg: "bg-purple-400/10" },
              { title: "Aprendizado", desc: "Conceitos de química e física na prática.", color: "text-orange-400", bg: "bg-orange-400/10" }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                whileHover={{ scale: 1.05 }}
                className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-3xl text-center"
              >
                <div className={`w-14 h-14 mx-auto rounded-full flex items-center justify-center mb-4 ${item.bg} ${item.color}`}>
                  <Lightbulb size={28} />
                </div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-blue-100 opacity-80">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHAT YOU GET */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4">O que você recebe hoje</h2>
            <div className="w-24 h-1.5 bg-[#10B981] mx-auto rounded-full mb-8"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              { title: "+100 Dinâmicas Científicas", desc: "O manual completo com todas as atividades catalogadas.", icon: FileText, color: "bg-blue-100 text-blue-600" },
              { title: "Experimentos Divertidos", desc: "Testados e aprovados para garantir a diversão segura.", icon: FlaskConical, color: "bg-purple-100 text-purple-600" },
              { title: "Passo a Passo Simples", desc: "Instruções ilustradas que qualquer um consegue seguir.", icon: CircleCheck, color: "bg-green-100 text-green-600" },
              { title: "Materiais Fáceis", desc: "Use vinagre, bicarbonato, corante e itens de casa.", icon: SearchX, color: "bg-yellow-100 text-yellow-600" },
              { title: "Explicações Científicas", desc: "O \"por que\" de cada mágica, explicado para crianças.", icon: Atom, color: "bg-pink-100 text-pink-600" },
              { title: "Arquivo Digital (PDF)", desc: "Acesse no celular, tablet ou imprima em casa.", icon: Download, color: "bg-orange-100 text-orange-600" }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-6 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center ${item.color}`}>
                  <item.icon size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-800 mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BONUS SECTION */}
      <section className="py-20 bg-gradient-to-br from-[#7C3AED] to-[#4C1D95] text-white relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-full max-h-96 bg-[#FCD34D]/20 blur-[100px] rounded-full pointer-events-none"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-[#FCD34D] text-[#4C1D95] px-4 py-2 rounded-full mb-6 font-bold uppercase tracking-wider text-sm">
              <Star size={16} fill="currentColor" /> Presentes Especiais
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">🎁 BÔNUS EXCLUSIVOS — Apenas por hoje</h2>
            <p className="text-purple-100 text-lg">Comprando agora, você leva esses materiais complementares de graça.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
            {[
              { title: "Manual do Pequeno Cientista", val: "R$ 47" },
              { title: "+30 Curiosidades Científicas", val: "R$ 37" },
              { title: "Curiosidades dos Dinossauros", val: "R$ 27" },
              { title: "Quadro de +40 Missões", val: "R$ 47" }
            ].map((bonus, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl flex items-center justify-between group hover:bg-white/20 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#FCD34D] text-[#4C1D95] rounded-full flex items-center justify-center font-bold">
                    <Check size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{bonus.title}</h3>
                    <p className="text-purple-200 text-sm line-through opacity-70">Valor: {bonus.val}</p>
                  </div>
                </div>
                <div className="bg-[#10B981] text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                  Grátis
                </div>
              </div>
            ))}
          </div>

          <div className="text-center bg-white/5 border border-white/10 rounded-2xl p-6 max-w-2xl mx-auto">
            <p className="text-xl">
              Valor Total dos Bônus: <span className="line-through opacity-70">R$ 158,00</span>
              <br/>
              <span className="text-[#FCD34D] font-black text-2xl mt-2 block">Seu hoje: GRÁTIS com sua compra</span>
            </p>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4">O que as mães e professoras estão dizendo</h2>
            <div className="flex justify-center gap-1 text-yellow-400 mb-6">
              {[1,2,3,4,5].map(i => <Star key={i} size={24} fill="currentColor" />)}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { name: "Fernanda S.", loc: "São Paulo", text: "Meu filho largou o celular para fazer os experimentos! Nunca vi ele tão animado com aprendizado.", initials: "FS", color: "bg-blue-100 text-blue-700" },
              { name: "Prof. Carla M.", loc: "Belo Horizonte", text: "Como professora, foi uma descoberta incrível. As crianças adoraram e aprenderam muito!", initials: "CM", color: "bg-purple-100 text-purple-700" },
              { name: "Juliana R.", loc: "Porto Alegre", text: "Simples, barato e funciona! Os materiais são todos de casa. Recomendo demais!", initials: "JR", color: "bg-green-100 text-green-700" }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 relative">
                <div className="absolute -top-4 right-8 text-6xl text-gray-200 font-serif leading-none">"</div>
                <div className="flex gap-1 text-yellow-400 mb-4">
                  {[1,2,3,4,5].map(j => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-700 mb-6 relative z-10 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-4 mt-auto">
                  <Avatar>
                    <AvatarFallback className={`${testimonial.color} font-bold`}>{testimonial.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-xs text-gray-500">{testimonial.loc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. GUARANTEE SECTION */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-50 to-indigo-50 rounded-[40px] p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 border border-blue-100">
            <div className="w-32 h-32 shrink-0 bg-white rounded-full flex items-center justify-center shadow-xl border-4 border-yellow-400 relative">
              <ShieldCheck size={64} className="text-[#1E3A8A]" />
              <div className="absolute -bottom-3 bg-yellow-400 text-[#1E3A8A] text-xs font-bold px-3 py-1 rounded-full uppercase">7 Dias</div>
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-black text-[#1E3A8A] mb-3">Garantia Incondicional de 7 Dias</h2>
              <p className="text-gray-600 text-lg">
                Se você ou sua criança não amarem o material, ou se você achar que não valeu a pena, basta enviar um único e-mail e devolveremos 100% do seu dinheiro. Sem perguntas, sem burocracia. O risco é todo nosso.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. PRICING SECTION */}
      <section id="pricing" className="py-24 bg-[#1E3A8A] relative">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
           <svg className="absolute w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
             <path d="M0,100 C30,80 70,80 100,100 L100,0 L0,0 Z" fill="white"></path>
           </svg>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">Escolha seu plano e comece agora</h2>
            
            {/* Fake Countdown */}
            <div className="inline-flex flex-col items-center bg-white/10 backdrop-blur px-6 py-3 rounded-2xl border border-white/20 mb-8">
              <span className="text-yellow-400 font-bold text-sm uppercase tracking-wider mb-2">Oferta encerra em:</span>
              <div className="flex gap-4 text-white font-mono text-2xl font-bold">
                <div className="flex flex-col items-center"><span className="bg-white/20 px-3 py-2 rounded-lg">02</span><span className="text-[10px] mt-1 uppercase">Horas</span></div>
                <div className="pt-2">:</div>
                <div className="flex flex-col items-center"><span className="bg-white/20 px-3 py-2 rounded-lg">45</span><span className="text-[10px] mt-1 uppercase">Min</span></div>
                <div className="pt-2">:</div>
                <div className="flex flex-col items-center"><span className="bg-white/20 px-3 py-2 rounded-lg">18</span><span className="text-[10px] mt-1 uppercase">Seg</span></div>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row justify-center gap-8 max-w-5xl mx-auto items-stretch">
            
            {/* Plano Básico */}
            <div className="flex-1 bg-white rounded-3xl p-8 flex flex-col relative mt-4 lg:mt-8 border-4 border-transparent">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">PLANO BÁSICO</h3>
              <p className="text-gray-500 mb-6">Apenas o essencial para começar.</p>
              
              <div className="mb-8">
                <span className="text-gray-400 line-through text-lg">De R$ 97,00</span>
                <div className="flex items-baseline text-[#1E3A8A]">
                  <span className="text-2xl font-bold mr-1">R$</span>
                  <span className="text-6xl font-black">9,90</span>
                </div>
              </div>
              
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3 text-gray-700">
                  <Check className="text-green-500 shrink-0" size={20} />
                  <span>+100 Dinâmicas Científicas PDF</span>
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <SearchX className="shrink-0" size={20} />
                  <span>Sem bônus inclusos</span>
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <SearchX className="shrink-0" size={20} />
                  <span>Sem atualizações futuras</span>
                </li>
              </ul>
              
              <Button size="lg" variant="outline" className="w-full text-lg h-14 font-bold border-2 text-[#1E3A8A] hover:bg-gray-50">
                COMPRAR AGORA
              </Button>
            </div>

            {/* Plano Completo */}
            <div className="flex-[1.2] bg-white rounded-3xl p-1 flex flex-col relative transform lg:-translate-y-4 shadow-2xl z-10 border-4 border-[#FCD34D]">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#FCD34D] text-[#1E3A8A] font-black uppercase tracking-wider px-6 py-2 rounded-full text-sm shadow-md whitespace-nowrap">
                Recomendado • Melhor Oferta
              </div>
              
              <div className="bg-gray-50 rounded-[28px] p-8 flex flex-col h-full">
                <h3 className="text-2xl font-black text-[#1E3A8A] mb-2">PLANO COMPLETO</h3>
                <p className="text-gray-600 mb-6">A experiência total com todos os bônus.</p>
                
                <div className="mb-8">
                  <span className="text-gray-500 line-through text-lg">De R$ 197,00</span>
                  <div className="flex items-baseline text-[#1E3A8A]">
                    <span className="text-2xl font-bold mr-1">R$</span>
                    <span className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#1E3A8A] to-[#4C1D95]">27,00</span>
                  </div>
                  <span className="text-sm text-green-600 font-bold block mt-1">Acesso vitalício, pagamento único.</span>
                </div>
                
                <ul className="space-y-4 mb-8 flex-1">
                  <li className="flex items-center gap-3 text-gray-800 font-medium">
                    <Check className="text-green-500 shrink-0" size={24} />
                    <span>Tudo do Plano Básico</span>
                  </li>
                  <li className="flex items-center gap-3 text-gray-800 font-medium">
                    <Check className="text-green-500 shrink-0" size={24} />
                    <span className="bg-yellow-100 px-2 py-0.5 rounded">Manual do Pequeno Cientista</span>
                  </li>
                  <li className="flex items-center gap-3 text-gray-800 font-medium">
                    <Check className="text-green-500 shrink-0" size={24} />
                    <span className="bg-yellow-100 px-2 py-0.5 rounded">+30 Curiosidades Científicas</span>
                  </li>
                  <li className="flex items-center gap-3 text-gray-800 font-medium">
                    <Check className="text-green-500 shrink-0" size={24} />
                    <span className="bg-yellow-100 px-2 py-0.5 rounded">Curiosidades dos Dinossauros</span>
                  </li>
                  <li className="flex items-center gap-3 text-gray-800 font-medium">
                    <Check className="text-green-500 shrink-0" size={24} />
                    <span className="bg-yellow-100 px-2 py-0.5 rounded">Quadro de +40 Missões</span>
                  </li>
                </ul>
                
                <Button size="lg" className="w-full bg-[#10B981] hover:bg-[#059669] text-white text-xl h-16 font-bold rounded-2xl shadow-xl pulse-glow">
                  COMPRAR AGORA — MELHOR ESCOLHA
                </Button>
                
                <div className="flex items-center justify-center gap-2 mt-4 text-gray-500 text-sm">
                  <Lock size={14} /> Pagamento 100% Seguro
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E3A8A] mb-4">Perguntas Frequentes</h2>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {[
              { q: "Como vou receber o produto?", a: "Assim que o pagamento for aprovado, você receberá um e-mail com o link de acesso imediato para baixar todo o material em PDF." },
              { q: "O produto é físico?", a: "Não, este é um produto 100% digital. Você não receberá nada em sua casa. Isso permite que você tenha acesso imediato e o custo seja muito menor." },
              { q: "Funciona no celular?", a: "Sim! O arquivo em PDF pode ser aberto em qualquer celular, tablet ou computador. Você pode ler as instruções diretamente da tela." },
              { q: "Tem garantia?", a: "Sim, você tem 7 dias de garantia incondicional. Se não gostar, devolvemos 100% do seu dinheiro." },
              { q: "Para crianças de qual idade?", a: "As dinâmicas são recomendadas para crianças de 4 a 12 anos, sempre com a supervisão e participação de um adulto." },
              { q: "Preciso imprimir?", a: "Não é obrigatório. Você pode visualizar tudo pelas telas. Porém, alguns pais preferem imprimir os bônus e o quadro de missões para as crianças pintarem." }
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="bg-white border border-gray-200 rounded-xl px-4 py-2">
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

      {/* 11. FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-12 text-center border-t-4 border-[#FCD34D]">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center gap-2 text-white mb-6">
            <Lock size={18} className="text-green-400" />
            <span className="font-medium">Seus dados estão seguros e protegidos</span>
          </div>
          
          <div className="flex justify-center gap-4 mb-8">
            <div className="bg-white/10 px-4 py-2 rounded flex items-center gap-2">PIX</div>
            <div className="bg-white/10 px-4 py-2 rounded flex items-center gap-2">Cartão de Crédito</div>
            <div className="bg-white/10 px-4 py-2 rounded flex items-center gap-2">Boleto</div>
          </div>
          
          <div className="space-y-2 text-sm">
            <p>© 2025 Dinâmicas Científicas. Todos os direitos reservados.</p>
            <div className="flex justify-center gap-4 mt-4">
              <a href="#" className="hover:text-white transition-colors">suporte@dinamicascientificas.com</a>
              <span>•</span>
              <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
              <span>•</span>
              <a href="#" className="hover:text-white transition-colors">Políticas de Privacidade</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
