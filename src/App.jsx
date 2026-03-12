import { useState, useEffect, useCallback, useRef } from "react";

const CITY_BG = "https://ifnkwqruhcuxklppljba.supabase.co/storage/v1/object/sign/brainops/tCWHsC-78hxJV17yHWH4e_hnypE5p1.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9mNGMxNGM5MS01MzE3LTRmNTYtYWJmOC02ZDgxNTI0MTRlNTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJicmFpbm9wcy90Q1dIc0MtNzhoeEpWMTd5SFdINGVfaG55cEU1cDEucG5nIiwiaWF0IjoxNzczMzQzMDMyLCJleHAiOjE5MzEwMjMwMzJ9.vIxmIgDhAlu5AVvq3cW4NJBlChw-g_ZXU1V-TXEBNgk";

const HORIZON_LOGO = "https://ifnkwqruhcuxklppljba.supabase.co/storage/v1/object/sign/brainops/DxyS9kqj4zNAAAAAAElFTkSuQmCC-removebg-preview.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9mNGMxNGM5MS01MzE3LTRmNTYtYWJmOC02ZDgxNTI0MTRlNTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJicmFpbm9wcy9EeHlTOWtxajR6TkFBQUFBQUVsRlRrU3VRbUNDLXJlbW92ZWJnLXByZXZpZXcucG5nIiwiaWF0IjoxNzczMzUxNzc4LCJleHAiOjE4MDQ4ODc3Nzh9.zGtsH7OpxEm_b-OcoMJTfKc8IDFUkpS6zwjHcKUWZZ8";

const PHASE_ICONS = [
  "https://ifnkwqruhcuxklppljba.supabase.co/storage/v1/object/sign/brainops/sdr-removebg-preview.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9mNGMxNGM5MS01MzE3LTRmNTYtYWJmOC02ZDgxNTI0MTRlNTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJicmFpbm9wcy9zZHItcmVtb3ZlYmctcHJldmlldy5wbmciLCJpYXQiOjE3NzMzNDgzMTcsImV4cCI6MTgwNDg4NDMxN30.FEAGp_jKMlfr54NtWe_wqVQXU8zwx7edCJab0STWmss",
  "https://ifnkwqruhcuxklppljba.supabase.co/storage/v1/object/sign/brainops/disparador-removebg-preview.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9mNGMxNGM5MS01MzE3LTRmNTYtYWJmOC02ZDgxNTI0MTRlNTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJicmFpbm9wcy9kaXNwYXJhZG9yLXJlbW92ZWJnLXByZXZpZXcucG5nIiwiaWF0IjoxNzczMzQ4Mjc0LCJleHAiOjE4MDQ4ODQyNzR9.TtW2KR4ig9xYRaBTz8wgAylP1TGRTJ3B-lhQP1q1Zzc",
  "https://ifnkwqruhcuxklppljba.supabase.co/storage/v1/object/sign/brainops/documentos-removebg-preview.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9mNGMxNGM5MS01MzE3LTRmNTYtYWJmOC02ZDgxNTI0MTRlNTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJicmFpbm9wcy9kb2N1bWVudG9zLXJlbW92ZWJnLXByZXZpZXcucG5nIiwiaWF0IjoxNzczMzQ4Mjg0LCJleHAiOjE4MDQ4ODQyODR9.AhqezRCN813mba5cWWJx8MrxmNdnrOQFZuza5_N4Tp8",
  "https://ifnkwqruhcuxklppljba.supabase.co/storage/v1/object/sign/brainops/projuris-removebg-preview.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9mNGMxNGM5MS01MzE3LTRmNTYtYWJmOC02ZDgxNTI0MTRlNTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJicmFpbm9wcy9wcm9qdXJpcy1yZW1vdmViZy1wcmV2aWV3LnBuZyIsImlhdCI6MTc3MzM0ODMwOCwiZXhwIjoxODA0ODg0MzA4fQ.Ozt9BhBZU2NhtSBg4MCkyVRXk7tDWNtPP2r74aJII6Y",
  "https://ifnkwqruhcuxklppljba.supabase.co/storage/v1/object/sign/brainops/contratos-pagamentos-removebg-preview.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9mNGMxNGM5MS01MzE3LTRmNTYtYWJmOC02ZDgxNTI0MTRlNTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJicmFpbm9wcy9jb250cmF0b3MtcGFnYW1lbnRvcy1yZW1vdmViZy1wcmV2aWV3LnBuZyIsImlhdCI6MTc3MzM0ODI2MCwiZXhwIjoxODA0ODg0MjYwfQ.MiY0g3UFreuDuF_EHqypUaRXmt6H_YKvlqb22lVOwWE",
  "https://ifnkwqruhcuxklppljba.supabase.co/storage/v1/object/sign/brainops/inteligencia-juridica-removebg-preview.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9mNGMxNGM5MS01MzE3LTRmNTYtYWJmOC02ZDgxNTI0MTRlNTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJicmFpbm9wcy9pbnRlbGlnZW5jaWEtanVyaWRpY2EtcmVtb3ZlYmctcHJldmlldy5wbmciLCJpYXQiOjE3NzMzNDgyOTUsImV4cCI6MTgwNDg4NDI5NX0.kRJ9lmJP_tohTonkk-LbaV8FgwqARW9RfHJqmKwlWJo",
];

