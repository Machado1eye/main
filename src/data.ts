/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Chamber, Topic } from "./types";

export const CHAMBERS: Chamber[] = [
  {
    id: "grimorios",
    name: "Câmara dos Grimórios",
    icon: "BookOpen",
    description: "Sistemas, fórmulas, rituais, operações mágicas e estruturas cerimoniais clássicas.",
    previewContent: "Uma abóbada contendo os registros de conjuração prática que atravessaram os séculos. Aqui jaz o elo entre a vontade humana e as inteligências que operam além da matéria, estruturados sob rígidos protocolos cerimoniais.",
    books: [
      {
        title: "Clavicula Salomonis (A Chave de Salomão)",
        author: "Atribuído ao Rei Salomão",
        period: "Século XIV (Manuscritos medievais)",
        language: "Latim / Italiano",
        description: "O mais influente grimório de magia salomônica. Contém descrições detalhadas de pentáculos planetários, consagrações de ferramentas e métodos de invocação de anjos e espíritos.",
        rarity: "Raro"
      },
      {
        title: "Le Dragon Rouge (O Dragão Vermelho)",
        author: "Desconhecido (Cópia atribuída a Alibeck)",
        period: "Século XVI (Publicado em 1517/1822)",
        language: "Francês Antigo",
        description: "Também conhecido como 'Grand Grimoire', é considerado um dos tratados de magia ritual mais severos. Contém pactos de sangue e as chaves para evocar Lucifúgio Rofocale.",
        rarity: "Proibido"
      },
      {
        title: "Liber Razielis Archangeli (O Livro do Arcanjo Raziel)",
        author: "Atribuição Hebraica Tradicional",
        period: "Século XIII (Compilação Afonso X)",
        language: "Hebraico / Latim",
        description: "Tratado profundo de cosmologia mística, astrologia talismânica e as 72 letras divinas que sustentam a criação. Revelado, segundo a lenda, a Adão após a queda.",
        rarity: "Manuscrito Oculto"
      }
    ]
  },
  {
    id: "gnose",
    name: "Câmara da Gnose",
    icon: "Sparkles",
    description: "Textos sobre a queda, centelha divina, arcontes, demiurgo e salvação pelo conhecimento divino.",
    previewContent: "A gnose é a revolta espiritual contra as amarras do mundo material. Esta câmara reúne os ensinamentos heréticos daqueles que recusaram o criador deste plano (Demiurgo) em nome do Deus Incognoscível, buscando resgatar a centelha divina prisioneira na carne.",
    books: [
      {
        title: "Pistis Sophia (Fé Sabedoria)",
        author: "Escribas Gnósticos Valentinianos",
        period: "Século IV d.C. (Manuscrito Askew)",
        language: "Copta",
        description: "Obra monumental que relata diálogos pós-ressurreição do Salvador. Descreve a jornada de arrependimento e ascensão de Sophia, a personificação da sabedoria que caiu nas trevas.",
        rarity: "Manuscrito Oculto"
      },
      {
        title: "Apócrifo de João (Codex de Nag Hammadi)",
        author: "Tradicionalmente atribuído a João, o Discípulo",
        period: "Século IV d.C. (Descoberto em 1945)",
        language: "Copta / Tradução Grega",
        description: "Um dos pilares do gnosticismo setiano. Revela a cosmologia secreta, a criação dos arcontes por Yaldabaoth (o falso criador) e a salvação humana pela gnose.",
        rarity: "Selo Rompido"
      },
      {
        title: "Liber Hermetis d'Astrologie Gnóstica",
        author: "Hermetistas de Alexandria",
        period: "Século II d.C.",
        language: "Grego de Alexandria",
        description: "Mapeamento das esferas planetárias como prisões psíquicas e as senhas místicas necessárias para que a alma transpusesse os Arcontes do Destino cósmico.",
        rarity: "Raro"
      }
    ]
  },
  {
    id: "hermetismo",
    name: "Câmara Hermética",
    icon: "ShieldAlert",
    description: "Alquimia, princípios cósmicos, correspondências e filosofia hermética antiga.",
    previewContent: "As chaves do Três Vezes Grande. Sob as colunas do Hermetismo, o universo é visto como mente, onde cada nível de existência se correlaciona sob a lei da correspondência. Aqui repousa o tratado da Grande Obra: a transmutação do homem de chumbo em ouro espiritual.",
    books: [
      {
        title: "Corpus Hermeticum",
        author: "Atribuído a Hermes Trismegisto",
        period: "Séculos II e III d.C. (Traduzido por Ficino)",
        language: "Grego / Latim",
        description: "Coleção de 17 tratados que estabelecem as bases da tradição hermética ocidental, discutindo a natureza de Deus, a mente divina (Nous) e a imortalidade da alma.",
        rarity: "Raro"
      },
      {
        title: "The Emerald Tablet (A Tábula de Esmeralda)",
        author: "Hermes Trismegisto (Tradicional)",
        period: "Século VIII d.C. (Origem siríaca/árabe)",
        language: "Árabe / Latim Medieval",
        description: "O texto hermético mais famoso do mundo. Uma única folha que sintetiza em poucas linhas as leis da alquimia e o princípio supremo das correspondências universais.",
        rarity: "Manuscrito Oculto"
      },
      {
        title: "Atalanta Fugiens (Emblemas Alquímicos)",
        author: "Michael Maier",
        period: "1617 (Oppenheim)",
        language: "Latim",
        description: "Obra-prima da alquimia renascentista contendo 50 gravuras místicas intrincadas, acompanhadas de fugas musicais e epigramas poéticos revelando as etapas da Pedra Filosofal.",
        rarity: "Selo Rompido"
      }
    ]
  },
  {
    id: "demonologia",
    name: "Câmara Demonológica",
    icon: "Skull",
    description: "Sistemas, catalogação de hierarquias, nomes, símbolos e forças liminares.",
    previewContent: "O estudo das forças da Sombra e dos espíritos liminares. Longe da visão simplista do mal dogmático, esta câmara aborda as hierarquias espirituais, os nomes e as assinaturas energéticas de entidades que governam os recantos ocultos do macrocosmo.",
    books: [
      {
        title: "Pseudomonarchia Daemonum (Falsa Monarquia dos Demônios)",
        author: "Johann Weyer",
        period: "1577 (Apêndice de De Praestigiis Daemonum)",
        language: "Latim",
        description: "Um catálogo sistemático e acadêmico que descreve as personalidades, títulos, legiões de comando e as horas exatas para a conjuração de 68 espíritos sublonares.",
        rarity: "Raro"
      },
      {
        title: "Compendium Maleficarum",
        author: "Francesco Maria Guazzo",
        period: "1608 (Milão)",
        language: "Latim",
        description: "Um manual ilustrado de demonologia judicial. Detalha a perspectiva renascentista das dinâmicas das cortes espirituais sombrias, pactos implícitos e ritos proibidos.",
        rarity: "Raro"
      },
      {
        title: "Dictionaire Infernal",
        author: "Jacques Auguste Simon Collin de Plancy",
        period: "1818 (Paris - Edição Ilustrada de 1863)",
        language: "Francês",
        description: "Enciclopédia demonológica com 69 retratos clássicos de entidades e reis infernais desenhados por Louis Breton. O mais visual de todos os manuais heréticos.",
        rarity: "Selo Rompido"
      }
    ]
  },
  {
    id: "mao-esquerda",
    name: "Câmara da Mão Esquerda",
    icon: "Moon",
    description: "Luciferianismo, satanismo simbólico, antinomia ativa e soberania espiritual do Eu.",
    previewContent: "O Caminho do Autodivinização. Enquanto a Mão Direita prega a submissão e a fusão com o Criador, a Mão Esquerda escolhe a separação, a autossuficiência e a ascensão individual. Esta câmara abriga a filosofia dos heréticos libertos, da oposição consciente e do despertar da Sombra.",
    books: [
      {
        title: "Liber Azerate (O Livro do Caos Anticósmico)",
        author: "Frater Nemidial (MLO)",
        period: "2002 (Suécia)",
        language: "Sueco / Tradução Portuguesa",
        description: "Estudo prático-filosófico do Caos Anticósmico. Detalha os rituais das onze chaves de opulência e a quebra das barreiras da ilusão demiúrgica criada no tempo.",
        rarity: "Proibido"
      },
      {
        title: "The Philosophy of Luciferianism (A Centelha Prometeica)",
        author: "Doutrinadores da Golden Dawn (Ala Oculta)",
        period: "Século XIX (Tratados privados)",
        language: "Alemão / Inglês",
        description: "Estudo intelectual da figura de Lúcifer como portador da gnose e doadora da luz intelectual para a humanidade, recusando a escravidão cega das crenças dogmáticas.",
        rarity: "Manuscrito Oculto"
      },
      {
        title: "Compêndio de Antinomia Ativa",
        author: "Diversos Adeptos da Sombra",
        period: "Século XX",
        language: "Português",
        description: "Práticas e doutrinas da corrente de oposição iniciática. Ensina o uso estratégico de quebras comportamentais conscientes para libertar a psique do condicionamento social.",
        rarity: "Selo Rompido"
      }
    ]
  },
  {
    id: "artes-divinatorias",
    name: "Câmara das Artes Divinatórias",
    icon: "Compass",
    description: "Tarot, astrologia iniciática, numerologia, simbolismo sagrado e oráculos antigos.",
    previewContent: "Mapear o invisível e interpretar os fios ocultos do destino. Nesta câmara, os oráculos não são meros joguetes de curiosidade, mas complexos sistemas matemáticos, cabalísticos e psicológicos criados para decifrar a mente subconsciente e os fluxos cósmicos.",
    books: [
      {
        title: "The Book of Thoth (O Livro de Thoth)",
        author: "Aleister Crowley",
        period: "1944 (Londres)",
        language: "Inglês",
        description: "A mais profunda e monumental explicação filosófica sobre o Tarot de Thoth, correlacionando astrologia, Cabala hermética e a fórmula da magia elemental moderna.",
        rarity: "Raro"
      },
      {
        title: "De Umbris Idearum (Sobre as Sombras das Ideias)",
        author: "Giordano Bruno",
        period: "1582 (Paris)",
        language: "Latim",
        description: "O tratado revolucionário sobre a arte da memória e adivinhação geomântica. Ensina a criar 'rodas mnêmicas' internas baseadas no zodíaco para alcançar a iluminação mental.",
        rarity: "Manuscrito Oculto"
      },
      {
        title: "Tetrabiblos (Mapeamento do Destino Celeste)",
        author: "Cláudio Ptolomeu",
        period: "Século II d.C.",
        language: "Grego Antigo",
        description: "A bíblia da astrologia tradicional clássica. Sistematiza as influências dos planetas e estrelas fixas sobre a biografia humana, o clima e a queda de impérios.",
        rarity: "Raro"
      }
    ]
  },
  {
    id: "tradicoes-antigas",
    name: "Câmara das Tradições Antigas",
    icon: "Flame",
    description: "Egito antigo, mitologias pagãs, mistérios teúrgicos e religiões comparadas.",
    previewContent: "A raiz de toda crença moderna. Antes do esmagamento cultural das religiões monoteístas estatais, existia uma vasta constelação de mistérios sagrados ligados aos ciclos terrestres, aos deuses ctônicos e ao Sol Negro. Resgate os mapas que outrora guiaram dinastias inteiras.",
    books: [
      {
        title: "O Livro dos Mortos do Antigo Egito (Papiro de Ani)",
        author: "Sacerdotes de Tebas",
        period: "c. 1250 a.C.",
        language: "Hieróglifos Egípcios / Tradução",
        description: "Fórmulas, magias de proteção, amuletos virtuais e senhas secretas para atravessar o Duat (submundo egípcio) e vencer o julgamento da pesagem do coração por Anúbis.",
        rarity: "Selo Rompido"
      },
      {
        title: "Os Oráculos Caldeus",
        author: "Juliano, o Caldeu",
        period: "Século II d.C.",
        language: "Grego",
        description: "A bíblia espiritual dos neoplatônicos e teurgistas gregos. Um poema místico que descreve o fogo sagrado, a Alma do Mundo (Hécate) e os meios de elevar a alma humana à deidade.",
        rarity: "Manuscrito Oculto"
      },
      {
        title: "Edda em Prosa (Os Mistérios das Runas)",
        author: "Snorri Sturluson",
        period: "Século XIII (c. 1220)",
        language: "Nórdico Antigo",
        description: "A compilação mais importante das lendas de criação, deuses do panteão nórdico e as leis rúnicas recebidas por Odin pendurado no freixo do mundo Yggdrasil.",
        rarity: "Raro"
      }
    ]
  },
  {
    id: "arquivos-brutos",
    name: "Câmara dos Arquivos Brutos",
    icon: "Folder",
    description: "Textos raros, manuscritos fragmentados, compilações históricas e o abismo do acervo.",
    previewContent: "O verdadeiro labirinto subterrâneo. Aqui repousam os fragmentos brutos, digitalizações raras de bibliotecas fechadas, fóruns criptografados do início da internet e documentos desestruturados. Uma zona de completo mistério reservada para aqueles com discernimento aguçado.",
    books: [
      {
        title: "Codex Gigas (A Bíblia do Diabo)",
        author: "Monge Herman, o Recluso (lenda)",
        period: "Século XIII (c. 1229)",
        language: "Latim",
        description: "O maior manuscrito medieval remanescente do mundo. Famoso por sua colossal ilustração colorida do Diabo em página inteira e conjurações de cura física e purificação astral.",
        rarity: "Proibido"
      },
      {
        title: "O Manuscrito Voynich (Manuscrito MS 408)",
        author: "Desconhecido",
        period: "Século XV (Datação por Carbono-14)",
        language: "Criptograma Indecifrável",
        description: "O livro mais enigmático da história humana. Repleto de diagramas astronômicos bizarros, plantas inexistentes neste planeta e uma escrita fluida que ninguém conseguiu traduzir.",
        rarity: "Manuscrito Oculto"
      },
      {
        title: "Papiros Mágicos Gregos (PGM)",
        author: "Praticantes do Egito Helenístico",
        period: "Século II a.C. ao Século V d.C.",
        language: "Grego Koiné / Copta",
        description: "Coleção preciosa de feitiços folclóricos reais de camponeses, amuletos cotidianos, exorcismos sincréticos e fórmulas de poder que misturam nomes egípcios, judeus e gregos.",
        rarity: "Selo Rompido"
      }
    ]
  }
];

