import { useState, useEffect } from "react";

const WEEKS_DATA = [
  {
    id: 1, title: "Pré-socráticos e Sócrates", period: "Antiguidade", priority: "baixa",
    enem_tip: "Questões sobre pré-socráticos geralmente pedem o conceito de arché e o contraste entre Heráclito (devir) e Parmênides (imutabilidade). Sócrates quase sempre aparece via maiêutica.",
    topics: [
      "Conceito de arché: o princípio de todas as coisas",
      "Tales, Anaximandro e Anaxímenes (escola de Mileto)",
      "Heráclito: o devir, o logos e os opostos",
      "Parmênides: o ser imutável e a via da verdade",
      "Pitágoras: número, harmonia e alma",
      "Sofistas: relativismo moral e retórica",
      "Sócrates: ironia socrática e a maiêutica ⭐",
      "'Conhece-te a ti mesmo' e o autoconhecimento"
    ]
  },
  {
    id: 2, title: "Platão", period: "Antiguidade", priority: "alta",
    enem_tip: "O Mito da Caverna é um dos temas mais cobrados em todo o ENEM. Domine a alegoria completa e sua relação com educação e a busca pela verdade. A teoria das ideias também aparece bastante.",
    topics: [
      "Mundo sensível vs. Mundo das Ideias/Inteligível",
      "Teoria das Ideias: formas perfeitas e imutáveis",
      "Mito da Caverna — alegoria da educação ⭐⭐",
      "Alegoria da linha: graus do conhecimento",
      "A República: justiça e a cidade ideal",
      "As três classes sociais: guerreiros, filósofos, artesãos",
      "A alma tripartite: racional, irascível, concupiscível",
      "Anamnese: o conhecimento como reminiscência"
    ]
  },
  {
    id: 3, title: "Aristóteles — Ética e Política", period: "Antiguidade", priority: "media",
    enem_tip: "Eudaimonia (felicidade como fim último) e a virtude como meio-termo são os pontos mais cobrados. 'O homem é um animal político' aparece muito em questões de ciências humanas integradas.",
    topics: [
      "Eudaimonia: a felicidade como bem supremo ⭐",
      "Virtude como meio-termo (mesotes)",
      "Ética a Nicômaco: virtudes morais e intelectuais",
      "Phronesis: a prudência prática",
      "Zôon politikon: o homem como animal político ⭐",
      "Formas de governo: monarquia, aristocracia, república",
      "A amizade (philia) como virtude social"
    ]
  },
  {
    id: 4, title: "Aristóteles — Lógica e Metafísica", period: "Antiguidade", priority: "baixa",
    enem_tip: "Silogismo e as quatro causas são os pontos que mais aparecem. Saiba diferenciar Aristóteles de Platão — essa comparação é clássica no ENEM.",
    topics: [
      "Lógica aristotélica: o silogismo ⭐",
      "Princípios lógicos: identidade, não-contradição, terceiro excluído",
      "Forma e matéria: hilemorfismo",
      "As quatro causas: material, formal, eficiente e final ⭐",
      "Ato e potência",
      "Substância, essência e acidente",
      "Aristóteles vs. Platão: principais diferenças"
    ]
  },
  {
    id: 5, title: "Filosofia Medieval", period: "Medieval", priority: "baixa",
    enem_tip: "A relação fé e razão é o eixo central. Questões cobram a síntese entre a filosofia grega (Platão/Aristóteles) e o pensamento cristão. Tomás de Aquino é o mais cobrado.",
    topics: [
      "Contexto: queda de Roma e ascensão do Cristianismo",
      "Patrística: Santo Agostinho",
      "Agostinho: iluminação divina e Cidade de Deus vs. Cidade dos Homens",
      "Escolástica: fé em busca de compreensão (fides quaerens intellectum)",
      "São Tomás de Aquino: síntese entre fé e razão ⭐",
      "As cinco vias para a existência de Deus",
      "Universais: realismo vs. nominalismo (Ockham)"
    ]
  },
  {
    id: 6, title: "Renascimento e Início da Modernidade", period: "Moderna", priority: "media",
    enem_tip: "Maquiavel é muito cobrado — a separação entre ética e política é o conceito-chave. Bacon aparece em questões sobre método científico e indução. Contextualize com o Renascimento.",
    topics: [
      "Humanismo: o homem como centro do pensamento",
      "Maquiavel: O Príncipe e o poder político ⭐",
      "Virtù, fortuna e razão de Estado",
      "A separação entre ética e política ⭐",
      "Francis Bacon: método indutivo e os Quatro Ídolos",
      "Revolução Científica: Copérnico, Galileu, Kepler",
      "A ruptura com o pensamento medieval"
    ]
  },
  {
    id: 7, title: "Racionalismo — Descartes", period: "Moderna", priority: "media",
    enem_tip: "O cogito ergo sum e a dúvida metódica são clássicos de prova. Entenda o método cartesiano em quatro etapas e o dualismo mente/corpo. O Discurso do Método é a obra-chave.",
    topics: [
      "Contexto: crise do conhecimento no século XVII",
      "Dúvida metódica e dúvida hiperbólica",
      "O gênio maligno e o problema do ceticismo",
      "Cogito ergo sum: a primeira certeza ⭐",
      "Dualismo: res cogitans (mente) e res extensa (corpo) ⭐",
      "Método cartesiano: evidência, análise, síntese, enumeração",
      "Racionalismo: razão como fonte do conhecimento verdadeiro"
    ]
  },
  {
    id: 8, title: "Empirismo", period: "Moderna", priority: "media",
    enem_tip: "O empirismo aparece em contraste com o racionalismo. Locke (tabula rasa) e Hume (crítica à causalidade e indução) são os mais cobrados. Berkeley é menos frequente.",
    topics: [
      "Empirismo: a experiência como fonte do conhecimento",
      "John Locke: tabula rasa e ideias primárias/secundárias ⭐",
      "Locke: ideias simples e complexas",
      "George Berkeley: esse est percipi (ser é ser percebido)",
      "David Hume: ceticismo e crítica à causalidade ⭐",
      "Hume: o problema da indução",
      "Racionalismo vs. Empirismo: síntese kantiana à frente"
    ]
  },
  {
    id: 9, title: "Contrato Social I — Hobbes e Locke", period: "Moderna", priority: "alta",
    enem_tip: "Contrato social é um dos temas mais recorrentes do ENEM. Memorize as diferenças: estado de natureza para cada pensador, o que cedem ao Estado e a forma de governo resultante.",
    topics: [
      "O que é o contrato social? Contexto e conceito ⭐",
      "Hobbes: 'guerra de todos contra todos' no estado de natureza",
      "Hobbes: o Leviatã e o absolutismo ⭐",
      "Hobbes: segurança em troca de liberdade total",
      "Locke: estado de natureza relativamente pacífico",
      "Locke: direitos naturais inalienáveis (vida, liberdade, propriedade) ⭐",
      "Locke: governo limitado e direito de resistência à tirania"
    ]
  },
  {
    id: 10, title: "Contrato Social II — Rousseau e Montesquieu", period: "Moderna", priority: "alta",
    enem_tip: "Rousseau é cobradíssimo. Domine 'bom selvagem', vontade geral e corrupção pela civilização. Montesquieu e a separação de poderes aparecem em questões sobre democracia e Estado.",
    topics: [
      "Rousseau: o bom selvagem e a bondade natural ⭐",
      "A corrupção do homem pela civilização e propriedade privada",
      "Vontade geral vs. vontade de todos ⭐",
      "Rousseau: democracia direta e soberania popular",
      "O Contrato Social de Rousseau: igualdade e liberdade",
      "Montesquieu: O Espírito das Leis",
      "A separação dos três poderes: executivo, legislativo, judiciário ⭐"
    ]
  },
  {
    id: 11, title: "Iluminismo", period: "Moderna", priority: "alta",
    enem_tip: "O Iluminismo é tema transversal que conecta filosofia, história e sociologia. Entenda seus princípios gerais e a relação com a Revolução Francesa e as independências americanas.",
    topics: [
      "Características: razão, progresso, liberdade, tolerância ⭐",
      "Sapere aude: 'ousa saber' (Kant)",
      "Crítica à Igreja, ao obscurantismo e ao absolutismo",
      "A Enciclopédia: Diderot e d'Alembert",
      "Voltaire: liberdade de expressão e crítica religiosa",
      "Iluminismo e Revolução Francesa (1789) ⭐",
      "Influência nas independências da América"
    ]
  },
  {
    id: 12, title: "Kant", period: "Moderna", priority: "alta",
    enem_tip: "Kant é dos mais cobrados. O imperativo categórico cai direto nas questões. Entenda também a síntese crítica entre empirismo e racionalismo. 'Agir pelo dever' é a frase central.",
    topics: [
      "A 'revolução copernicana' de Kant na filosofia",
      "Juízos analíticos vs. sintéticos; a priori vs. a posteriori",
      "Fenômeno (aparência) e noumeno (coisa-em-si)",
      "Espaço e tempo como formas puras da intuição",
      "Imperativo categórico: age só por máximas universalizáveis ⭐⭐",
      "Imperativo hipotético vs. categórico",
      "Autonomia moral, dignidade e o reino dos fins ⭐"
    ]
  },
  {
    id: 13, title: "Marx e Engels", period: "Contemporânea", priority: "alta",
    enem_tip: "Marx é onipresente no ENEM — em filosofia, sociologia e história. Alienação e mais-valia são os conceitos que mais aparecem. O materialismo histórico é base para questões de longa interpretação.",
    topics: [
      "Materialismo histórico: a história movida pelas condições materiais ⭐",
      "Infraestrutura (base econômica) e superestrutura (ideologia)",
      "Modos de produção e suas contradições",
      "Luta de classes como motor da história ⭐",
      "Mais-valia: a exploração do trabalho no capitalismo ⭐",
      "Alienação: quatro dimensões (produto, processo, gênero, outros) ⭐",
      "A crítica ao capitalismo e a proposta comunista"
    ]
  },
  {
    id: 14, title: "Positivismo e Utilitarismo", period: "Contemporânea", priority: "baixa",
    enem_tip: "Comte é cobrado principalmente por sua influência no Brasil (lema 'Ordem e Progresso' na bandeira). O utilitarismo aparece em questões de ética comparada com Kant.",
    topics: [
      "Auguste Comte: o positivismo e a hierarquia das ciências",
      "Lei dos três estágios: teológico, metafísico, positivo ⭐",
      "A sociologia como 'física social'",
      "Influência do positivismo no Brasil: bandeira nacional ⭐",
      "Jeremy Bentham: princípio da utilidade e o panóptico",
      "John Stuart Mill: utilitarismo qualitativo ⭐",
      "Utilitarismo vs. deontologia kantiana"
    ]
  },
  {
    id: 15, title: "Nietzsche", period: "Contemporânea", priority: "media",
    enem_tip: "'A morte de Deus' e a crítica à moral cristã são os pontos mais cobrados. Questões costumam pedir interpretação de textos de Nietzsche — treine com trechos de Assim Falou Zaratustra.",
    topics: [
      "Contexto: crise dos valores na modernidade",
      "'A morte de Deus' e o niilismo ⭐",
      "Apolíneo vs. dionisíaco: razão e instinto",
      "Crítica à moral cristã e ao ressentimento ⭐",
      "Vontade de potência (Wille zur Macht)",
      "Além do bem e do mal: transvaloração dos valores",
      "O Super-homem (Übermensch) e o eterno retorno"
    ]
  },
  {
    id: 16, title: "Existencialismo", period: "Contemporânea", priority: "media",
    enem_tip: "Sartre é o mais cobrado. 'A existência precede a essência' e o conceito de má-fé aparecem com frequência. Questões sobre liberdade radical e responsabilidade individual são comuns.",
    topics: [
      "Kierkegaard: estádios estético, ético e religioso",
      "Contexto pós-2ª Guerra: crise de sentido e liberdade",
      "Sartre: existência precede a essência ⭐",
      "Sartre: liberdade radical — 'estamos condenados a ser livres' ⭐",
      "Sartre: má-fé (mauvaise foi) e autenticidade",
      "Camus: o absurdo e a revolta",
      "Simone de Beauvoir: existencialismo e feminismo"
    ]
  },
  {
    id: 17, title: "Escola de Frankfurt e Contemporâneos", period: "Contemporânea", priority: "baixa",
    enem_tip: "A indústria cultural (Adorno e Horkheimer) aparece em questões sobre meios de comunicação e cultura de massa. Foucault sobre poder e disciplina é o mais cobrado entre os contemporâneos.",
    topics: [
      "Contexto: Teoria Crítica e a crítica ao capitalismo tardio",
      "Adorno e Horkheimer: indústria cultural ⭐",
      "Cultura de massa, padronização e conformismo",
      "Razão instrumental vs. razão emancipatória",
      "Habermas: razão comunicativa e esfera pública",
      "Michel Foucault: poder, discurso e vigilância ⭐",
      "Hannah Arendt: banalidade do mal e totalitarismo"
    ]
  },
  {
    id: 18, title: "Ética, Política e Temas Transversais", period: "Temas Transversais", priority: "alta",
    enem_tip: "Esses temas conectam filosofia com atualidades. Questões pedem comparação entre correntes éticas. Direitos humanos e democracia aparecem em provas integradas com sociologia e história.",
    topics: [
      "Comparativo: ética das virtudes × deontologia × utilitarismo ⭐",
      "Democracia: da ágora grega à democracia representativa moderna ⭐",
      "Fundamentos filosóficos dos direitos humanos",
      "Cidadania, Estado de Direito e Estado Democrático",
      "Bioética: aborto, eutanásia, pesquisa com humanos",
      "Tolerância, pluralismo e multiculturalismo",
      "Questões ambientais: ética da responsabilidade (Hans Jonas)"
    ]
  },
  {
    id: 19, title: "Revisão Final e Simulados", period: "Revisão", priority: "alta",
    enem_tip: "Nas últimas edições do ENEM, as questões de filosofia exigem interpretação de texto filosófico — não apenas memorização. Pratique com questões reais e treine a leitura dos excertos.",
    topics: [
      "Revisão: Platão e o Mito da Caverna ⭐",
      "Revisão: Contrato Social — Hobbes, Locke e Rousseau ⭐",
      "Revisão: Kant e o imperativo categórico ⭐",
      "Revisão: Marx — alienação, mais-valia e luta de classes ⭐",
      "Revisão: Iluminismo e seus princípios ⭐",
      "Resolução de questões ENEM (5 anos anteriores)",
      "Mapas mentais: os 10 filósofos mais cobrados"
    ]
  }
];

