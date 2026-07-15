/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { motion } from "motion/react";
import * as LucideIcons from "lucide-react";
import { TOPICS, CHAMBERS } from "../data";
import { Topic } from "../types";

export default function TopicsIndex() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);

  // Filter topics based on search query
  const filteredTopics = useMemo(() => {
    if (!searchQuery.trim()) return TOPICS;
    return TOPICS.filter((t) =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  // Find chamber info for the selected topic
  const associatedChamber = useMemo(() => {
    if (!selectedTopic) return null;
    return CHAMBERS.find((c) => c.id === selectedTopic.chamberId) || null;
  }, [selectedTopic]);

  const handleTopicClick = (topic: Topic) => {
    setSelectedTopic(topic);
    // Smooth scroll to results if on mobile
    const el = document.getElementById("search-results-box");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4" id="search-section">
      <div className="bg-[#080808] border border-[#1a1a1a] rounded-none p-6 md:p-8 relative overflow-hidden">
        {/* Aesthetic background design */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-radial from-red-950/5 to-transparent pointer-events-none"></div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Search & Topic Cloud */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-[9px] tracking-[0.3em] text-red-700 font-sans font-bold uppercase mb-1 block">Filtro de Doutrinas</span>
              <h3 className="font-serif text-lg md:text-xl font-bold text-white tracking-wider mb-2">
                O que você procura?
              </h3>
              <p className="font-serif text-sm text-zinc-400">
                Filtre os temas incorporados no acervo para localizar em qual Câmara secreta eles estão armazenados.
              </p>
            </div>

            {/* Search Input Bar */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <LucideIcons.Search className="w-4 h-4 text-zinc-500" />
              </span>
              <input
                type="text"
                placeholder="Ex: Cabala, Vampirismo, Grimórios, Luciferianismo..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-black border border-[#1a1a1a] focus:border-red-800 focus:ring-0 text-stone-100 placeholder-stone-600 rounded-none font-sans text-sm transition-all focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-stone-500 hover:text-stone-300"
                >
                  <LucideIcons.X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Topic Cloud */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] text-zinc-500 tracking-widest uppercase">
                  Temas Catalogados ({filteredTopics.length})
                </span>
                {selectedTopic && (
                  <button
                    onClick={() => setSelectedTopic(null)}
                    className="font-mono text-[9px] text-red-700 hover:underline tracking-wider uppercase font-bold"
                  >
                    Limpar Seleção
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2 max-h-[220px] overflow-y-auto p-3 border border-[#151515] bg-black rounded-none custom-scrollbar">
                {filteredTopics.length > 0 ? (
                  filteredTopics.map((topic) => {
                    const isSelected = selectedTopic?.name === topic.name;
                    return (
                      <button
                        key={topic.name}
                        onClick={() => handleTopicClick(topic)}
                        className={`text-xs font-serif px-3 py-1.5 rounded-none transition-all duration-150 border cursor-pointer ${
                          isSelected
                            ? "bg-red-950/20 text-red-400 border-red-800"
                            : "bg-[#0c0a09]/40 text-zinc-400 border-[#1a1a1a] hover:border-zinc-700 hover:text-stone-200"
                        }`}
                      >
                        {topic.name}
                      </button>
                    );
                  })
                ) : (
                  <div className="w-full py-8 text-center font-serif text-sm text-zinc-600">
                    Nenhum manuscrito correspondente nos arquivos públicos.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Lore Reveal Box */}
          <div className="lg:col-span-5 h-full flex flex-col" id="search-results-box">
            <div className="border border-[#1a1a1a] bg-black rounded-none p-6 flex-1 flex flex-col justify-between min-h-[300px] relative">
              
              {/* Corner brackets aesthetic */}
              <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#1a1a1a]"></div>
              <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-[#1a1a1a]"></div>
              <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-[#1a1a1a]"></div>
              <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#1a1a1a]"></div>

              {selectedTopic && associatedChamber ? (
                <div className="space-y-4 flex flex-col justify-between h-full">
                  <div>
                    <span className="font-mono text-[9px] tracking-widest text-red-700 uppercase block font-bold">
                      MANUSCRITOS ENCONTRADOS
                    </span>
                    <h4 className="font-serif text-2xl text-white font-bold tracking-wider mt-1 mb-3">
                      {selectedTopic.name}
                    </h4>
                    
                    <div className="w-full h-px bg-[#1a1a1a] my-3"></div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2.5">
                        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Localização:</span>
                        <span className="text-[10px] font-mono text-red-500 font-bold uppercase tracking-wider">
                          {associatedChamber.name}
                        </span>
                      </div>
                      
                      <p className="font-serif text-sm text-zinc-300 leading-relaxed italic pt-1">
                        &ldquo;Os tratados sobre <strong>{selectedTopic.name}</strong> estão salvaguardados em formato PDF, fac-símiles em alta fidelidade e estudos comentados dentro de nosso acervo de 32GB de livros em PDF.&rdquo;
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#1a1a1a] mt-4">
                    <button
                      onClick={() => {
                        const targetChambers = document.getElementById("chambers-section");
                        if (targetChambers) targetChambers.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="w-full py-3 bg-[#080808] hover:bg-[#101010] text-zinc-300 hover:text-white font-mono text-[10px] rounded-none border border-[#1a1a1a] tracking-widest transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>ADENTRAR CÂMARA DE SALVAGUARDA</span>
                      <LucideIcons.ArrowRight className="w-3.5 h-3.5 text-red-700" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
                  <LucideIcons.Sparkles className="w-8 h-8 text-zinc-800 mb-3" />
                  <h4 className="font-sans text-zinc-500 text-[10px] font-bold tracking-widest mb-1 uppercase">
                    Selecione um Tema
                  </h4>
                  <p className="font-serif text-xs text-zinc-600 max-w-[240px] leading-relaxed">
                    Clique em qualquer palavra de poder à esquerda para consultar sua câmara de destino e detalhes de indexação.
                  </p>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