const PHASES = [
  { id: 1, tag: "FASE 01", title: "SDR Inteligente", subtitle: "WhatsApp + ClickUp", icon: "🤖", mapLabel: "SDR",
    description: "Agente de IA no WhatsApp para captação e qualificação de leads vindos do tráfego pago e do disparador em massa.",
    details: [
      { heading: "Atendimento Automatizado", text: "A IA atende o lead no WhatsApp, coleta informações, documentos, apresenta o escritório e as teses jurídicas." },
      { heading: "Qualificação Inteligente", text: "Controle automático de qualificação: verifica adequação às teses e capacidade financeira." },
      { heading: "Classificação por Etiquetas", text: "Cada lead classificado por tipo de caso no ClickUp com etiquetas visuais." },
      { heading: "CRM Integrado", text: "Conversas, áudios, documentos registrados no ClickUp. Intervenção humana a qualquer momento." },
      { heading: "Sensibilidade Contextual", text: "Para Golpe do PIX, a IA identifica fragilidade emocional e oferece opções respeitosas." },
      { heading: "Dois Fluxos de Entrada", text: "Recebe leads passivos (tráfego) e ativos (disparador). A IA se adapta ao contexto." }
    ], integrations: ["WhatsApp API Oficial", "ClickUp", "Meta Business"] },
  { id: 2, tag: "FASE 02", title: "Disparador em Massa", subtitle: "Prospecção Ativa", icon: "📡", mapLabel: "DISPARO",
    description: "Robô de prospecção ativa com disparo em massa via WhatsApp para bases qualificadas. Leads caem no SDR.",
    details: [
      { heading: "Enriquecimento de Dados", text: "APIs de consulta enriquecem CPF/nome com telefone, endereço e dados complementares." },
      { heading: "Disparo Inteligente", text: "Campanhas em massa via WhatsApp API oficial com cadência e controle de spam." },
      { heading: "Fluxo para o SDR", text: "Todo lead que responde vai automaticamente para o SDR Inteligente (Fase 01)." },
      { heading: "Bases por Tese", text: "Bancos segmentados: gestantes, acidentados, vítimas de fraude." },
      { heading: "Workspace Dedicado", text: "Kanban separado no ClickUp para prospecção ativa." }
    ], integrations: ["WhatsApp API", "APIs de Consulta", "ClickUp", "Meta"] },
  { id: 3, tag: "FASE 03", title: "Automação de Documentos", subtitle: "Coleta & Verificação", icon: "📄", mapLabel: "DOCS",
    description: "Automação da coleta, verificação e cobrança de documentos necessários para cada tipo de ação.",
    details: [
      { heading: "Cobrança Automática", text: "IA cobra documentos pendentes via WhatsApp, liberando a advogada." },
      { heading: "Verificação Inteligente", text: "Validação automática: verifica se documentos são corretos e completos." },
      { heading: "Assistência ao Cliente", text: "Vídeos tutoriais automáticos. Escalonamento humano quando necessário." },
      { heading: "Diligências Específicas", text: "B.O. online, contestação bancária, orientação consumidor.gov." }
    ], integrations: ["WhatsApp API", "ClickUp", "Servidor de Arquivos"] },
  { id: 4, tag: "FASE 04", title: "Integração Projuris", subtitle: "CRM Jurídico", icon: "⚖️", mapLabel: "PROJURIS",
    description: "Conexão direta com Projuris para cadastro automático, geração de contratos e controle processual.",
    details: [
      { heading: "Cadastro Automático", text: "Dados do SDR enviados automaticamente para o Projuris." },
      { heading: "Geração de Documentos", text: "Contratos e termos gerados automaticamente com campos editáveis." },
      { heading: "Controle Financeiro", text: "Obrigações, parcelas, alertas de inadimplência automáticos." },
      { heading: "Controle Processual", text: "Prazos, audiências, pendências e status de cada processo." }
    ], integrations: ["Projuris API", "ClickUp", "WhatsApp"] },
  { id: 5, tag: "FASE 05", title: "Contratos & Pagamentos", subtitle: "ZapSign + InfinityPay", icon: "💳", mapLabel: "PAGAMENTO",
    description: "Sistema integrado para assinatura digital e checkout de pagamento na mesma reunião.",
    details: [
      { heading: "Painel de Fechamento", text: "Sistema onde a advogada preenche valores durante a reunião." },
      { heading: "Assinatura Digital", text: "ZapSign gera documento e envia link para o cliente no WhatsApp." },
      { heading: "Checkout Automático", text: "InfinityPay gera link de pagamento (cartão, PIX, boleto)." },
      { heading: "Confirmação Instantânea", text: "PIX com confirmação em tempo real. Cartão com parcelamento." }
    ], integrations: ["ZapSign API", "InfinityPay", "Cora", "PIX"] },
  { id: 6, tag: "FASE 06", title: "IA Operacional", subtitle: "Apoio Jurídico", icon: "🧠", mapLabel: "IA JURÍDICA",
    description: "IA para elaboração de petições, análise processual e acompanhamento de casos.",
    details: [
      { heading: "Elaboração de Petições", text: "IA personaliza petições conforme o caso, sempre com revisão humana." },
      { heading: "Análise de Processos", text: "Acompanhamento inteligente com sugestões de próximos passos." },
      { heading: "Transcrição de Reuniões", text: "Transcreve e gera resumos estruturados para o Projuris." },
      { heading: "Alertas & Lembretes", text: "Notificações para audiências, prazos, pendências e cobranças." }
    ], integrations: ["LLM (GPT/Claude)", "Projuris", "Google Agenda"] }
];

const PRICING = [
  { name: "Essencial", badge: "RECOMENDADO", setup: "15.000", monthly: null, commission: "3%", commissionLabel: "por contrato fechado", note: "Custos operacionais inclusos por 12 meses", highlight: true, features: ["Ecossistema completo em 6 fases","Custos operacionais inclusos (~R$1.000/mês)","Homologação dedicada por fase","Suporte e refinamento contínuo","3% de comissão por contrato fechado via IA"] },
  { name: "Autônomo", badge: "CUSTO REDUZIDO", setup: "10.000", monthly: "~1.000", monthlyLabel: "/mês (custos)", commission: "3%", commissionLabel: "por contrato fechado", note: "Você gerencia os custos operacionais", highlight: false, features: ["Ecossistema completo em 6 fases","Custos operacionais por sua conta","Total transparência nos gastos","Homologação dedicada por fase","Suporte e refinamento contínuo","3% comissão por contrato fechado"] },
  { name: "Premium", badge: "ZERO COMISSÃO", setup: "20.000", monthly: null, commission: null, note: "Sem comissão. Custos inclusos por 12 meses", highlight: false, features: ["Ecossistema completo em 6 fases","Custos operacionais inclusos (~R$1.000/mês)","Sem comissão sobre contratos","Homologação dedicada por fase","Suporte e refinamento contínuo","Ideal para alto volume de contratos"] }
];

const COSTS = [
  { item: "Servidor (VPS)", value: "~R$ 27/mês" },
  { item: "LLM — IA (GPT-4o / Claude)", value: "~R$ 300/mês" },
  { item: "WhatsApp API Oficial (Meta)", value: "~R$ 270/mês" },
  { item: "Infraestrutura & manutenção", value: "~R$ 200/mês" },
];