export const TOPICS: Topic[] = [
  { name: "Cabala", chamberId: "hermetismo" },
  { name: "Hermetismo", chamberId: "hermetismo" },
  { name: "Tarot", chamberId: "artes-divinatorias" },
  { name: "Ocultismo", chamberId: "grimorios" },
  { name: "Wicca", chamberId: "grimorios" },
  { name: "Maçonaria", chamberId: "tradicoes-antigas" },
  { name: "Sociedades Secretas", chamberId: "tradicoes-antigas" },
  { name: "Xamanismo", chamberId: "tradicoes-antigas" },
  { name: "Grimórios", chamberId: "grimorios" },
  { name: "Templários", chamberId: "tradicoes-antigas" },
  { name: "Luciferianismo", chamberId: "mao-esquerda" },
  { name: "Magia Sexual", chamberId: "mao-esquerda" },
  { name: "Rituais", chamberId: "grimorios" },
  { name: "Umbanda", chamberId: "tradicoes-antigas" },
  { name: "Quimbanda", chamberId: "mao-esquerda" },
  { name: "Egito Antigo", chamberId: "tradicoes-antigas" },
  { name: "Numerologia", chamberId: "artes-divinatorias" },
  { name: "Mediunidade", chamberId: "artes-divinatorias" },
  { name: "Reiki", chamberId: "hermetismo" },
  { name: "Magnetismo", chamberId: "hermetismo" },
  { name: "Vampirismo", chamberId: "demonologia" },
  { name: "Defesa Astral", chamberId: "demonologia" },
  { name: "Plantas de Poder", chamberId: "grimorios" },
  { name: "Mitologias", chamberId: "tradicoes-antigas" },
  { name: "Mudras", chamberId: "hermetismo" },
  { name: "Celtas", chamberId: "tradicoes-antigas" },
  { name: "Espiritismo", chamberId: "artes-divinatorias" },
  { name: "Ufologia", chamberId: "arquivos-brutos" },
  { name: "Espionagem Oculta", chamberId: "arquivos-brutos" },
  { name: "Cristais", chamberId: "hermetismo" },
  { name: "Rosacruz", chamberId: "hermetismo" },
  { name: "Simbolismo", chamberId: "artes-divinatorias" },
  { name: "Feng Shui", chamberId: "hermetismo" },
  { name: "Budismo Esotérico", chamberId: "gnose" },
  { name: "PNL", chamberId: "arquivos-brutos" }
];
