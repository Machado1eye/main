/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import * as LucideIcons from "lucide-react";
import { CHAMBERS } from "../data";
import { Chamber, Book } from "../types";

// Dynamic Icon Renderer
const IconRenderer = ({ name, className }: { name: string; className?: string }) => {
  const IconComponent = (LucideIcons as any)[name];
  if (!IconComponent) return <LucideIcons.Book className={className} />;
  return <IconComponent className={className} />;
};

interface ChambersExplorerProps {
  onGetKeyClick: () => void;
}

export default function ChambersExplorer({ onGetKeyClick }: ChambersExplorerProps) {
  const [selectedChamber, setSelectedChamber] = useState<Chamber | null>(null);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const handleChamberClick = (chamber: Chamber) => {
    setSelectedChamber(chamber);
    setSelectedBook(null); // Reset book selection when changing chambers
  };

  return (
    <div className="w-full" id="chambers-section">
      {/* Intro Subtitle */}
      <div className="text-center mb-12">
        <span className="text-[10px] tracking-[0.4em] text-red-700 font-sans font-bold uppercase mb-2 block">
          Catálogo Esotérico de Estudo
        </span>
        <h2 className="font-serif text-3xl md:text-5xl text-white font-black leading-none tracking-tighter uppercase mb-4">
          As Câmaras da Biblioteca
        </h2>
        <div className="w-24 h-px bg-red-800 mx-auto mb-4"></div>
        <p className="text-zinc-400 font-serif max-w-2xl mx-auto italic text-lg leading-relaxed">
          A Biblioteca do Diabo não é uma livraria comum. Ela é estruturada como um conjunto de câmaras simbólicas, cada uma voltada para uma forma de contato com o oculto.
        </p>
      </div>

      {/* Grid of Chambers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto px-4">
        {CHAMBERS.map((chamber) => (
          <motion.div
            key={chamber.id}
            onClick={() => handleChamberClick(chamber)}
            className="group relative cursor-pointer bg-[#080808] border border-[#1a1a1a] hover:border-red-800 rounded-none p-6 overflow-hidden transition-all duration-300 flex flex-col justify-between h-[280px]"
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
          >
            {/* Ambient hover red gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-red-950/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Top Info */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-black border border-[#151515] rounded-none group-hover:border-red-800/40 group-hover:bg-[#080808] transition-colors duration-300">
                  <IconRenderer name={chamber.icon} className="w-5 h-5 text-red-700 group-hover:text-red-500 transition-colors duration-300" />
                </div>
                <span className="font-mono text-[9px] text-zinc-600 tracking-widest group-hover:text-zinc-500">
                  [{chamber.id.toUpperCase()}]
                </span>
              </div>

              <h3 className="font-serif text-lg font-bold text-white group-hover:text-red-500 transition-colors duration-300 tracking-wide mb-3">
                {chamber.name}
              </h3>

              <p className="font-serif text-sm text-zinc-400 group-hover:text-zinc-300 transition-colors duration-300 line-clamp-3 leading-relaxed">
                {chamber.description}
              </p>
            </div>

            {/* Bottom action indicator */}
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-500 group-hover:text-red-500 transition-colors duration-300 mt-4 pt-4 border-t border-[#1a1a1a]">
              <span className="uppercase tracking-widest">Adentrar Câmara</span>
              <LucideIcons.ArrowRight className="w-3 h-3 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Expanded Chamber View Portal (AnimatePresence Overlay) */}
      <AnimatePresence>
        {selectedChamber && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md overflow-y-auto"
            onClick={() => setSelectedChamber(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ duration: 0.25 }}
              className="bg-[#050505] border-4 border-[#1a1a1a] rounded-none max-w-5xl w-full p-6 md:p-8 overflow-hidden relative shadow-2xl shadow-black"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedChamber(null)}
                className="absolute top-6 right-6 p-2 bg-black border border-[#1a1a1a] text-zinc-500 hover:text-red-500 hover:border-red-900 rounded-none transition-all duration-200 z-10"
              >
                <LucideIcons.X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative">
                
                {/* Left Side: Chamber Lore & Key Call To Action */}
                <div className="lg:col-span-5 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#1a1a1a] pb-6 lg:pb-0 lg:pr-8">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2.5 bg-black border border-[#1a1a1a] rounded-none">
                        <IconRenderer name={selectedChamber.icon} className="w-6 h-6 text-red-700" />
                      </div>
                      <span className="font-sans text-[9px] tracking-[0.3em] font-bold text-red-700 uppercase">Câmara de Estudo</span>
                    </div>

                    <h3 className="font-serif text-2xl md:text-3xl font-black text-white tracking-wide mb-4 uppercase">
                      {selectedChamber.name}
                    </h3>

                    <p className="font-serif text-zinc-300 leading-relaxed text-[15px] italic mb-6">
                      &ldquo;{selectedChamber.previewContent}&rdquo;
                    </p>
                  </div>

                  {/* Vault teaser CTA */}
                  <div className="bg-[#080808] border border-[#1a1a1a] rounded-none p-5 mt-auto">
                    <div className="flex items-center gap-2 mb-2 text-red-700">
                      <LucideIcons.Lock className="w-3.5 h-3.5" />
                      <span className="font-sans text-[10px] tracking-widest font-bold uppercase">Acervo Restrito</span>
                    </div>
                    <p className="text-xs font-serif text-zinc-400 mb-4 leading-relaxed">
                      Esta câmara contém uma seleção de grimórios raros e manuscritos históricos em alta resolução dentro de nosso acervo de 32GB de livros em PDF.
                    </p>
                    <a
                      href="https://pay.cakto.com.br/3bgkqwg_974477"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full block text-center py-3 border border-red-900 bg-red-950/20 text-white font-sans text-xs tracking-widest uppercase hover:bg-red-800 transition-colors cursor-pointer rounded-none font-semibold shadow-md"
                    >
                      Reivindicar minha chave
                    </a>
                  </div>
                </div>

                {/* Right Side: Ancient Manuscripts Shelf */}
                <div className="lg:col-span-7 flex flex-col">
                  <h4 className="font-sans text-[10px] tracking-[0.2em] font-bold text-zinc-500 mb-4 flex items-center gap-2">
                    <LucideIcons.BookMarked className="w-3.5 h-3.5 text-red-700" />
                    MANUSCRITOS CATALOGADOS (PRÉ-VISUALIZAÇÃO)
                  </h4>

                  {/* Grid or List of Books */}
                  <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                    {selectedChamber.books.map((book, idx) => {
                      const isSelected = selectedBook?.title === book.title;
                      return (
                        <div
                          key={idx}
                          onClick={() => setSelectedBook(isSelected ? null : book)}
                          className={`p-4 rounded-none cursor-pointer transition-all border duration-200 ${
                            isSelected
                              ? "bg-black border-red-900/60"
                              : "bg-[#080808] border-[#151515] hover:border-zinc-800"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <div>
                              <h5 className="font-serif font-bold text-sm text-white">
                                {book.title}
                              </h5>
                              <span className="text-[11px] text-zinc-500 font-serif">
                                Por {book.author} &bull; {book.period}
                              </span>
                            </div>
                            <span
                              className={`text-[9px] font-mono px-2 py-0.5 rounded-none border tracking-widest uppercase shrink-0 ${
                                book.rarity === "Proibido"
                                  ? "bg-red-950/30 text-red-400 border-red-900/40"
                                  : book.rarity === "Manuscrito Oculto"
                                  ? "bg-stone-900/60 text-stone-400 border-stone-800"
                                  : "bg-stone-950/80 text-stone-400 border-stone-900"
                              }`}
                            >
                              {book.rarity}
                            </span>
                          </div>

                          {/* Collapse content */}
                          <AnimatePresence initial={false}>
                            {isSelected && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25 }}
                                className="overflow-hidden"
                              >
                                <div className="pt-3 border-t border-stone-900 mt-2">
                                  <p className="font-serif text-sm text-stone-300 leading-relaxed italic mb-3">
                                    {book.description}
                                  </p>
                                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono text-stone-500">
                                    <span>Idioma Original: <strong className="text-stone-300">{book.language}</strong></span>
                                    <span>ID de Registro: <strong className="text-stone-300">BD-{selectedChamber.id.slice(0,3).toUpperCase()}-00{idx+1}</strong></span>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          {!isSelected && (
                            <span className="text-[11px] text-amber-700 font-mono hover:text-amber-600 flex items-center gap-1 mt-1 transition-colors">
                              <LucideIcons.Eye className="w-3.5 h-3.5" />
                              Ler ficha técnica do pergaminho
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Warning label */}
                  <div className="mt-5 text-[11px] font-mono text-stone-600 text-center italic border-t border-stone-950 pt-4">
                    &ldquo;Nem todo conhecimento clama por visualização pública. Estude com precaução.&rdquo;
                  </div>
                </div>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