const C = { bg: "#0A0F1C", accent: "#5B9CF5", accentSoft: "rgba(91,156,245,0.15)", panelBorder: "rgba(255,255,255,0.07)", text: "#E8ECF1", textDim: "#6B7B8D", textMid: "#9AACBD", cyan: "#00E5FF", cyanGlow: "rgba(0,229,255,0.25)", gold: "#C9A84C" };
const glassPanel = { background: "rgba(255,255,255,0.02)", border: `1px solid ${C.panelBorder}`, borderRadius: 12, backdropFilter: "blur(8px)" };
const neonText = (s = 13) => ({ fontSize: s, color: C.accent, fontFamily: "'Outfit', sans-serif", fontWeight: 500, letterSpacing: 2 });
const techText = (s = 13) => ({ fontSize: s, color: C.cyan, fontFamily: "'Share Tech Mono', monospace", textShadow: `0 0 8px ${C.cyanGlow}, 0 0 20px rgba(0,229,255,0.1)` });

function HoloBg() {
  return (<div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
    <div style={{ position: "absolute", top: "-10%", left: "-10%", width: "60%", height: "60%", background: "radial-gradient(circle, rgba(91,156,245,0.04), transparent 70%)", borderRadius: "50%", filter: "blur(120px)" }} />
    <div style={{ position: "absolute", bottom: "-5%", right: "-5%", width: "50%", height: "50%", background: "radial-gradient(circle, rgba(91,100,180,0.05), transparent 70%)", borderRadius: "50%", filter: "blur(100px)" }} />
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "30%", background: "linear-gradient(to top, rgba(91,156,245,0.02), transparent)" }} />
  </div>);
}

function GlowBorder({ children, style = {}, active = false, color = C.accent }) {
  return (<div style={{ position: "relative", ...glassPanel, ...style, borderColor: active ? `${color}22` : C.panelBorder, transition: "all 0.4s ease" }}>
    {children}
  </div>);
}

/* ═══════════════════ HOLOGRAPHIC CITY MAP ═══════════════════ */
const HS = [
  { x: 20, y: 28, color: "#00E5FF" },
  { x: 50, y: 28, color: "#FFB800" },
  { x: 80, y: 28, color: "#1B8EFF" },
  { x: 80, y: 75, color: "#A855F7" },
  { x: 50, y: 75, color: "#FF3366" },
  { x: 20, y: 75, color: "#06D6A0" },
];
const CONN = [[0,1],[1,2],[2,3],[3,4],[4,5]];

function TypingText({ text, delay = 35 }) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    setDisplayed("");
    let i = 0;
    const interval = setInterval(() => { i++; setDisplayed(text.slice(0, i)); if (i >= text.length) clearInterval(interval); }, delay);
    return () => clearInterval(interval);
  }, [text, delay]);
  return <>{displayed}<span style={{ opacity: displayed.length < text.length ? 1 : 0, animation: "blink 0.6s step-end infinite" }}>_</span></>;
}

function HoverParticles({ color, active }) {
  if (!active) return null;
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 5 }}>
      {Array.from({ length: 24 }, (_, i) => {
        const angle = (i / 24) * 360 + Math.random() * 15;
        const dist = 80 + Math.random() * 100;
        const size = 2 + Math.random() * 4;
        const dur = 0.6 + Math.random() * 0.8;
        const dx = Math.cos(angle * Math.PI / 180) * dist;
        const dy = Math.sin(angle * Math.PI / 180) * dist;
        return <div key={i} style={{ position: "absolute", left: "50%", top: "50%", width: size, height: size, borderRadius: "50%", background: color, boxShadow: `0 0 ${size * 3}px ${color}`, opacity: 0, animation: `particle ${dur}s ease-out ${Math.random() * 0.2}s forwards`, "--pdx": `${dx}px`, "--pdy": `${dy}px` }} />;
      })}
    </div>
  );
}

