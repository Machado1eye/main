/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Shield, Lock, Key, CheckCircle, BookOpen, ArrowRight, Sparkles, CreditCard, Flame } from "lucide-react";

export default function KeyForgePortal() {
  const checkoutUrl = "https://pay.cakto.com.br/3bgkqwg_974477";

  return (
    <div className="w-full max-w-4xl mx-auto px-4" id="key-portal-section">
      <div className="bg-[#080808] border-2 border-red-950/60 rounded-none overflow-hidden relative shadow-[0_0_50px_rgba(139,0,0,0.15)]">
        
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-48 h-48 bg-radial from-red-950/15 to-transparent pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-radial from-red-950/15 to-transparent pointer-events-none"></div>
        
        {/* Subtle glowing lines */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-900/60 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-900/60 to-transparent"></div>

        {/* Portal Header */}
        <div className="bg-black border-b border-[#1a1a1a] px-6 py-8 text-center flex flex-col items-center relative z-10">
          <Key className="w-6 h-6 text-red-600 mb-2 animate-pulse" />
          <h3 className="font-serif text-xl sm:text-2xl tracking-[0.25em] font-bold text-white uppercase">
            PORTAL DO PORTADOR DA CHAVE
          </h3>
          <p className="font-sans text-[10px] text-red-700 tracking-[0.3em] uppercase mt-1.5 font-bold">
            CONEXÃO SEGURA ESTABELECIDA COM O RITO FINAL
          </p>
        </div>

        {/* Offer Container */}
        <div className="p-6 md:p-10 flex flex-col items-center text-center relative z-10 space-y-8">
          
          {/* Main Headline Highlights */}
          <div className="space-y-4 max-w-2xl">
            {/* Tag */}
            <a
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-950/30 border border-red-900/40 text-red-500 font-mono text-[10px] tracking-widest uppercase hover:bg-red-900/20 hover:border-red-800 transition-all duration-200"
            >
              <Flame className="w-3.5 h-3.5 text-red-500 animate-pulse" />
              <span>Oferta de Acesso Exclusivo</span>
            </a>

            {/* Highly Highlighted Offer Text */}
            <div className="py-4 px-6 bg-red-950/10 border border-red-900/30 rounded-none relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-2 h-full bg-red-700"></div>
              <span className="font-mono text-[10px] text-zinc-500 tracking-widest uppercase block mb-1">PROMOÇÃO VITALÍCIA LIMITADA</span>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-wide uppercase leading-tight">
                <span className="text-zinc-300">Mais de </span>
                <a href={checkoutUrl} target="_blank" rel="noopener noreferrer" className="hover:text-red-400 transition-colors">
                  <span className="text-red-500 underline decoration-red-700 decoration-2 underline-offset-4 font-extrabold">15 mil livros ocultos</span>
                </a>
                <span className="text-zinc-300"> por apenas </span>
                <a href={checkoutUrl} target="_blank" rel="noopener noreferrer" className="hover:text-red-400 hover:scale-[1.02] active:scale-95 transition-all inline-block">
                  <span className="text-white block sm:inline mt-1 sm:mt-0 font-extrabold text-3xl sm:text-4xl glow-red">
                    R$ 33,90
                  </span>
                </a>
              </h2>
            </div>
            
            <p className="font-serif text-sm sm:text-base text-zinc-300 leading-relaxed italic">
              &ldquo;O conhecimento antigo que atravessou séculos de censura e sombras, agora reunido em um acervo monumental de 32GB de livros digitais e manuscritos raros.&rdquo;
            </p>
          </div>

          {/* Key Advantages / Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl text-left font-serif text-xs text-zinc-400">
            <div className="flex items-start gap-2.5 p-3 bg-black/60 border border-[#151515] hover:border-red-950 transition-colors">
              <CheckCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-zinc-200 block">32 Gigabytes de Puro Conteúdo</strong>
                Grimórios medievais, alta magia, ritos cabalísticos, sociedades secretas e tesouros ocultistas originais.
              </div>
            </div>
            
            <div className="flex items-start gap-2.5 p-3 bg-black/60 border border-[#151515] hover:border-red-950 transition-colors">
              <CheckCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-zinc-200 block">Acesso Permanente e Vitalício</strong>
                Pague uma única vez e explore para sempre, incluindo todas as atualizações e novos livros catalogados.
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 bg-black/60 border border-[#151515] hover:border-red-950 transition-colors">
              <CheckCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-zinc-200 block">Download Imediato e Seguro</strong>
                Servidores rápidos e organizados em câmaras digitais temáticas para você ler em PDF no Kindle, Celular, Tablet ou PC.
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 bg-black/60 border border-[#151515] hover:border-red-950 transition-colors">
              <CheckCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-zinc-200 block">Curadoria Estruturada</strong>
                Esqueça pastas perdidas, links corrompidos ou fóruns abandonados. O acervo está totalmente indexado e traduzido.
              </div>
            </div>
          </div>

          {/* Checkout CTA Area */}
          <div className="w-full max-w-md pt-4 flex flex-col items-center space-y-4">
            <a
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4.5 px-8 border-2 border-red-700 bg-red-950/30 hover:bg-red-800 text-white font-sans text-sm tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer rounded-none font-bold shadow-[0_0_30px_rgba(185,28,28,0.25)] flex items-center justify-center gap-2.5 scale-100 hover:scale-[1.02]"
            >
              <CreditCard className="w-4 h-4 text-red-400" />
              <span>Aderir agora - Acesso Vitalício</span>
              <ArrowRight className="w-4 h-4 text-red-400" />
            </a>

            {/* Sub-Badges of Trust */}
            <div className="flex items-center justify-center gap-6 text-[9px] font-mono text-zinc-500 tracking-wider uppercase">
              <span className="flex items-center gap-1">
                <Shield className="w-3.5 h-3.5 text-zinc-600" />
                Compra 100% Segura
              </span>
              <span className="flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5 text-zinc-600" />
                Entrega via E-mail
              </span>
            </div>
          </div>

          {/* Security Alert Reminder */}
          <div className="w-full max-w-xl border-t border-[#1a1a1a] pt-6 flex flex-col items-center gap-2">
            <Lock className="w-4 h-4 text-zinc-600" />
            <p className="font-serif text-[11px] text-zinc-500 italic">
              Sua transação de gnose e estudos subterrâneos é protegida por criptografia de ponta-a-ponta. Obtenha a clavis definitiva hoje.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
