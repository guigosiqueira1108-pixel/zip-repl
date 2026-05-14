import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, AlertTriangle, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

interface UpgradePopupProps {
  open: boolean;
  onUpgrade: () => void;
  onContinueBasic: () => void;
  onClose: () => void;
}

export default function UpgradePopup({ open, onUpgrade, onContinueBasic, onClose }: UpgradePopupProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            {/* Glow */}
            <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-72 h-32 bg-[#FCD34D]/30 blur-3xl rounded-full pointer-events-none" />

            {/* Header */}
            <div className="relative bg-gradient-to-br from-[#1E3A8A] to-[#7C3AED] px-7 pt-7 pb-6 text-white">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <X size={16} />
              </button>

              <div className="inline-flex items-center gap-2 bg-[#FCD34D] text-[#1E3A8A] font-black uppercase tracking-wider text-xs px-3 py-1.5 rounded-full mb-4">
                🔥 OFERTA ÚNICA
              </div>

              <h2 className="text-xl md:text-2xl font-black leading-tight mb-2">
                Espere! Você ainda não desbloqueou o pacote completo 🚀
              </h2>
              <p className="text-blue-200 text-sm font-medium">
                Leve todos os bônus + acesso completo por um valor especial.
              </p>
            </div>

            {/* Body */}
            <div className="px-7 py-6 space-y-5">

              {/* Price */}
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-100 rounded-2xl p-5 text-center">
                <p className="text-gray-500 text-sm font-medium mb-1">Upgrade para o Plano Completo por apenas</p>
                <div className="flex items-center justify-center gap-3">
                  <span className="text-gray-400 line-through text-base font-semibold">R$ 27,00</span>
                  <div className="flex items-baseline gap-1 text-[#1E3A8A]">
                    <span className="text-lg font-bold">R$</span>
                    <span className="text-5xl font-black leading-none">17,00</span>
                  </div>
                </div>
              </div>

              {/* What you get */}
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-3">O que você recebe</p>
                <ul className="space-y-2">
                  {[
                    "+100 Dinâmicas Científicas",
                    "Acesso Vitalício",
                    "Atualizações Futuras",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-gray-800 text-sm font-semibold">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                        <Check size={11} className="text-emerald-600" strokeWidth={3} />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bonus */}
              <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4">
                <p className="text-xs font-black uppercase tracking-widest text-amber-600 mb-2.5">🎁 Bônus Exclusivos</p>
                <ul className="space-y-1.5">
                  {[
                    "Manual do Pequeno Cientista",
                    "+30 Curiosidades Científicas",
                    "Curiosidades Incríveis dos Dinossauros",
                    "Quadro de +40 Missões Científicas",
                  ].map((bonus, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700 text-sm">
                      <span className="text-amber-500 text-base leading-none">🎁</span>
                      {bonus}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Urgency */}
              <div className="flex items-center gap-2 bg-red-50 border border-red-100 rounded-xl px-4 py-2.5">
                <AlertTriangle size={15} className="text-red-500 shrink-0" />
                <p className="text-red-600 text-xs font-bold">Essa oferta desaparece ao fechar esta página</p>
              </div>

              {/* CTA */}
              <Button
                onClick={onUpgrade}
                className="w-full h-14 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-white font-black text-base shadow-lg shadow-emerald-200 hover:shadow-emerald-300 transition-all"
              >
                <Rocket size={18} className="mr-2 shrink-0" />
                SIM! QUERO O PLANO COMPLETO 🚀
              </Button>

              <button
                onClick={onContinueBasic}
                className="w-full text-center text-gray-400 text-sm hover:text-gray-500 transition-colors py-1"
              >
                Não, quero continuar com o plano básico
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