function HoloCityMap({ onGoToPhase }) {
  const [show, setShow] = useState(false);
  const [hovId, setHovId] = useState(null);
  const row2Ref = useRef(null);
  useEffect(() => { setTimeout(() => setShow(true), 200); }, []);

  const STEP = 1.3;

  useEffect(() => {
    if (!show) return;
    const scrollDelay = (0.2 + 3 * STEP + 1.2) * 1000;
    const timer = setTimeout(() => {
      row2Ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, scrollDelay);
    return () => clearTimeout(timer);
  }, [show]);

  return (
    <div style={{ height: 1800, position: "relative" }}>
      <style>{`
        @keyframes nodeReveal { 0% { opacity:0; transform:translate(-50%,-50%) scale(0.3); filter:blur(6px) brightness(1.8); } 65% { opacity:1; transform:translate(-50%,-50%) scale(1.05); filter:blur(0) brightness(1.15); } 100% { opacity:1; transform:translate(-50%,-50%) scale(1); filter:blur(0) brightness(1); } }
        @keyframes lineScaleX { to { transform: translateY(-50%) scaleX(1); } }
        @keyframes lineScaleY { to { transform: translateX(-50%) scaleY(1); } }
        @keyframes float0 { 0%,100% { transform:translate(-50%,-50%) translateY(0); } 50% { transform:translate(-50%,-50%) translateY(-10px); } }
        @keyframes float1 { 0%,100% { transform:translate(-50%,-50%) translateY(0); } 50% { transform:translate(-50%,-50%) translateY(-12px); } }
        @keyframes float2 { 0%,100% { transform:translate(-50%,-50%) translateY(0); } 50% { transform:translate(-50%,-50%) translateY(-9px); } }
        @keyframes float3 { 0%,100% { transform:translate(-50%,-50%) translateY(0); } 50% { transform:translate(-50%,-50%) translateY(-11px); } }
        @keyframes float4 { 0%,100% { transform:translate(-50%,-50%) translateY(0); } 50% { transform:translate(-50%,-50%) translateY(-10px); } }
        @keyframes float5 { 0%,100% { transform:translate(-50%,-50%) translateY(0); } 50% { transform:translate(-50%,-50%) translateY(-12px); } }
        @keyframes subtleGlow { 0%,100% { opacity:0.3; } 50% { opacity:0.55; } }
        @keyframes particle { 0% { transform:translate(-50%,-50%); opacity:1; } 100% { transform:translate(calc(-50% + var(--pdx)), calc(-50% + var(--pdy))); opacity:0; } }
        @keyframes blink { 50% { opacity:0; } }
      `}</style>

      <div style={{ position: "absolute", inset: 0, backgroundColor: "#030812" }} />
      <div style={{ position: "absolute", bottom: 0, left: "-10%", right: "-10%", height: "55%", background: `linear-gradient(to top, rgba(0,229,255,0.04), transparent)`, transform: "perspective(600px) rotateX(50deg)", transformOrigin: "bottom center", backgroundImage: `linear-gradient(${C.cyan}18 1px, transparent 1px), linear-gradient(90deg, ${C.cyan}18 1px, transparent 1px)`, backgroundSize: "70px 70px", opacity: show ? 1 : 0, transition: "opacity 1.5s ease 0.3s" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 60%, rgba(0,229,255,0.04), transparent 60%), radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(3,8,18,0.7) 100%)", pointerEvents: "none" }} />

      <div style={{ position: "absolute", top: 30, left: "50%", transform: "translateX(-50%)", textAlign: "center", zIndex: 20, opacity: show ? 1 : 0, transition: "opacity 1s ease 0.3s" }}>
        <div style={{ fontSize: 17, letterSpacing: 8, fontFamily: "'Share Tech Mono', monospace", color: C.cyan, textShadow: `0 0 14px ${C.cyanGlow}`, marginBottom: 10 }}>PROPOSTA TECNOLÓGICA — SOUZA NETO ADVOGADOS</div>
        <div style={{ fontSize: 36, fontWeight: 700, fontFamily: "'Outfit', sans-serif", background: `linear-gradient(135deg, ${C.cyan}, #1B8EFF, ${C.cyan})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", filter: `drop-shadow(0 0 16px ${C.cyanGlow})`, letterSpacing: 3 }}>ROADMAP DE TECNOLOGIAS</div>
      </div>

      {CONN.map(([a, b], i) => {
        const f = HS[a], t = HS[b];
        const isV = f.x === t.x;
        const delay = 0.2 + i * STEP + 0.4;
        const minX = Math.min(f.x, t.x), minY = Math.min(f.y, t.y);
        const origin = isV ? (t.y > f.y ? "center top" : "center bottom") : (t.x > f.x ? "left center" : "right center");
        return (<div key={`ln-${i}`} style={{
          position: "absolute", left: `${minX}%`, top: `${minY}%`,
          width: isV ? 2 : `${Math.abs(t.x - f.x)}%`,
          height: isV ? `${Math.abs(t.y - f.y)}%` : 2,
          transform: isV ? "translateX(-50%) scaleY(0)" : "translateY(-50%) scaleX(0)",
          transformOrigin: origin,
          background: C.cyan, borderRadius: 1,
          boxShadow: `0 0 8px ${C.cyan}, 0 0 20px ${C.cyan}44`,
          animation: show ? `${isV ? "lineScaleY" : "lineScaleX"} 0.9s ease-in-out ${delay}s both` : "none",
          zIndex: 3, pointerEvents: "none",
        }} />);
      })}

      <div ref={row2Ref} style={{ position: "absolute", top: "70%", left: "50%", width: 1, height: 1, pointerEvents: "none" }} />

      {PHASES.map((phase, i) => {
        const h = HS[i]; const isHov = hovId === phase.id;
        const delay = 0.2 + i * STEP;
        return (<div key={phase.id} onClick={() => onGoToPhase(phase.id)} onMouseEnter={() => setHovId(phase.id)} onMouseLeave={() => setHovId(null)}
          style={{ position: "absolute", left: `${h.x}%`, top: `${h.y}%`, width: 520, height: 520, opacity: 0, transform: "translate(-50%,-50%)", cursor: "pointer", zIndex: isHov ? 50 : 10, animation: show ? `nodeReveal 0.7s ease-out ${delay}s both` : "none" }}>

          <div style={{ position: "absolute", left: "50%", top: "50%", width: 470, height: 470, borderRadius: "50%", transform: "translate(-50%,-50%)", background: `radial-gradient(circle, ${h.color}22, ${h.color}08 55%, transparent 75%)`, animation: `subtleGlow ${3 + i * 0.4}s ease-in-out infinite`, pointerEvents: "none" }} />

          <div style={{ position: "absolute", left: "50%", top: "50%", width: 440, height: 440, borderRadius: "50%", border: `1.5px solid ${h.color}${isHov ? "55" : "18"}`, transform: "translate(-50%,-50%)", transition: "border-color 0.3s ease", pointerEvents: "none" }} />

          <img src={PHASE_ICONS[i]} alt={phase.mapLabel}
            style={{ position: "absolute", left: "50%", top: "50%", width: isHov ? 420 : 380, height: isHov ? 420 : 380, objectFit: "contain", transform: "translate(-50%,-50%)",
              animation: `float${i} ${3.5 + i * 0.3}s ease-in-out infinite`,
              filter: isHov ? `brightness(1.2) drop-shadow(0 0 25px ${h.color}BB)` : `drop-shadow(0 0 12px ${h.color}55)`,
              transition: "filter 0.3s ease, width 0.3s ease, height 0.3s ease" }} />

          <HoverParticles color={h.color} active={isHov} />

          <div style={{ position: "absolute", left: "50%", top: -20, transform: "translateX(-50%)", whiteSpace: "nowrap", fontSize: 18, letterSpacing: 5, fontWeight: 600, color: isHov ? h.color : "#FFB800", fontFamily: "'Share Tech Mono', monospace", textShadow: `0 0 12px ${isHov ? h.color : "#FFB800"}AA, 0 0 24px ${isHov ? h.color : "#FFB800"}44`, transition: "all 0.3s ease" }}>{phase.tag}</div>

          <div style={{ position: "absolute", left: "50%", bottom: 20, transform: "translateX(-50%)", whiteSpace: "nowrap", fontSize: 18, letterSpacing: 3, fontWeight: 600, color: isHov ? h.color : C.textMid, fontFamily: "'Share Tech Mono', monospace", textShadow: isHov ? `0 0 14px ${h.color}88` : `0 0 8px rgba(0,0,0,0.9)`, transition: "all 0.3s ease" }}>{phase.mapLabel}</div>

          {isHov && (<div style={{ position: "absolute", right: -20, top: -10, whiteSpace: "nowrap", ...glassPanel, padding: "12px 22px", borderRadius: 8, borderColor: `${h.color}44`, boxShadow: `0 0 30px ${h.color}22, inset 0 0 12px ${h.color}08`, zIndex: 100, minWidth: 180 }}>
            <div style={{ fontSize: 18, color: C.text, fontFamily: "'Share Tech Mono', monospace", fontWeight: 600 }}><TypingText text={phase.title} delay={30} /></div>
            <div style={{ fontSize: 14, color: h.color, fontFamily: "'Share Tech Mono', monospace", marginTop: 6, letterSpacing: 1 }}><TypingText text="CLIQUE PARA DETALHES →" delay={25} /></div>
          </div>)}
        </div>);
      })}
      <div style={{ position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)", ...techText(15), opacity: show ? 0.3 : 0, transition: "opacity 0.6s ease 8s", letterSpacing: 3, zIndex: 20, whiteSpace: "nowrap" }}>CLIQUE EM UMA ESTRUTURA PARA EXPLORAR</div>
    </div>
  );
}

/* ═══════════════════ SLIDES ═══════════════════ */
function CoverSlide() {
  const [s, setS] = useState(false);
  useEffect(() => { setTimeout(() => setS(true), 150); }, []);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", textAlign: "center", position: "relative" }}>
      <div style={{ opacity: s ? 1 : 0, transform: s ? "translateY(0)" : "translateY(30px)", transition: "all 1s cubic-bezier(0.16,1,0.3,1)", position: "relative", zIndex: 1 }}>
        <img src={HORIZON_LOGO} alt="Horizon" style={{ width: 160, height: "auto", marginBottom: 40, objectFit: "contain", opacity: 0.9 }} />
        <div style={{ ...neonText(16), letterSpacing: 6, marginBottom: 48, opacity: 0.6, fontWeight: 400, textTransform: "uppercase" }}>Proposta de Automação & Inteligência Artificial</div>
        <h1 style={{ fontSize: "clamp(48px,6vw,78px)", fontWeight: 200, lineHeight: 1.1, fontFamily: "'Outfit', sans-serif", color: C.text, margin: "0 0 16px 0", whiteSpace: "nowrap" }}>Souza Neto <span style={{ fontWeight: 700, color: C.accent }}>Advogados</span></h1>
        <div style={{ width: 60, height: 1, background: `linear-gradient(90deg, transparent, ${C.accent}, transparent)`, margin: "0 auto 28px" }} />
        <p style={{ fontSize: 22, color: C.textMid, maxWidth: 580, margin: "0 auto 48px", lineHeight: 1.8, fontFamily: "'Outfit', sans-serif", fontWeight: 300 }}>Roadmap completo de automação e inteligência artificial para transformar o fluxo comercial, operacional e jurídico do escritório.</p>
        <div style={{ display: "inline-flex", gap: 32, ...neonText(17), letterSpacing: 3, opacity: 0.5, fontWeight: 400 }}>
          <span>6 FASES</span><span style={{ opacity: 0.2 }}>—</span><span>3 TESES</span><span style={{ opacity: 0.2 }}>—</span><span>12 MESES</span>
        </div>
      </div>
    </div>
  );
}

function OverviewSlide() {
  const [s, setS] = useState(false);
  useEffect(() => { setTimeout(() => setS(true), 100); }, []);
  const t = [
    { name: "Golpe do PIX", icon: "🔐", desc: "Fraudes bancárias via PIX — falso investimento, advogado, leilão" },
    { name: "Auxílio Maternidade", icon: "👶", desc: "Benefício previdenciário para gestantes com contribuição ao INSS" },
    { name: "Auxílio Acidente", icon: "🏥", desc: "Benefício para segurados com redução de capacidade laborativa" }
  ];
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <div style={{ opacity: s ? 1 : 0, transform: s ? "translateY(0)" : "translateY(20px)", transition: "all 0.6s ease" }}>
        <div style={{ ...neonText(15), letterSpacing: 5, marginBottom: 14, opacity: 0.6 }}>VISÃO GERAL</div>
        <h2 style={{ fontSize: 42, fontWeight: 600, color: C.text, fontFamily: "'Outfit', sans-serif", margin: "0 0 12px 0" }}>O Projeto</h2>
        <p style={{ fontSize: 20, color: C.textMid, lineHeight: 1.8, maxWidth: 700, margin: "0 0 36px 0", fontFamily: "'Outfit', sans-serif", fontWeight: 300 }}>Ecossistema completo de IA do lead ao encerramento do processo. Implementação faseada com homologação dedicada.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 18 }}>
        {t.map((x, i) => (
          <GlowBorder key={i} style={{ padding: 28, opacity: s ? 1 : 0, transform: s ? "translateY(0)" : "translateY(25px)", transition: `all 0.6s ease ${0.2 + i * 0.15}s` }}>
            <div style={{ fontSize: 38, marginBottom: 14 }}>{x.icon}</div>
            <div style={{ fontSize: 22, fontWeight: 600, color: C.text, fontFamily: "'Outfit', sans-serif", marginBottom: 10 }}>{x.name}</div>
            <div style={{ fontSize: 17, color: C.textDim, lineHeight: 1.65, fontFamily: "'Outfit', sans-serif" }}>{x.desc}</div>
          </GlowBorder>
        ))}
      </div>
      <GlowBorder style={{ marginTop: 28, padding: 24, opacity: s ? 1 : 0, transition: "opacity 0.6s ease 0.8s" }}>
        <div style={{ ...neonText(15), letterSpacing: 3, marginBottom: 8, opacity: 0.6 }}>METODOLOGIA</div>
        <div style={{ fontSize: 18, color: C.textMid, lineHeight: 1.7, fontFamily: "'Outfit', sans-serif" }}>Cada fase passa por <strong style={{ color: C.accent }}>homologação</strong> antes de <strong style={{ color: C.accent }}>produção</strong>. Nenhuma solução ativada sem aprovação.</div>
      </GlowBorder>
    </div>
  );
}

function PhaseSlide({ phase }) {
  const [s, setS] = useState(false);
  useEffect(() => { setS(false); setTimeout(() => setS(true), 50); }, [phase.id]);
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", paddingTop: 16, overflow: "auto" }}>
      <div style={{ opacity: s ? 1 : 0, transform: s ? "translateY(0)" : "translateY(20px)", transition: "all 0.5s ease" }}>
        <div style={{ display: "inline-block", ...neonText(14), letterSpacing: 4, background: `${C.accent}10`, padding: "6px 16px", borderRadius: 6, border: `1px solid ${C.accent}18`, marginBottom: 14 }}>{phase.tag}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 8 }}>
          <span style={{ fontSize: 42 }}>{phase.icon}</span>
          <div>
            <h2 style={{ fontSize: 36, fontWeight: 600, color: C.text, fontFamily: "'Outfit', sans-serif", margin: 0 }}>{phase.title}</h2>
            <div style={{ fontSize: 17, color: C.textDim, fontFamily: "'Outfit', sans-serif", fontWeight: 300 }}>{phase.subtitle}</div>
          </div>
        </div>
        <p style={{ fontSize: 19, color: C.textMid, lineHeight: 1.75, fontFamily: "'Outfit', sans-serif", margin: "12px 0 26px 0", maxWidth: 700, fontWeight: 300 }}>{phase.description}</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
        {phase.details.map((d, i) => (
          <GlowBorder key={i} style={{ padding: 20, opacity: s ? 1 : 0, transform: s ? "translateY(0)" : "translateY(15px)", transition: `all 0.5s ease ${0.15 + i * 0.08}s` }}>
            <div style={{ fontSize: 17, fontWeight: 600, color: C.accent, fontFamily: "'Outfit', sans-serif", marginBottom: 6 }}>{d.heading}</div>
            <div style={{ fontSize: 16, color: C.textDim, lineHeight: 1.65, fontFamily: "'Outfit', sans-serif" }}>{d.text}</div>
          </GlowBorder>
        ))}
      </div>
      <div style={{ marginTop: 18, display: "flex", flexWrap: "wrap", gap: 8, opacity: s ? 1 : 0, transition: "opacity 0.5s ease 0.7s" }}>
        <span style={{ ...neonText(14), letterSpacing: 2, marginRight: 8, alignSelf: "center", opacity: 0.6 }}>INTEGRAÇÕES:</span>
        {phase.integrations.map((t, i) => <span key={i} style={{ fontSize: 15, color: C.textMid, ...glassPanel, padding: "5px 14px", fontFamily: "'Outfit', sans-serif", borderRadius: 6 }}>{t}</span>)}
      </div>
    </div>
  );
}

function ProposalSlide() {
  const [s, setS] = useState(false);
  useEffect(() => { setTimeout(() => setS(true), 100); }, []);
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", paddingTop: 8, overflow: "auto" }}>
      <div style={{ opacity: s ? 1 : 0, transform: s ? "translateY(0)" : "translateY(20px)", transition: "all 0.6s ease" }}>
        <div style={{ ...neonText(15), letterSpacing: 5, marginBottom: 14, opacity: 0.6 }}>PROPOSTA COMERCIAL</div>
        <h2 style={{ fontSize: 38, fontWeight: 600, color: C.text, fontFamily: "'Outfit', sans-serif", margin: "0 0 8px 0" }}>Investimento</h2>
        <p style={{ fontSize: 19, color: C.textDim, fontFamily: "'Outfit', sans-serif", margin: "0 0 24px 0" }}>Três opções para o ecossistema completo.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 14 }}>
        {PRICING.map((p, i) => (
          <GlowBorder key={i} active={p.highlight} style={{ padding: 20, position: "relative", overflow: "hidden", opacity: s ? 1 : 0, transform: s ? "translateY(0)" : "translateY(20px)", transition: `all 0.5s ease ${0.2 + i * 0.12}s` }}>
            {p.highlight && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${C.accent}, #3B82F6)` }} />}
            <div style={{ ...neonText(13), letterSpacing: 3, marginBottom: 12, color: p.highlight ? C.accent : C.textDim, opacity: 0.7 }}>{p.badge}</div>
            <div style={{ fontSize: 24, fontWeight: 600, color: C.text, fontFamily: "'Outfit', sans-serif", marginBottom: 2 }}>{p.name}</div>
            <div style={{ marginTop: 14, marginBottom: 14 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                <span style={{ fontSize: 16, color: C.textDim, fontFamily: "'Outfit', sans-serif" }}>R$</span>
                <span style={{ fontSize: 44, fontWeight: 700, fontFamily: "'Outfit', sans-serif", color: p.highlight ? C.accent : C.text }}>{p.setup}</span>
              </div>
              <div style={{ fontSize: 14, color: C.textDim, fontFamily: "'Outfit', sans-serif" }}>setup único</div>
              {p.monthly && <div style={{ marginTop: 6, fontSize: 17, color: C.textMid, fontFamily: "'Outfit', sans-serif" }}>+ R$ {p.monthly}<span style={{ fontSize: 14, color: C.textDim }}>{p.monthlyLabel}</span></div>}
              {p.commission && <div style={{ marginTop: 8, display: "inline-block", padding: "5px 14px", ...glassPanel, borderRadius: 6, fontSize: 15, color: C.accent, fontFamily: "'Outfit', sans-serif", fontWeight: 500 }}>{p.commission} {p.commissionLabel}</div>}
            </div>
            <div style={{ borderTop: `1px solid ${C.panelBorder}`, paddingTop: 12 }}>
              {p.features.map((f, j) => <div key={j} style={{ display: "flex", gap: 10, marginBottom: 9, fontSize: 16, color: C.textMid, fontFamily: "'Outfit', sans-serif", lineHeight: 1.5 }}><span style={{ color: p.highlight ? C.accent : C.textDim, flexShrink: 0 }}>✦</span><span>{f}</span></div>)}
            </div>
            <div style={{ marginTop: 12, fontSize: 14, color: C.textDim, fontFamily: "'Outfit', sans-serif", lineHeight: 1.5, fontStyle: "italic" }}>{p.note}</div>
          </GlowBorder>
        ))}
      </div>
    </div>
  );
}