const priorityConfig = {
  alta:  { label: "Alta Frequência",  color: "#7B1D1D", bg: "#FEE2E2", dot: "🔴" },
  media: { label: "Média Frequência", color: "#78350F", bg: "#FEF3C7", dot: "🟡" },
  baixa: { label: "Baixa Frequência", color: "#14532D", bg: "#DCFCE7", dot: "🟢" }
};

const periodColors = {
  "Antiguidade": "#4A3728",
  "Medieval": "#3D2B69",
  "Moderna": "#1A3A5C",
  "Contemporânea": "#1E4620",
  "Temas Transversais": "#5C3A1A",
  "Revisão": "#2D2D2D"
};

export default function FilosofiaENEM() {
  const [completedTopics, setCompletedTopics] = useState({});
  const [expandedWeeks, setExpandedWeeks] = useState({});
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const result = await window.storage.get("filosofia-enem-progress");
        if (result) setCompletedTopics(JSON.parse(result.value));
      } catch (_) {}
      setLoading(false);
    };
    load();
  }, []);

  const saveProgress = async (data) => {
    try {
      await window.storage.set("filosofia-enem-progress", JSON.stringify(data));
    } catch (e) { console.error(e); }
  };

  const toggleTopic = (weekId, idx) => {
    const key = `${weekId}-${idx}`;
    const next = { ...completedTopics, [key]: !completedTopics[key] };
    setCompletedTopics(next);
    saveProgress(next);
  };

  const toggleWeek = (id) => setExpandedWeeks(p => ({ ...p, [id]: !p[id] }));

  const totalTopics = WEEKS_DATA.reduce((s, w) => s + w.topics.length, 0);
  const completedCount = Object.values(completedTopics).filter(Boolean).length;
  const globalPct = Math.round((completedCount / totalTopics) * 100);

  const weekProgress = (week) => {
    const done = week.topics.filter((_, i) => completedTopics[`${week.id}-${i}`]).length;
    return { done, total: week.topics.length, pct: Math.round((done / week.topics.length) * 100) };
  };

  const filteredWeeks = filter === "all" ? WEEKS_DATA : WEEKS_DATA.filter(w => w.priority === filter);

  const filterButtons = [
    { key: "all",   label: "Todas" },
    { key: "alta",  label: "🔴 Alta" },
    { key: "media", label: "🟡 Média" },
    { key: "baixa", label: "🟢 Baixa" }
  ];

  if (loading) return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#F5F0E8", fontFamily: "Georgia,serif", color: "#1E2D45", fontSize: 16 }}>
      Carregando progresso...
    </div>
  );

  return (
    <div style={{ fontFamily: "'Georgia', Georgia, serif", background: "#F5F0E8", minHeight: "100vh", paddingBottom: 60 }}>

      {/* ── HEADER ── */}
      <div style={{
        background: "linear-gradient(135deg, #0F1C2E 0%, #1E3A5C 100%)",
        padding: "36px 20px 28px", textAlign: "center", position: "relative", overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage: "radial-gradient(ellipse at 25% 50%, rgba(196,146,42,0.18) 0%, transparent 55%), radial-gradient(ellipse at 75% 50%, rgba(196,146,42,0.12) 0%, transparent 55%)"
        }} />
        <div style={{ position: "relative" }}>
          <div style={{ fontSize: 11, letterSpacing: 3, color: "#C4922A", marginBottom: 8, fontFamily: "Arial,sans-serif", textTransform: "uppercase" }}>
            ENEM · 19 SEMANAS
          </div>
          <h1 style={{ margin: "0 0 4px", fontSize: 28, fontWeight: "bold", color: "#F5F0E8", letterSpacing: "-0.5px" }}>
            Filosofia para o ENEM
          </h1>
          <p style={{ margin: "0 0 24px", color: "rgba(245,240,232,0.65)", fontSize: 13, fontFamily: "Arial,sans-serif" }}>
            Ordenado por frequência de cobrança nas provas
          </p>

          {/* Progress card */}
          <div style={{
            background: "rgba(255,255,255,0.1)", borderRadius: 16, padding: "18px 22px",
            maxWidth: 440, margin: "0 auto", backdropFilter: "blur(4px)"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
              <span style={{ color: "rgba(245,240,232,0.8)", fontSize: 13, fontFamily: "Arial,sans-serif" }}>Progresso geral</span>
              <span style={{ color: "#E8C05A", fontWeight: "bold", fontSize: 22 }}>{globalPct}%</span>
            </div>
            <div style={{ background: "rgba(255,255,255,0.18)", borderRadius: 8, height: 10, overflow: "hidden" }}>
              <div style={{
                background: "linear-gradient(90deg, #C4922A, #E8C05A)",
                width: `${globalPct}%`, height: "100%", borderRadius: 8,
                transition: "width 0.4s ease"
              }} />
            </div>
            <div style={{ color: "rgba(245,240,232,0.55)", fontSize: 12, marginTop: 8, fontFamily: "Arial,sans-serif" }}>
              {completedCount} de {totalTopics} tópicos concluídos
            </div>
          </div>
        </div>
      </div>

      {/* ── LEGEND ── */}
      <div style={{
        display: "flex", gap: 6, padding: "14px 16px", flexWrap: "wrap",
        background: "#EDE8DC", borderBottom: "1px solid #D8D0C0"
      }}>
        {Object.entries(priorityConfig).map(([k, v]) => (
          <div key={k} style={{
            display: "flex", alignItems: "center", gap: 5,
            padding: "4px 10px", borderRadius: 20,
            background: v.bg, fontSize: 11, color: v.color,
            fontFamily: "Arial,sans-serif", fontWeight: "bold"
          }}>
            {v.dot} {v.label}
          </div>
        ))}
        <div style={{
          display: "flex", alignItems: "center", gap: 5,
          padding: "4px 10px", borderRadius: 20,
          background: "#F0FFF4", fontSize: 11, color: "#166534",
          fontFamily: "Arial,sans-serif", fontWeight: "bold"
        }}>
          ✅ Concluída
        </div>
      </div>

      {/* ── FILTERS ── */}
      <div style={{
        display: "flex", gap: 8, padding: "14px 16px",
        overflowX: "auto", background: "#F5F0E8",
        borderBottom: "1px solid #E0D8CC"
      }}>
        {filterButtons.map(f => (
          <button key={f.key} onClick={() => setFilter(f.key)} style={{
            padding: "7px 16px", borderRadius: 20, cursor: "pointer",
            border: filter === f.key ? "none" : "1px solid #C8BFB0",
            background: filter === f.key ? "#1E2D45" : "white",
            color: filter === f.key ? "#F5F0E8" : "#1E2D45",
            fontSize: 13, whiteSpace: "nowrap",
            fontFamily: "Georgia, serif",
            transition: "all 0.15s"
          }}>
            {f.label}
          </button>
        ))}
      </div>

      {/* ── WEEKS ── */}
      <div style={{ maxWidth: 700, margin: "0 auto", padding: "16px 12px" }}>
        {filteredWeeks.map((week) => {
          const { done, total, pct } = weekProgress(week);
          const isComplete = done === total && total > 0;
          const isExpanded = !!expandedWeeks[week.id];
          const pc = priorityConfig[week.priority];
          const periodColor = periodColors[week.period] || "#1E2D45";

          return (
            <div key={week.id} style={{
              background: "white",
              borderRadius: 14,
              marginBottom: 10,
              overflow: "hidden",
              boxShadow: isComplete
                ? "0 2px 12px rgba(22,101,52,0.15)"
                : "0 2px 8px rgba(15,28,46,0.08)",
              border: isComplete ? "1.5px solid #86EFAC" : "1.5px solid transparent",
              transition: "box-shadow 0.2s, border 0.2s"
            }}>

              {/* Card header button */}
              <div
                onClick={() => toggleWeek(week.id)}
                style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}
              >
                {/* Week number bubble */}
                <div style={{
                  minWidth: 42, height: 42, borderRadius: 11,
                  background: isComplete ? "#15803D" : periodColor,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "white", fontWeight: "bold", fontSize: 14,
                  flexShrink: 0, transition: "background 0.2s"
                }}>
                  {isComplete ? "✓" : week.id}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 5 }}>
                    <span style={{ fontSize: 14, fontWeight: "bold", color: "#0F1C2E" }}>
                      {week.title}
                    </span>
                    <span style={{
                      padding: "2px 8px", borderRadius: 10,
                      background: pc.bg, color: pc.color,
                      fontSize: 11, fontWeight: "bold", fontFamily: "Arial,sans-serif",
                      whiteSpace: "nowrap"
                    }}>
                      {pc.dot} {pc.label}
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ flex: 1, background: "#F0EBE0", borderRadius: 5, height: 5, overflow: "hidden" }}>
                      <div style={{
                        background: isComplete ? "#15803D" : "#C4922A",
                        width: `${pct}%`, height: "100%",
                        transition: "width 0.3s ease"
                      }} />
                    </div>
                    <span style={{ fontSize: 11, color: "#9CA3AF", whiteSpace: "nowrap", fontFamily: "Arial,sans-serif" }}>
                      {done}/{total}
                    </span>
                  </div>
                </div>

                <span style={{ color: "#9CA3AF", fontSize: 14, flexShrink: 0 }}>
                  {isExpanded ? "▲" : "▼"}
                </span>
              </div>

              {/* Expanded body */}
              {isExpanded && (
                <div style={{ borderTop: "1px solid #F3EDE3" }}>
                  {/* Period + week tag */}
                  <div style={{
                    padding: "8px 16px", background: "#F9F5EC",
                    display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap"
                  }}>
                    <span style={{
                      padding: "2px 10px", borderRadius: 12,
                      background: periodColor, color: "white",
                      fontSize: 11, fontFamily: "Arial,sans-serif"
                    }}>
                      {week.period}
                    </span>
                    <span style={{ fontSize: 11, color: "#9CA3AF", fontFamily: "Arial,sans-serif" }}>
                      Semana {week.id} de 19
                    </span>
                  </div>

                  {/* ENEM tip */}
                  <div style={{
                    margin: "12px 16px 4px",
                    padding: "11px 13px",
                    background: "#FFFBEB",
                    borderLeft: "3px solid #C4922A",
                    borderRadius: "0 8px 8px 0"
                  }}>
                    <div style={{ fontSize: 10, color: "#92400E", fontWeight: "bold", fontFamily: "Arial,sans-serif", marginBottom: 4, letterSpacing: 1 }}>
                      💡 DICA ENEM
                    </div>
                    <div style={{ fontSize: 12, color: "#5C3D0A", fontFamily: "Arial,sans-serif", lineHeight: 1.6 }}>
                      {week.enem_tip}
                    </div>
                  </div>

                  {/* Topics checklist */}
                  <div style={{ padding: "8px 16px 16px" }}>
                    {week.topics.map((topic, idx) => {
                      const key = `${week.id}-${idx}`;
                      const checked = !!completedTopics[key];
                      return (
                        <div
                          key={idx}
                          onClick={() => toggleTopic(week.id, idx)}
                          style={{
                            display: "flex", alignItems: "flex-start", gap: 10,
                            padding: "9px 0", cursor: "pointer",
                            borderBottom: idx < week.topics.length - 1 ? "1px solid #F3EDE3" : "none"
                          }}
                        >
                          <div style={{
                            minWidth: 20, height: 20, borderRadius: 5, marginTop: 1, flexShrink: 0,
                            border: checked ? "none" : "2px solid #D1CBC0",
                            background: checked ? "#15803D" : "white",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            transition: "all 0.15s"
                          }}>
                            {checked && <span style={{ color: "white", fontSize: 12, lineHeight: 1 }}>✓</span>}
                          </div>
                          <span style={{
                            fontSize: 13, lineHeight: 1.5,
                            fontFamily: "Arial,sans-serif",
                            color: checked ? "#9CA3AF" : "#1F2937",
                            textDecoration: checked ? "line-through" : "none",
                            transition: "color 0.15s"
                          }}>
                            {topic}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div style={{ textAlign: "center", padding: "12px 16px 0", color: "#B0A898", fontSize: 11, fontFamily: "Arial,sans-serif" }}>
        ⭐ = alta chance de cair no ENEM &nbsp;|&nbsp; Progresso salvo automaticamente
      </div>
    </div>
  );
}