function TransparencySlide() {
  const [s, setS] = useState(false);
  useEffect(() => { setTimeout(() => setS(true), 100); }, []);
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <div style={{ opacity: s ? 1 : 0, transform: s ? "translateY(0)" : "translateY(20px)", transition: "all 0.6s ease" }}>
        <div style={{ ...neonText(15), letterSpacing: 5, marginBottom: 14, opacity: 0.6 }}>TRANSPARÊNCIA</div>
        <h2 style={{ fontSize: 38, fontWeight: 600, color: C.text, fontFamily: "'Outfit', sans-serif", margin: "0 0 8px 0" }}>Custos Operacionais</h2>
        <p style={{ fontSize: 19, color: C.textDim, fontFamily: "'Outfit', sans-serif", margin: "0 0 28px 0", maxWidth: 600 }}>Custos reais de infraestrutura e tecnologia.</p>
      </div>
      <GlowBorder style={{ padding: 28, maxWidth: 600, opacity: s ? 1 : 0, transition: "all 0.6s ease 0.3s" }}>
        {COSTS.map((c, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: i < COSTS.length - 1 ? `1px solid ${C.panelBorder}` : "none" }}>
            <span style={{ fontSize: 19, color: C.textMid, fontFamily: "'Outfit', sans-serif" }}>{c.item}</span>
            <span style={{ fontSize: 19, fontWeight: 600, color: C.text, fontFamily: "'Outfit', sans-serif" }}>{c.value}</span>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0 0", borderTop: `1px solid ${C.accent}20`, marginTop: 8 }}>
          <span style={{ fontSize: 20, fontWeight: 600, color: C.accent, fontFamily: "'Outfit', sans-serif" }}>Estimativa total</span>
          <span style={{ ...neonText(26), fontWeight: 700 }}>~R$ 800/mês</span>
        </div>
      </GlowBorder>
      <div style={{ marginTop: 20, fontSize: 15, color: C.textDim, fontFamily: "'Outfit', sans-serif", lineHeight: 1.6, maxWidth: 600, opacity: s ? 1 : 0, transition: "opacity 0.6s ease 0.5s" }}>* Estimativa ~200 leads/mês. Melhores modelos de IA — sem modelos inferiores.</div>
    </div>
  );
}

function ClosingSlide() {
  const [s, setS] = useState(false);
  useEffect(() => { setTimeout(() => setS(true), 150); }, []);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", textAlign: "center", position: "relative" }}>
      <div style={{ opacity: s ? 1 : 0, transform: s ? "translateY(0)" : "translateY(20px)", transition: "all 0.8s ease", position: "relative", zIndex: 1 }}>
        <div style={{ ...neonText(15), letterSpacing: 5, marginBottom: 22, opacity: 0.6 }}>PRÓXIMOS PASSOS</div>
        <h2 style={{ fontSize: 46, fontWeight: 700, margin: "0 0 22px", fontFamily: "'Outfit', sans-serif", color: C.text }}>Vamos começar?</h2>
        <div style={{ width: 50, height: 1, background: `linear-gradient(90deg, transparent, ${C.accent}, transparent)`, margin: "0 auto 24px" }} />
        <p style={{ fontSize: 21, color: C.textMid, maxWidth: 540, lineHeight: 1.8, fontFamily: "'Outfit', sans-serif", margin: "0 auto 40px", fontWeight: 300 }}>Após aprovação, iniciamos a Fase 01 em até 5 dias úteis. Acompanhamento contínuo.</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 420, margin: "0 auto", textAlign: "left" }}>
          {[{ s: "01", t: "Escolha do plano" },{ s: "02", t: "Assinatura do contrato" },{ s: "03", t: "Kickoff — mapeamento" },{ s: "04", t: "Desenvolvimento Fase 01" }].map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 16, alignItems: "center", opacity: s ? 1 : 0, transform: s ? "translateX(0)" : "translateX(-15px)", transition: `all 0.5s ease ${0.3 + i * 0.12}s` }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", ...glassPanel, borderColor: `${C.accent}18`, ...neonText(16), fontWeight: 600, flexShrink: 0 }}>{item.s}</div>
              <span style={{ fontSize: 19, color: C.textMid, fontFamily: "'Outfit', sans-serif" }}>{item.t}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 30, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: s ? 0.5 : 0, transition: "opacity 0.6s ease 1s" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <img src={HORIZON_LOGO} alt="Horizon" style={{ width: 32, height: "auto", objectFit: "contain", opacity: 0.6 }} />
          <span style={{ ...neonText(14), letterSpacing: 4, opacity: 0.7, fontWeight: 400 }}>HORIZON — TECNOLOGIA COM PROPÓSITO</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 13, fontFamily: "'Outfit', sans-serif", color: C.textDim }}>
          <span>CNPJ 46.267.921/0001-16</span>
          <span style={{ opacity: 0.3 }}>|</span>
          <a href="https://www.grupohorizon.co/" target="_blank" rel="noopener noreferrer" style={{ color: C.accent, textDecoration: "none", opacity: 0.7, transition: "opacity 0.3s ease" }} onMouseEnter={e => e.currentTarget.style.opacity = "1"} onMouseLeave={e => e.currentTarget.style.opacity = "0.7"}>www.grupohorizon.co</a>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════ MAIN ═══════════════════ */
const SO = ["cover","overview","roadmap",...PHASES.map(p=>`phase-${p.id}`),"proposal","transparency","closing"];
const SL = ["Capa","Visão Geral","Mapa 3D",...PHASES.map(p=>p.tag),"Proposta","Custos","Próximos Passos"];

export default function App() {
  const [cur, setCur] = useState(0);
  const [nav, setNav] = useState(false);
  const total = SO.length;
  const goTo = useCallback((i) => { setCur(Math.max(0, Math.min(i, total - 1))); setNav(false); }, [total]);
  const goToPhase = (id) => { const idx = SO.indexOf(`phase-${id}`); if (idx !== -1) goTo(idx); };
  useEffect(() => {
    const h = (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); goTo(cur + 1); }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); goTo(cur - 1); }
      if (e.key === "Escape") setNav(false);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [cur, goTo]);

  const sid = SO[cur];
  const slide = () => {
    if (sid === "cover") return <CoverSlide />;
    if (sid === "overview") return <OverviewSlide />;
    if (sid === "roadmap") return <HoloCityMap onGoToPhase={goToPhase} />;
    if (sid === "proposal") return <ProposalSlide />;
    if (sid === "transparency") return <TransparencySlide />;
    if (sid === "closing") return <ClosingSlide />;
    const m = sid.match(/^phase-(\d+)$/);
    if (m) { const p = PHASES.find(ph => ph.id === parseInt(m[1])); if (p) return <PhaseSlide phase={p} />; }
    return null;
  };

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (isMobile) {
    return (
      <>
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@200;300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <div style={{ width: "100%", height: "100vh", background: C.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 40, fontFamily: "'Outfit', sans-serif" }}>
          <img src={HORIZON_LOGO} alt="Horizon" style={{ width: 100, height: "auto", objectFit: "contain", opacity: 0.8, marginBottom: 40 }} />
          <div style={{ fontSize: 28, fontWeight: 600, color: C.text, marginBottom: 16, lineHeight: 1.3 }}>Proposta Tecnológica</div>
          <div style={{ fontSize: 20, fontWeight: 300, color: C.textMid, marginBottom: 40, lineHeight: 1.6 }}>Souza Neto Advogados</div>
          <div style={{ width: 40, height: 1, background: `linear-gradient(90deg, transparent, ${C.accent}, transparent)`, marginBottom: 40 }} />
          <div style={{ fontSize: 48, marginBottom: 24 }}>💻</div>
          <div style={{ fontSize: 18, color: C.textMid, lineHeight: 1.7, maxWidth: 400, marginBottom: 32 }}>Esta proposta foi desenvolvida para visualização em <strong style={{ color: C.text, fontWeight: 600 }}>computador</strong>.</div>
          <div style={{ fontSize: 16, color: C.textDim, lineHeight: 1.7, maxWidth: 380 }}>Para uma melhor experiência com o roadmap interativo e todos os detalhes, por favor acesse pelo <strong style={{ color: C.accent, fontWeight: 500 }}>navegador do seu computador</strong>.</div>
        </div>
      </>
    );
  }

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@200;300;400;500;600;700;800&family=Share+Tech+Mono&display=swap" rel="stylesheet" />
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${C.accent}22; border-radius: 4px; }
      `}</style>
      <div style={{ width: "100%", height: "100vh", background: C.bg, color: C.text, fontFamily: "'Outfit', sans-serif", display: "flex", flexDirection: "column", overflow: "hidden", position: "relative" }}>
        <HoloBg />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 30px", borderBottom: `1px solid ${C.panelBorder}`, position: "relative", zIndex: 10, backdropFilter: "blur(10px)", background: "rgba(10,15,28,0.7)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <img src={HORIZON_LOGO} alt="Horizon" style={{ width: 32, height: "auto", objectFit: "contain", opacity: 0.7 }} />
            <div onClick={() => setNav(!nav)} style={{ ...neonText(15), letterSpacing: 2, cursor: "pointer", userSelect: "none", display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div style={{ width: 18, height: 2, background: C.textMid, borderRadius: 1 }} />
                <div style={{ width: 12, height: 2, background: C.textMid, borderRadius: 1, opacity: 0.6 }} />
              </div>
              <span style={{ color: C.textDim, fontWeight: 400 }}>{SL[cur]}</span>
            </div>
          </div>
          <div style={{ ...neonText(14), opacity: 0.35, fontWeight: 400 }}>{String(cur + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</div>
        </div>
        {nav && (
          <div style={{ position: "absolute", top: 56, left: 0, bottom: 0, width: 280, zIndex: 20, background: "rgba(10,15,28,0.97)", borderRight: `1px solid ${C.panelBorder}`, backdropFilter: "blur(20px)", padding: "16px 0", overflowY: "auto" }}>
            {SL.map((l, i) => (
              <div key={i} onClick={() => goTo(i)} style={{ padding: "12px 22px", fontSize: 16, fontFamily: "'Outfit', sans-serif", color: i === cur ? C.accent : C.textDim, background: i === cur ? `${C.accent}08` : "transparent", cursor: "pointer", borderLeft: i === cur ? `2px solid ${C.accent}` : "2px solid transparent", fontWeight: i === cur ? 500 : 400 }}
                onMouseEnter={e => { if (i !== cur) e.currentTarget.style.color = C.textMid; }}
                onMouseLeave={e => { if (i !== cur) e.currentTarget.style.color = C.textDim; }}>
                {String(i + 1).padStart(2, "0")} — {l}
              </div>
            ))}
          </div>
        )}
        <div style={{ flex: 1, padding: sid === "roadmap" ? "8px 12px" : "28px 48px", overflow: "auto", position: "relative", zIndex: 1 }}>{slide()}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 30px", borderTop: `1px solid ${C.panelBorder}`, position: "relative", zIndex: 10, backdropFilter: "blur(10px)", background: "rgba(10,15,28,0.7)" }}>
          <button onClick={() => goTo(cur - 1)} disabled={cur === 0} style={{ background: "none", border: `1px solid ${cur === 0 ? C.panelBorder : C.accent + "25"}`, borderRadius: 8, color: cur === 0 ? "#1A2535" : C.accent, padding: "10px 24px", fontSize: 15, fontFamily: "'Outfit', sans-serif", fontWeight: 500, cursor: cur === 0 ? "default" : "pointer" }}>← ANTERIOR</button>
          <div style={{ flex: 1, maxWidth: 350, margin: "0 24px", height: 2, background: `${C.accent}10`, borderRadius: 2 }}>
            <div style={{ width: `${((cur + 1) / total) * 100}%`, height: "100%", background: C.accent, borderRadius: 2, transition: "width 0.3s ease", opacity: 0.6 }} />
          </div>
          <button onClick={() => goTo(cur + 1)} disabled={cur === total - 1} style={{ background: cur === total - 1 ? "none" : `${C.accent}0A`, border: `1px solid ${cur === total - 1 ? C.panelBorder : C.accent + "25"}`, borderRadius: 8, color: cur === total - 1 ? "#1A2535" : C.accent, padding: "10px 24px", fontSize: 15, fontFamily: "'Outfit', sans-serif", fontWeight: 500, cursor: cur === total - 1 ? "default" : "pointer" }}>PRÓXIMO →</button>
        </div>
      </div>
    </>
  );
}
