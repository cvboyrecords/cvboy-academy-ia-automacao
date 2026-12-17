const WEBHOOK_URL = "https://n8n.srv1883573.hstgr.cloud/webhook/cvboy-academy-inscricao";
const REVIEW_WEBHOOK_URL = "https://n8n.srv1883573.hstgr.cloud/webhook/cvboy-academy-avaliacao";
const WHATSAPP_NUMBER = "33751370352";
const BOOKING_URL = "https://agenda-online.cvboyrecords.com/";
const AGENCY_URL = "https://digitalizagencia.cvboyrecords.com/";
const ACADEMY_URL = "https://academy.cvboyrecords.com/";

const APPROVED_REVIEWS = [];

const PROJECT_ITEMS = [
  { id: 1, cat: "sites", img: "./images/projetos/projeto-1.jpg", title: "Projeto 01 — Presença Web Estruturada", problem: "Atendimento sem ponto central e perda de contactos por falta de informação clara.", solution: "Estrutura web clara com orientação direta para pedido, sessão ou conversa." },
  { id: 2, cat: "automacao", img: "./images/projetos/projeto-2.jpg", title: "Projeto 02 — Triagem e Fluxo Operacional", problem: "Pedidos repetitivos respondidos manualmente sem registo organizado.", solution: "Fluxo de recolha e encaminhamento organizado com revisão humana." },
  { id: 3, cat: "formandos", img: "./images/projetos/projeto-3.jpg", title: "Projeto 03 — Prática Guiada de Formandos", problem: "Dificuldade em passar da teoria solta para uma entrega funcional real.", solution: "Etapas práticas acompanhadas com foco em estrutura útil e revisão." },
  { id: 4, cat: "sites", img: "./images/projetos/projeto-4.jpg", title: "Projeto 04 — Apresentação de Serviços", problem: "Serviços difíceis de explicar por mensagem curta a novos interessados.", solution: "Página organizada por percursos e objetivos para acelerar o alinhamento." },
  { id: 5, cat: "formandos", img: "./images/projetos/projeto-5.jpg", title: "Projeto 05 — Construção de Portfólio Prático", problem: "Falta de exemplos concretos para apresentar competências a clientes ou equipas.", solution: "Montagem de casos práticos e documentação simples do que foi construído." },
  { id: 6, cat: "automacao", img: "./images/projetos/projeto-6.jpg", title: "Projeto 06 — Organização de Pedidos e Agenda", problem: "Troca excessiva de mensagens apenas para marcar uma conversa ou validar dados.", solution: "Formulário direto ligado ao fluxo de acompanhamento e marcação." },
  { id: 7, cat: "formandos", img: "./images/projetos/projeto-7.jpg", title: "Projeto 07 — Acompanhamento por Etapas", problem: "Sobrecarga inicial ao tentar aprender várias ferramentas ao mesmo tempo.", solution: "Roteiro progressivo do simples ao funcional com validação humana." },
  { id: 8, cat: "sites", img: "./images/projetos/projeto-8.jpg", title: "Projeto 08 — Comunicação Multilingue", problem: "Barreiras de idioma com clientes ou formandos em diferentes países.", solution: "Interface adaptada a vários idiomas mantendo a mesma estrutura e clareza." },
  { id: 9, cat: "automacao", img: "./images/projetos/projeto-9.jpg", title: "Projeto 09 — Padronização de Respostas", problem: "Cada pedido era tratado de forma diferente, gerando falhas ou atrasos.", solution: "Campos essenciais definidos e fluxo padronizado antes da execução." },
  { id: 10, cat: "formandos", img: "./images/projetos/projeto-10.jpg", title: "Projeto 10 — Mentoria e Resolução de Bloqueios", problem: "Pequenos erros técnicos ou de estrutura travam o avanço durante horas.", solution: "Diagnóstico direto do ponto de bloqueio e correção guiada." },
  { id: 11, cat: "sites", img: "./images/projetos/projeto-11.jpg", title: "Projeto 11 — Estrutura de Captação e Contacto", problem: "Visitantes interessados não sabem qual é o próximo passo para avançar.", solution: "Botões objetivos para inscrição, agenda online e WhatsApp em toda a jornada." },
  { id: 12, cat: "automacao", img: "./images/projetos/projeto-12.jpg", title: "Projeto 12 — Apoio Operacional Para Equipas", problem: "Tempo gasto em tarefas manuais de recolha de dados em escritórios e serviços.", solution: "Formulários estruturados que centralizam pedidos para decisão humana." },
  { id: 13, cat: "formandos", img: "./images/projetos/projeto-13.jpg", title: "Projeto 13 — Aplicação em Contexto Real", problem: "Exercícios genéricos que não refletem situações reais de negócios ou clientes.", solution: "Construção orientada a cenários reais com responsabilidade e clareza." },
  { id: 14, cat: "automacao", img: "./images/projetos/projeto-1.jpg", title: "Projeto 14 — Atendimento & Marcações 24 Horas", problem: "Pedidos de informação e marcações ficam parados fora de horas ou sobrecarregam a equipa.", solution: "Fluxo contínuo de acolhimento e agendamento estruturado com encaminhamento claro." },
  { id: 15, cat: "automacao", img: "./images/projetos/projeto-2.jpg", title: "Projeto 15 — Orçamento em Segundos (Devis Express)", problem: "Demora na preparação de orçamentos manuais faz perder clientes com intenção imediata.", solution: "Recolha rápida dos dados essenciais para gerar proposta/orçamento com rapidez e revisão." },
  { id: 16, cat: "sites", img: "./images/projetos/projeto-4.jpg", title: "Projeto 16 — Contratos & App de Prestação de Serviços", problem: "Formalizar acordos e condições de serviço demora ou gera falta de clareza entre partes.", solution: "Estrutura/aplicação orientada para preparar e organizar contratos de prestação de serviços." },
  { id: 17, cat: "automacao", img: "./images/projetos/projeto-12.jpg", title: "Projeto 17 — Controlo Digital de Trabalhadores & Equipa", problem: "Dificuldade em acompanhar presenças, tarefas ou turnos de equipa de forma simples.", solution: "Registo digital estruturado para acompanhamento operacional da equipa no dia a dia." },
  { id: 18, cat: "automacao", img: "./images/projetos/projeto-6.jpg", title: "Projeto 18 — Faturação & Extração Automática de Faturas", problem: "Digitar manualmente dados de faturas e documentos consome tempo e gera erros de transcrição.", solution: "Leitura e extração estruturada dos dados das faturas para agilizar a organização com revisão humana." },
  { id: 19, cat: "automacao", img: "./images/projetos/projeto-9.jpg", title: "Projeto 19 — Triagem e Organização de E-mail", problem: "Caixa de entrada cheia mistura pedidos urgentes, faturas e dúvidas gerais sem prioridade.", solution: "Classificação e encaminhamento organizado das mensagens para resposta mais rápida e clara." },
  { id: 20, cat: "automacao", img: "./images/projetos/projeto-2.jpg", title: "Projeto 20 — Cobrança e Lembretes de Pagamento", problem: "Mensalidades, faturas e renovações atrasam por falta de acompanhamento sistemático.", solution: "Fluxo de avisos e lembretes estruturados com confirmação e revisão humana." },
  { id: 21, cat: "automacao", img: "./images/projetos/projeto-1.jpg", title: "Projeto 21 — Resposta Rápida e Qualificação de Clientes", problem: "Demora na primeira resposta faz potenciais clientes fecharem com a concorrência.", solution: "Captação imediata dos dados essenciais e encaminhamento direto para atendimento." },
  { id: 22, cat: "automacao", img: "./images/projetos/projeto-12.jpg", title: "Projeto 22 — Relatórios Simples de Vendas e Pedidos", problem: "Dados espalhados dificultam ver o que entrou, o que está pendente e onde há gargalos.", solution: "Consolidação clara de indicadores e estados de pedido para decisão rápida." },
  { id: 23, cat: "sites", img: "./images/projetos/projeto-8.jpg", title: "Projeto 23 — Onboarding e Recolha de Documentos", problem: "Pedir documentos e dados iniciais por mensagens soltas gera atrasos e idas e voltas.", solution: "Fluxo guiado de recolha e validação inicial de documentos ou fichas de cliente." },
  { id: 24, cat: "sites", img: "./images/projetos/projeto-4.jpg", title: "Projeto 24 — Catálogo / Vitrine Ligada ao Atendimento", problem: "Oferta pouco clara obriga a explicar tudo do zero em cada conversa.", solution: "Página visual organizada por serviços/produtos ligada ao pedido ou orçamento." },
  { id: 25, cat: "automacao", img: "./images/projetos/projeto-6.jpg", title: "Projeto 25 — Reativação de Clientes e Orçamentos Abertos", problem: "Orçamentos enviados e clientes antigos ficam esquecidos sem acompanhamento.", solution: "Rotina leve de recontacto e follow-up com validação humana para recuperar oportunidades." },
  { id: 26, cat: "formandos", img: "./images/projetos/projeto-3.jpg", title: "Projeto 26 — Pós-Atendimento, Avaliações e Indicações", problem: "Após a entrega, o contacto acaba sem recolher feedback ou gerar novas recomendações.", solution: "Sequência simples pós-entrega para pedir avaliação e incentivar indicações naturais." },
  { id: 27, cat: "automacao", img: "./images/projetos/projeto-11.jpg", title: "Projeto 27 — Controlo de Stocks, Encomendas e Entregas", problem: "Falhas de stock ou atrasos na entrega só são notados tarde demais.", solution: "Registo estruturado de entradas, saídas e alertas preventivos de reposição." },
  { id: 28, cat: "automacao", img: "./images/projetos/projeto-13.jpg", title: "Projeto 28 — Central de Pedidos Para Equipas em Campo", problem: "Equipas fora do escritório reportam estados, fotos ou ocorrências de forma dispersa.", solution: "Canal único e estruturado para centralizar ocorrências e atualizações de campo." }
];

const PROBLEM_OPTIONS = {
  pt: [
    { value: "geral_base", label: "Aprender a base / alinhar primeiro" },
    { value: "atendimento_24h", label: "Atendimento e marcações 24 horas" },
    { value: "orcamento_segundos", label: "Orçamento em segundos (Devis Express)" },
    { value: "contratos_servicos", label: "Contratos de prestação de serviços / App" },
    { value: "controlo_trabalhadores", label: "Controlo digital de trabalhadores / equipa" },
    { value: "faturacao_extraccao", label: "Faturação e extração automática de faturas" },
    { value: "triagem_email", label: "Triagem e organização de e-mail" },
    { value: "cobranca_lembretes", label: "Cobrança e lembretes de pagamentos / renovações" },
    { value: "qualificacao_resposta", label: "Resposta rápida e qualificação de novos clientes" },
    { value: "relatorios_simples", label: "Relatórios simples de vendas, caixa e pedidos" },
    { value: "onboarding_documentos", label: "Onboarding e recolha de documentos / fichas" },
    { value: "catalogo_vitrine", label: "Catálogo / vitrine digital ligada ao atendimento" },
    { value: "reativacao_clientes", label: "Reativação de clientes e orçamentos em aberto" },
    { value: "pos_atendimento_avaliacoes", label: "Pós-atendimento, avaliações e indicações" },
    { value: "stock_entregas", label: "Gestão de stocks, encomendas e entregas" },
    { value: "equipas_campo", label: "Central de pedidos para equipas em campo / obra" }
  ],
  fr: [
    { value: "geral_base", label: "Apprendre les bases / cadrer d'abord" },
    { value: "atendimento_24h", label: "Accueil et rendez-vous 24h/24" },
    { value: "orcamento_segundos", label: "Devis en quelques secondes (Devis Express)" },
    { value: "contratos_servicos", label: "Contrats de prestation / App contrats" },
    { value: "controlo_trabalhadores", label: "Suivi digital des employés / équipe" },
    { value: "faturacao_extraccao", label: "Facturation et extraction automatique de factures" },
    { value: "triagem_email", label: "Tri et organisation des e-mails" },
    { value: "cobranca_lembretes", label: "Relances et rappels de paiements / renouvellements" },
    { value: "qualificacao_resposta", label: "Réponse rapide et qualification des prospects" },
    { value: "relatorios_simples", label: "Tableaux et rapports simples de ventes / demandes" },
    { value: "onboarding_documentos", label: "Onboarding et collecte de documents / dossiers" },
    { value: "catalogo_vitrine", label: "Catalogue / vitrine reliée au contact direct" },
    { value: "reativacao_clientes", label: "Réactivation clients et devis en attente" },
    { value: "pos_atendimento_avaliacoes", label: "Suivi post-service, avis et recommandations" },
    { value: "stock_entregas", label: "Suivi des stocks, commandes et livraisons" },
    { value: "equipas_campo", label: "Centralisation des retours pour équipes terrain" }
  ],
  en: [
    { value: "geral_base", label: "Learn the basics / align first" },
    { value: "atendimento_24h", label: "24/7 support and bookings" },
    { value: "orcamento_segundos", label: "Quotes in seconds (Express Quote)" },
    { value: "contratos_servicos", label: "Service contracts / Contract app" },
    { value: "controlo_trabalhadores", label: "Digital worker & team tracking" },
    { value: "faturacao_extraccao", label: "Invoicing and automatic invoice extraction" },
    { value: "triagem_email", label: "Email triage and inbox organization" },
    { value: "cobranca_lembretes", label: "Payment & renewal reminders and follow-ups" },
    { value: "qualificacao_resposta", label: "Fast response and new lead qualification" },
    { value: "relatorios_simples", label: "Simple sales, cash and request reports" },
    { value: "onboarding_documentos", label: "Client onboarding and document collection" },
    { value: "catalogo_vitrine", label: "Digital showcase / catalog linked to inquiry" },
    { value: "reativacao_clientes", label: "Reactivating past clients and open quotes" },
    { value: "pos_atendimento_avaliacoes", label: "Post-service follow-up, reviews and referrals" },
    { value: "stock_entregas", label: "Stock, orders and delivery tracking" },
    { value: "equipas_campo", label: "Request hub for field / on-site teams" }
  ],
  cv: [
    { value: "geral_base", label: "Prende bazi / linia primeru" },
    { value: "atendimento_24h", label: "Atendimentu i markason 24 óra" },
    { value: "orcamento_segundos", label: "Orsamentu na sigundu (Devis Express)" },
    { value: "contratos_servicos", label: "Kontratu di sirvisu / App di kontratu" },
    { value: "controlo_trabalhadores", label: "Kontrolu dijitál di trabadjador / ekipa" },
    { value: "faturacao_extraccao", label: "Faturason i strason outomátiku di fatura" },
    { value: "triagem_email", label: "Triajen i organizason di e-mail" },
    { value: "cobranca_lembretes", label: "Kobrason i lenbreti di pagamentu / renovason" },
    { value: "qualificacao_resposta", label: "Resposta rápidu i kualifikason di novu klienti" },
    { value: "relatorios_simples", label: "Ralatáriu sinples di venda, kaixa i pididu" },
    { value: "onboarding_documentos", label: "Rekolha di dokumentu i ficha di entrada" },
    { value: "catalogo_vitrine", label: "Katálogu / vitrini ligadu na atendimentu" },
    { value: "reativacao_clientes", label: "Reativa klienti antigu i orsamentu abertu" },
    { value: "pos_atendimento_avaliacoes", label: "Pós-atendimentu, avaliason i endikason" },
    { value: "stock_entregas", label: "Kontrolu di stóki, enkomenda i entréga" },
    { value: "equipas_campo", label: "Sentru di pididu pa ekipa na kampu / óbra" }
  ]
};

const COPY = {
  pt: {
    brandSub: "Formação & Soluções Digitais",
    navTracks: "Percursos",
    navProjects: "Projetos",
    navEnroll: "Inscrição",
    navReviews: "Avaliações",
    navFaq: "FAQ",
    heroPill: "Formação prática • Renda extra realista • Criação de Sites & Automação",
    heroTitle: "CVBoy Academy — Formação em Criação de Sites & Automação de Empresas",
    heroLead: "Para quem quer desenvolver competências práticas ou ganhar um extra no tempo livre, para escritórios e negócios de qualquer setor e para quem prefere encomendar pronto.",
    heroNote: "Primeiro alinhamos o teu objetivo numa conversa ou sessão (sem tabela fixa na página). Começa pelo simples na prática — sem promessa de lucro automático ou emprego garantido.",
    heroMicroTrust: "Sem compromisso inicial • Compatível com o teu emprego ou rotina atual.",
    ctaEnroll: "Quero alinhar o meu plano",
    ctaSession: "Agenda Online (Google Meet)",
    ctaWhatsapp: "Falar no WhatsApp",
    floatingWaText: "WhatsApp",
    waMessage: "Olá! Vi a CVBoy Academy e quero alinhar o meu objetivo (formação/renda extra, negócio ou solução pronta).",
    quickCardTitle: "Por que começar agora?",
    quickCardList: [
      "4 idiomas: Português, Francês, Inglês e Crioulo Cabo-Verdiano",
      "Serve para renda extra realista, escritórios, advogados, lojas e serviços",
      "Aulas online e presenciais em várias faixas horárias, começando pelo simples",
      "Sem decisão no escuro: alinhas o formato em conversa/sessão ou WhatsApp"
    ],
    quickCardFooter: "Dúvidas rápidas? Fala connosco pelo botão do WhatsApp ou agenda sessão online.",
    tracksTitle: "Três caminhos claros para qualquer setor",
    tracksSub: "Escolhe o caminho que faz sentido para ti hoje — do primeiro passo prático à delegação.",
    tracks: [
      { title: "Particulares & Renda Extra", text: "Aprende a criar sites, páginas de contacto e fluxos simples passo a passo para trabalhos extra no tempo livre ou apoio a pequenos negócios locais." },
      { title: "Empresas, Escritórios & Todos os Setores", text: "Aplica sites, triagem de pedidos, marcações e organização operacional em escritórios (advogados, contabilistas), lojas, clínicas ou serviços com revisão humana." },
      { title: "Quero Que Façam Por Mim", text: "Se preferes delegar um site, sistema ou automação para o teu negócio ou escritório, marca sessão e pede orçamento direto." }
    ],
    buildTitle: "O que consegues montar na prática",
    buildList: [
      "Uma página profissional com botão de WhatsApp pronta a receber pedidos",
      "Um formulário organizado que recolhe e separa contactos sem perder clientes",
      "Um primeiro portfólio simples para apresentar serviços a clientes ou equipas"
    ],
    noNeedTitle: "Não precisas de:",
    noNeedList: [
      "Saber programar para dar os primeiros passos",
      "Largar o teu emprego, negócio ou rotina atual",
      "Comprar ferramentas caras ou complexas logo no início"
    ],
    fitYesTitle: "Para quem faz sentido",
    fitYesList: [
      "Quem quer aprender a montar sites e fluxos práticos no seu ritmo.",
      "Quem procura uma base séria para serviços extra ou apoio digital.",
      "Empresas, escritórios e profissionais que precisam organizar pedidos."
    ],
    fitNoTitle: "Para quem não é indicado",
    fitNoList: [
      "Quem procura promessas de dinheiro fácil, lucro automático ou emprego garantido.",
      "Quem não quer praticar nem alinhar o objetivo real do projeto."
    ],
    formatsTitle: "Formatos, etapas e horários feitos para a tua rotina",
    formatsSub: "Avança por etapas práticas — entender a base, montar algo útil e ajustar com acompanhamento.",
    formats: [
      { title: "Online + Presencial por Etapas", text: "Começa pelo simples online ou em sessão presencial, com foco em aplicação real e revisão humana." },
      { title: "Todas as faixas horárias", text: "Opções de manhã, tarde, noite / pós-laboral e fim de semana conforme disponibilidade." }
    ],
    projectsTitle: "Projetos, Formandos & Problemas Resolvidos",
    projectsSub: "Clica para abrir os 2 vídeos e os projetos/casos práticos (mantém a página curta e rápida).",
    openMediaBtn: "Ver Vídeos & Projetos",
    closeMediaBtn: "Fechar Vídeos & Projetos",
    video1Title: "Apresentação & Bastidores da Academia",
    video1Desc: "Visão geral da abordagem prática, organização e acompanhamento.",
    video2Title: "Demonstração Prática & Estrutura Digital",
    video2Desc: "Como estruturar soluções e fluxos úteis para negócios e projetos.",
    filterAll: "Todos",
    filterSites: "Sites & Presença",
    filterAuto: "Automação & Fluxos",
    filterLearners: "Formandos & Prática",
    problemLabel: "Problema:",
    solutionLabel: "Solução:",
    askSimilar: "Pedir info semelhante",
    ytHook: "Queres ver demonstrações práticas antes de te inscreveres?",
    ytCtaLabel: "Ver vídeos & subscrever no YouTube",
    formTitle: "Inscrição, Sessão ou Orçamento",
    formSub: "Preenche os dados essenciais em menos de 1 minuto. A tua inscrição segue para acompanhamento com revisão humana.",
    urgencyPill: "Vagas limitadas por semana devido ao acompanhamento próximo e revisão humana.",
    stepsTitle: "O que acontece depois de enviares?",
    stepsList: [
      "Preenches os teus dados e objetivo em menos de 1 minuto.",
      "Analisamos o teu perfil (renda extra, negócio ou encomenda).",
      "Respondemos no teu WhatsApp ou email para alinhar o próximo passo — sem pressão."
    ],
    quickPickTitle: "Atalho rápido (preenche o objetivo automaticamente):",
    presetExtra: "Renda extra / serviços",
    presetBusiness: "Negócio / escritório",
    presetDone: "Encomenda pronta",
    presetExtraText: "Quero aprender passo a passo no tempo livre para criar sites e fluxos simples e fazer trabalhos extra.",
    presetBusinessText: "Tenho um negócio/escritório e quero organizar pedidos, atendimento e presença digital.",
    presetDoneText: "Prefiro encomendar um site ou automação pronta para o meu negócio e pedir orçamento.",
    rgpdTitle: "Política de Dados & RGPD",
    rgpdText: "Recolhemos apenas os dados necessários para responder ao teu pedido (nome, contacto, idioma, perfil, modalidade, faixa horária e objetivo). Não envies senhas, PINs nem dados bancários sensíveis.",
    lblNome: "Nome completo *",
    lblWhatsapp: "WhatsApp / Telefone",
    lblEmail: "E-mail (Gmail, Outlook, Hotmail ou empresa)",
    lblPerfil: "Objetivo / Perfil",
    lblModalidade: "Modalidade",
    lblHorario: "Faixa horária preferida",
    lblProblemaPrioritario: "Problema prioritário / foco",
    lblObjetivo: "Qual é o teu setor e o que queres aprender, organizar ou resolver? *",
    lblRgpdCheck: "Aceito a política de dados (RGPD) e o tratamento deste contacto para resposta sobre formação, sessão ou orçamento. *",
    btnSubmit: "Quero alinhar o meu plano",
    btnSending: "A enviar...",
    msgMissing: "Preenche nome, objetivo, aceita o RGPD e indica pelo menos WhatsApp ou e-mail.",
    msgInvalidEmail: "Indica um e-mail válido.",
    msgSuccess: "Pedido registado com sucesso! Em breve alinhamos os detalhes com revisão humana.",
    msgSuccessWa: "Falar agora no WhatsApp",
    msgSuccessBook: "Marcar sessão na Agenda",
    msgError: "Não foi possível enviar agora. Podes falar diretamente pelo WhatsApp ou marcar sessão.",
    reviewsTitle: "Avaliações dos Alunos (Estrelas)",
    reviewsSub: "Apenas avaliações reais revistas antes da publicação, para manter transparência e confiança.",
    reviewsEmptyNote: "As primeiras avaliações verificadas aparecerão aqui após revisão humana.",
    reviewFormTitle: "Deixar avaliação com estrelas",
    lblStars: "A tua avaliação (1 a 5 estrelas) *",
    lblRevNome: "Nome ou inicial (ex.: M.T.) *",
    lblRevPerfil: "Perfil",
    lblRevModalidade: "Modalidade",
    lblRevComentario: "Comentário curto sobre a experiência *",
    lblRevRgpd: "Aceito a política de dados (RGPD) e a revisão humana antes de qualquer eventual publicação. *",
    btnReviewSubmit: "Enviar avaliação",
    revMissing: "Preenche nome/inicial, comentário curto e aceita o RGPD para enviar a avaliação.",
    revSuccess: "Avaliação recebida! Ficará pendente de revisão humana antes de ser publicada.",
    revError: "Não foi possível registar a avaliação agora. Tenta novamente em instantes.",
    faqTitle: "Perguntas Frequentes (FAQ)",
    faqs: [
      { q: "Os preços aparecem na página?", a: "Não. Primeiro entendemos o teu objetivo numa conversa, sessão ou WhatsApp para indicar o formato mais justo." },
      { q: "Serve para quem quer ganhar um extra no tempo livre?", a: "Sim, podes aprender competências práticas para trabalhos digitais simples, sempre no teu ritmo — sem promessa de ganho garantido." },
      { q: "Serve apenas para lojas ou também para outros setores?", a: "Serve para qualquer setor: escritórios de advogados, contabilistas, clínicas, serviços, comércio e particulares." },
      { q: "Em que idiomas posso acompanhar?", a: "Em Português, Francês, Inglês e Crioulo Cabo-Verdiano." }
    ],
    footerBrand: "CV BOY RECORDS PRODUCTIONS • RGPD & Transparência",
    footerDisclaimer: "Formação prática, criação de sites e automação com revisão humana. Dados tratados conforme o RGPD apenas para resposta ao pedido, agendamento ou orçamento — sem venda a terceiros. Para alterar ou eliminar dados, contacta-nos diretamente. Sem promessas de lucro automático ou emprego garantido.",
    footerCopyright: "© 2027 CV BOY RECORDS PRODUCTIONS • Todos os direitos reservados",
    footerBookingLink: "Agenda Online",
    footerAgencyLink: "Agência Digital",
    footerMainSiteLink: "CVBoy Records",
    footerFormLink: "Ir para inscrição",
    footerReviewsLink: "Avaliações",
    footerCopyBtn: "Copiar link",
    footerCopyOk: "Link copiado!",
    footerWaLink: "WhatsApp",
    profiles: [
      { value: "particular_renda_extra", label: "Particular — aprender para renda extra / serviços" },
      { value: "empresa_qualquer_setor", label: "Empresa / escritório (qualquer setor)" },
      { value: "quero_pronto", label: "Quero que façam por mim (orçamento)" }
    ],
    modalities: [
      { value: "online", label: "Online" },
      { value: "presencial", label: "Presencial" },
      { value: "hibrido", label: "Híbrido (Online + Presencial)" }
    ],
    schedules: [
      { value: "manha", label: "Manhã" },
      { value: "tarde", label: "Tarde" },
      { value: "noite_pos_laboral", label: "Noite / Pós-laboral" },
      { value: "fim_de_semana", label: "Fim de semana" }
    ]
  },
  fr: {
    brandSub: "Formation & Solutions Digitales",
    navTracks: "Parcours",
    navProjects: "Projets",
    navEnroll: "Inscription",
    navReviews: "Avis",
    navFaq: "FAQ",
    heroPill: "Formation pratique • Revenu complémentaire réaliste • Sites & Automatisation",
    heroTitle: "CVBoy Academy — Formation en Création de Sites & Automatisation d'Entreprise",
    heroLead: "Pour développer des compétences pratiques ou un complément de revenu sur votre temps libre, pour les bureaux et entreprises de tout secteur, ou pour déléguer clé en main.",
    heroNote: "Nous alignons d'abord votre objectif lors d'un échange ou d'une session (sans grille de prix fixe affichée). Pas de promesse de gain automatique ni d'emploi garanti.",
    heroMicroTrust: "Sans engagement initial • Compatible avec votre emploi ou rythme actuel.",
    ctaEnroll: "Je veux aligner mon plan",
    ctaSession: "Agenda en ligne (Google Meet)",
    ctaWhatsapp: "Parler sur WhatsApp",
    floatingWaText: "WhatsApp",
    waMessage: "Bonjour ! J'ai vu CVBoy Academy et je souhaite échanger sur mon objectif.",
    quickCardTitle: "Pourquoi commencer maintenant ?",
    quickCardList: [
      "4 langues : Portugais, Français, Anglais et Créole Cap-Verdien",
      "Adapté au complément de revenu réaliste, bureaux, avocats et commerces",
      "Cours en ligne et présentiel selon vos horaires, en partant du simple",
      "Aucune décision à l'aveugle : échange clair avant de démarrer"
    ],
    quickCardFooter: "Question rapide ? Écrivez-nous sur WhatsApp ou réservez un créneau.",
    tracksTitle: "Trois parcours clairs pour tout secteur",
    tracksSub: "Choisissez le chemin adapté à votre situation actuelle.",
    tracks: [
      { title: "Particuliers & Revenu Extra", text: "Apprenez à créer des sites et flux simples pas à pas pour proposer des services sur votre temps libre." },
      { title: "Entreprises, Bureaux & Tous Secteurs", text: "Sites, tri des demandes, rendez-vous et organisation opérationnelle avec validation humaine." },
      { title: "Clé en main (Fait pour moi)", text: "Si vous préférez déléguer un site ou une automatisation, demandez un devis direct." }
    ],
    buildTitle: "Ce que vous apprenez à construire",
    buildList: [
      "Une page professionnelle avec bouton WhatsApp prête à recevoir des demandes",
      "Un formulaire organisé qui trie vos contacts sans perdre de clients",
      "Un premier portfolio concret pour présenter vos services"
    ],
    noNeedTitle: "Pas besoin de :",
    noNeedList: [
      "Savoir coder pour faire vos premiers pas",
      "Quitter votre emploi ou activité actuelle",
      "Acheter des outils chers au démarrage"
    ],
    fitYesTitle: "Pour qui c'est adapté",
    fitYesList: [
      "Ceux qui veulent apprendre des bases pratiques à leur rythme.",
      "Ceux qui cherchent une compétence sérieuse pour des missions extra.",
      "Les entreprises et bureaux qui veulent organiser leurs demandes."
    ],
    fitNoTitle: "Pour qui ce n'est pas adapté",
    fitNoList: [
      "Ceux qui cherchent de l'argent facile ou des gains garantis.",
      "Ceux qui ne veulent pas pratiquer."
    ],
    formatsTitle: "Formats et horaires adaptés à votre rythme",
    formatsSub: "Avancez étape par étape avec accompagnement humain.",
    formats: [
      { title: "En ligne + Présentiel", text: "Démarrez simplement avec un suivi concret et des révisions humaines." },
      { title: "Toutes plages horaires", text: "Matin, après-midi, soir et week-end selon disponibilité." }
    ],
    projectsTitle: "Projets, Apprenants & Problèmes Résolus",
    projectsSub: "Cliquez pour ouvrir les 2 vidéos et les projets pratiques.",
    openMediaBtn: "Voir Vidéos & Projets",
    closeMediaBtn: "Masquer Vidéos & Projets",
    video1Title: "Présentation & Coulisses",
    video1Desc: "Aperçu de la méthode pratique et du suivi.",
    video2Title: "Démonstration Pratique",
    video2Desc: "Comment structurer des flux utiles.",
    filterAll: "Tous",
    filterSites: "Sites & Présence",
    filterAuto: "Automatisation & Flux",
    filterLearners: "Apprenants & Pratique",
    problemLabel: "Problème :",
    solutionLabel: "Solution :",
    askSimilar: "Demander une info similaire",
    ytHook: "Envie de voir des démos pratiques avant de vous inscrire ?",
    ytCtaLabel: "Voir les vidéos & s'abonner sur YouTube",
    formTitle: "Inscription, Session ou Devis",
    formSub: "Remplissez l'essentiel en moins d'une minute.",
    urgencyPill: "Places limitées par semaine pour assurer un suivi humain.",
    stepsTitle: "Que se passe-t-il après l'envoi ?",
    stepsList: [
      "Vous envoyez votre objectif en moins d'une minute.",
      "Nous analysons votre besoin (extra, entreprise ou devis).",
      "Réponse sur WhatsApp ou e-mail sans pression."
    ],
    quickPickTitle: "Raccourci rapide :",
    presetExtra: "Revenu extra / services",
    presetBusiness: "Entreprise / bureau",
    presetDone: "Clé en main",
    presetExtraText: "Je veux apprendre pas à pas sur mon temps libre pour créer des sites et flux simples.",
    presetBusinessText: "J'ai une entreprise/bureau et je veux organiser mes demandes et ma présence web.",
    presetDoneText: "Je préfère déléguer la création d'un site ou d'une automatisation et recevoir un devis.",
    rgpdTitle: "Politique de Données & RGPD",
    rgpdText: "Nous collectons uniquement les données nécessaires pour vous répondre. N'envoyez jamais de mots de passe ni de données bancaires.",
    lblNome: "Nom complet *",
    lblWhatsapp: "WhatsApp / Téléphone",
    lblEmail: "E-mail",
    lblPerfil: "Objectif / Profil",
    lblModalidade: "Modalité",
    lblHorario: "Créneau préféré",
    lblProblemaPrioritario: "Problème prioritaire / focus",
    lblObjetivo: "Quel est votre secteur et que souhaitez-vous apprendre ou résoudre ? *",
    lblRgpdCheck: "J'accepte la politique RGPD et le traitement de ma demande. *",
    btnSubmit: "Je veux aligner mon plan",
    btnSending: "Envoi...",
    msgMissing: "Remplissez le nom, l'objectif, le RGPD et au moins WhatsApp ou e-mail.",
    msgInvalidEmail: "Indiquez un e-mail valide.",
    msgSuccess: "Demande enregistrée ! Nous reviendrons vers vous rapidement.",
    msgSuccessWa: "Écrire sur WhatsApp",
    msgSuccessBook: "Réserver une session",
    msgError: "Envoi impossible. Contactez-nous via WhatsApp.",
    reviewsTitle: "Avis des Apprenants (Étoiles)",
    reviewsSub: "Uniquement des avis réels vérifiés avant publication.",
    reviewsEmptyNote: "Les premiers avis vérifiés apparaîtront ici après révision humaine.",
    reviewFormTitle: "Laisser un avis",
    lblStars: "Votre note (1 à 5 étoiles) *",
    lblRevNome: "Nom ou initiale *",
    lblRevPerfil: "Profil",
    lblRevModalidade: "Modalité",
    lblRevComentario: "Commentaire court *",
    lblRevRgpd: "J'accepte la politique RGPD et la révision avant publication. *",
    btnReviewSubmit: "Envoyer l'avis",
    revMissing: "Remplissez le nom, le commentaire et acceptez le RGPD.",
    revSuccess: "Avis reçu ! En attente de révision humaine.",
    revError: "Erreur lors de l'envoi de l'avis.",
    faqTitle: "Questions Fréquentes (FAQ)",
    faqs: [
      { q: "Les prix sont-ils affichés ?", a: "Non. Nous échangeons d'abord sur votre objectif pour proposer le format le plus juste." },
      { q: "Adapté pour un complément de revenu ?", a: "Oui, pour acquérir des compétences pratiques sur votre temps libre, sans promesse de gain garanti." },
      { q: "Quelles langues sont disponibles ?", a: "Portugais, Français, Anglais et Créole Cap-Verdien." }
    ],
    footerBrand: "CV BOY RECORDS PRODUCTIONS • RGPD & Transparence",
    footerDisclaimer: "Formation pratique, sites et automatisation avec révision humaine. Données traitées selon le RGPD uniquement pour répondre à votre demande, rendez-vous ou devis — sans cession à des tiers. Droit d'accès, rectification et suppression sur simple contact. Sans promesse de gain automatique.",
    footerCopyright: "© 2027 CV BOY RECORDS PRODUCTIONS • Tous droits réservés",
    footerBookingLink: "Agenda en ligne",
    footerAgencyLink: "Agence Digitale",
    footerMainSiteLink: "CVBoy Records",
    footerFormLink: "Inscription",
    footerReviewsLink: "Avis",
    footerCopyBtn: "Copier le lien",
    footerCopyOk: "Lien copié !",
    footerWaLink: "WhatsApp",
    profiles: [
      { value: "particular_renda_extra", label: "Particulier — revenu extra / services" },
      { value: "empresa_qualquer_setor", label: "Entreprise / bureau (tout secteur)" },
      { value: "quero_pronto", label: "Clé en main (devis)" }
    ],
    modalities: [
      { value: "online", label: "En ligne" },
      { value: "presencial", label: "Présentiel" },
      { value: "hibrido", label: "Hybride" }
    ],
    schedules: [
      { value: "manha", label: "Matin" },
      { value: "tarde", label: "Après-midi" },
      { value: "noite_pos_laboral", label: "Soir" },
      { value: "fim_de_semana", label: "Week-end" }
    ]
  },
  en: {
    brandSub: "Training & Digital Solutions",
    navTracks: "Tracks",
    navProjects: "Projects",
    navEnroll: "Enroll",
    navReviews: "Reviews",
    navFaq: "FAQ",
    heroPill: "Hands-on training • Realistic side income • Websites & Automation",
    heroTitle: "CVBoy Academy — Website Creation & Business Automation Training",
    heroLead: "For building practical skills or realistic side income in your spare time, for offices and businesses in any industry, or done-for-you delivery.",
    heroNote: "We align your goal in a quick chat or session first (no fixed price table on the page). No guaranteed income or job promises.",
    heroMicroTrust: "No commitment • Compatible with your current job or schedule.",
    ctaEnroll: "Align my plan",
    ctaSession: "Online Booking (Google Meet)",
    ctaWhatsapp: "Chat on WhatsApp",
    floatingWaText: "WhatsApp",
    waMessage: "Hello! I saw CVBoy Academy and would like to discuss my goal.",
    quickCardTitle: "Why start now?",
    quickCardList: [
      "4 languages: Portuguese, French, English, and Cape Verdean Creole",
      "Works for realistic side income, offices, lawyers, shops, and services",
      "Online and in-person options across flexible time slots",
      "Clear alignment before starting"
    ],
    quickCardFooter: "Quick question? Reach us on WhatsApp or book a session.",
    tracksTitle: "Three clear paths for any industry",
    tracksSub: "Pick the path that fits your goal today.",
    tracks: [
      { title: "Individuals & Side Income", text: "Learn step by step to build simple sites and workflows for spare-time services." },
      { title: "Businesses, Offices & Any Sector", text: "Websites, request triage, booking, and operational structure with human review." },
      { title: "Done For You", text: "Prefer to delegate a site or automation? Book a session and request a quote." }
    ],
    buildTitle: "What you can build",
    buildList: [
      "A clean business page with WhatsApp CTA ready for leads",
      "An organized form that routes requests without losing clients",
      "A starter portfolio to present your services"
    ],
    noNeedTitle: "You don't need:",
    noNeedList: [
      "Coding experience to get started",
      "To quit your current job or routine",
      "Expensive tools on day one"
    ],
    fitYesTitle: "Good fit for",
    fitYesList: [
      "People who want practical step-by-step skills.",
      "Anyone building a serious base for extra digital services.",
      "Teams and offices organizing client requests."
    ],
    fitNoTitle: "Not a fit for",
    fitNoList: [
      "People looking for guaranteed money or shortcuts.",
      "Anyone unwilling to practice."
    ],
    formatsTitle: "Formats & schedules built for your routine",
    formatsSub: "Step-by-step progress with human guidance.",
    formats: [
      { title: "Online + In-Person", text: "Start simple with real application and human review." },
      { title: "Flexible time slots", text: "Morning, afternoon, evening, and weekend options." }
    ],
    projectsTitle: "Projects, Learners & Problems Solved",
    projectsSub: "Click to open the 2 videos and practical projects.",
    openMediaBtn: "Show Videos & Projects",
    closeMediaBtn: "Hide Videos & Projects",
    video1Title: "Academy Overview",
    video1Desc: "Hands-on approach and guidance overview.",
    video2Title: "Practical Demo",
    video2Desc: "How to structure useful digital workflows.",
    filterAll: "All",
    filterSites: "Sites & Presence",
    filterAuto: "Automation & Flows",
    filterLearners: "Learners & Practice",
    problemLabel: "Problem:",
    solutionLabel: "Solution:",
    askSimilar: "Ask about similar",
    ytHook: "Want to see practical demos before enrolling?",
    ytCtaLabel: "Watch videos & subscribe on YouTube",
    formTitle: "Enrollment, Session or Quote",
    formSub: "Fill in the essentials in under a minute.",
    urgencyPill: "Limited weekly spots to keep close human review.",
    stepsTitle: "What happens next?",
    stepsList: [
      "You share your goal in under 1 minute.",
      "We review your profile (side income, business, or quote).",
      "We reply on WhatsApp or email with no pressure."
    ],
    quickPickTitle: "Quick shortcut:",
    presetExtra: "Side income / services",
    presetBusiness: "Business / office",
    presetDone: "Done for you",
    presetExtraText: "I want to learn step by step in my spare time to build simple sites and workflows.",
    presetBusinessText: "I run a business/office and want to organize requests and online presence.",
    presetDoneText: "I prefer to request a done-for-you site or automation quote.",
    rgpdTitle: "Data Policy & GDPR",
    rgpdText: "We only collect what is needed to respond. Never send passwords or sensitive bank details.",
    lblNome: "Full name *",
    lblWhatsapp: "WhatsApp / Phone",
    lblEmail: "Email",
    lblPerfil: "Goal / Profile",
    lblModalidade: "Format",
    lblHorario: "Preferred schedule",
    lblProblemaPrioritario: "Priority problem / focus",
    lblObjetivo: "What is your sector and what do you want to learn or solve? *",
    lblRgpdCheck: "I accept the GDPR policy and processing of my request. *",
    btnSubmit: "Align my plan",
    btnSending: "Sending...",
    msgMissing: "Please fill name, goal, GDPR checkbox, and WhatsApp or email.",
    msgInvalidEmail: "Please enter a valid email.",
    msgSuccess: "Request saved! We will follow up with human review shortly.",
    msgSuccessWa: "Chat on WhatsApp",
    msgSuccessBook: "Book a Session",
    msgError: "Could not send right now. Please use WhatsApp.",
    reviewsTitle: "Student Reviews (Stars)",
    reviewsSub: "Only real verified reviews appear here after human review.",
    reviewsEmptyNote: "The first verified reviews will appear here after human review.",
    reviewFormTitle: "Leave a star review",
    lblStars: "Your rating (1 to 5 stars) *",
    lblRevNome: "Name or initial *",
    lblRevPerfil: "Profile",
    lblRevModalidade: "Format",
    lblRevComentario: "Short comment *",
    lblRevRgpd: "I accept the GDPR policy and review before publishing. *",
    btnReviewSubmit: "Submit review",
    revMissing: "Please enter name, comment, and accept GDPR.",
    revSuccess: "Review received! Pending human review.",
    revError: "Could not submit review right now.",
    faqTitle: "Frequently Asked Questions (FAQ)",
    faqs: [
      { q: "Are prices listed?", a: "No. We align your goal first to recommend the right format." },
      { q: "Is this good for side income?", a: "Yes, to learn practical skills in your spare time — no guaranteed income promises." },
      { q: "Which languages are supported?", a: "Portuguese, French, English, and Cape Verdean Creole." }
    ],
    footerBrand: "CV BOY RECORDS PRODUCTIONS • GDPR & Transparency",
    footerDisclaimer: "Hands-on training, websites and automation with human review. Data processed under GDPR solely to reply to your inquiry, booking or quote — never sold to third parties. Contact us to request access, correction or deletion. No guaranteed income or job promises.",
    footerCopyright: "© 2027 CV BOY RECORDS PRODUCTIONS • All rights reserved",
    footerBookingLink: "Online Booking",
    footerAgencyLink: "Digital Agency",
    footerMainSiteLink: "CVBoy Records",
    footerFormLink: "Enroll",
    footerReviewsLink: "Reviews",
    footerCopyBtn: "Copy link",
    footerCopyOk: "Link copied!",
    footerWaLink: "WhatsApp",
    profiles: [
      { value: "particular_renda_extra", label: "Individual — side income / services" },
      { value: "empresa_qualquer_setor", label: "Business / office (any sector)" },
      { value: "quero_pronto", label: "Done for me (quote)" }
    ],
    modalities: [
      { value: "online", label: "Online" },
      { value: "presencial", label: "In-person" },
      { value: "hibrido", label: "Hybrid" }
    ],
    schedules: [
      { value: "manha", label: "Morning" },
      { value: "tarde", label: "Afternoon" },
      { value: "noite_pos_laboral", label: "Evening" },
      { value: "fim_de_semana", label: "Weekend" }
    ]
  },
  cv: {
    brandSub: "Formason & Soluson Digital",
    navTracks: "Kaminhus",
    navProjects: "Prujetus",
    navEnroll: "Inskrisôn",
    navReviews: "Avaliason",
    navFaq: "FAQ",
    heroPill: "Formason na prátika • Renda extra realista • Sites & Automason",
    heroTitle: "CVBoy Academy — Formason na Kriason di Sites & Automason",
    heroLead: "Pa ken ki krê prende na prátika o faze un extra na tenpu livri, pa skritóriu i negósiu di kalker setor, o pa ken ki krê tudu prontu.",
    heroNote: "Primeru nu ta linia bu objetivu na konversa o seson. Ka ten promésa di lukru outomátiku nen inprégu garantidu.",
    heroMicroTrust: "Sen konpromisu • Bu ka meste larga bu trabadju atual.",
    ctaEnroll: "N krê linia nha planu",
    ctaSession: "Agenda Online (Google Meet)",
    ctaWhatsapp: "Papia na WhatsApp",
    floatingWaText: "WhatsApp",
    waMessage: "Olá! N odja CVBoy Academy i N krê linia nha objetivu.",
    quickCardTitle: "Pamodi komesa gosi?",
    quickCardList: [
      "4 língua: Purtugês, Fransês, Inglês i Kriolu Kabuverdianu",
      "Ta sirbi pa renda extra, skritóriu, loja i sirvisus",
      "Online i presensial na vários oráriu",
      "Konversa klaru antis di komesa"
    ],
    quickCardFooter: "Dúvida rápidu? Manda mensaji na WhatsApp o marka seson.",
    tracksTitle: "Três kaminhu klaru pa kalker setor",
    tracksSub: "Skodji kaminhu ki ta faze sentidu pa bo oji.",
    tracks: [
      { title: "Partikular & Renda Extra", text: "Prende kria sites i fluksu sinples pasu a pasu pa trabadju extra na tenpu livri." },
      { title: "Enpréza, Skritóriu & Tudu Setor", text: "Aplika sites, triajen di pididu i organizason ku rivizon umanu." },
      { title: "N Krê Pa Faze Pa Mi", text: "Si bu prefiri enkomenda prontu, marka seson i pidi orsamentu." }
    ],
    buildTitle: "Kuza ki bu ta konsegue monta",
    buildList: [
      "Pájina prufisional ku buton di WhatsApp prontu pa pididu",
      "Formuláriu organizadu pa ka perde klienti",
      "Primeru portifóliu pa mostra bu sirvisu"
    ],
    noNeedTitle: "Bu ka meste di:",
    noNeedList: [
      "Sabi programa pa komesa",
      "Larga bu trabadju atual",
      "Kumpra ferramenta karu"
    ],
    fitYesTitle: "Pa ken ki ta sirbi",
    fitYesList: [
      "Ken ki krê prende na prátika na si ritmu.",
      "Ken ki krê faze sirvisu extra ku bazi sériu.",
      "Enpréza ki meste organiza pididu."
    ],
    fitNoTitle: "Pa ken ki ka indikadu",
    fitNoList: [
      "Ken ki ta buska dinheru fásil o lukru garantidu.",
      "Ken ki ka krê pratika."
    ],
    formatsTitle: "Formatu i oráriu pa bu rotina",
    formatsSub: "Avansa pasu a pasu ku akonpanhamentu.",
    formats: [
      { title: "Online + Presensial", text: "Komesa sinples ku aplikason real." },
      { title: "Tudu faixa orária", text: "Palmanhan, tardi, noiti i fim di simana." }
    ],
    projectsTitle: "Prujetus, Alunus & Prublemas Rizolvidu",
    projectsSub: "Klika pa abri 2 vídiu i prujetu prátiku.",
    openMediaBtn: "Odja Vídiu & Prujetu",
    closeMediaBtn: "Fexa Vídiu & Prujetu",
    video1Title: "Aprezentason di Akademia",
    video1Desc: "Vizon di abordajen prátika.",
    video2Title: "Demonstrason Prátika",
    video2Desc: "Modi organiza fluksu útil.",
    filterAll: "Tudu",
    filterSites: "Sites & Prezensa",
    filterAuto: "Automason & Fluksu",
    filterLearners: "Alunus & Prátika",
    problemLabel: "Prublema:",
    solutionLabel: "Soluson:",
    askSimilar: "Pidi info parsidu",
    ytHook: "Bu krê odja demonstrason na prátika antis di inskreve?",
    ytCtaLabel: "Odja vídius & inskreve na YouTube",
    formTitle: "Inskrisôn, Seson o Orsamentu",
    formSub: "Prenshe na ménus di 1 minutu.",
    urgencyPill: "Vaga limitadu pa simana pa mantên rivizon umanu.",
    stepsTitle: "Kuzê ki ta kontise dipôs?",
    stepsList: [
      "Bu ta manda bu objetivu na ménus di 1 minutu.",
      "Nu ta analiza bu perfil.",
      "Nu ta responde na WhatsApp o email sen preson."
    ],
    quickPickTitle: "Atalhu rápidu:",
    presetExtra: "Renda extra / sirvisu",
    presetBusiness: "Negósiu / skritóriu",
    presetDone: "Enkomenda prontu",
    presetExtraText: "N krê prende pasu a pasu na tenpu livri pa kria sites i fluksu sinples.",
    presetBusinessText: "N ten negósiu/skritóriu i N krê organiza pididu.",
    presetDoneText: "N prefiri enkomenda prontu i pidi orsamentu.",
    rgpdTitle: "Polítika di Dadus & RGPD",
    rgpdText: "Nu ta rekolhe sô dadus ki meste pa responde.",
    lblNome: "Nómi konpletu *",
    lblWhatsapp: "WhatsApp / Telefoni",
    lblEmail: "E-mail",
    lblPerfil: "Objetivu / Perfil",
    lblModalidade: "Modalidadi",
    lblHorario: "Oráriu preferidu",
    lblProblemaPrioritario: "Prublema prinsipál / foku",
    lblObjetivo: "Kual é bu setor i kuzê ki bu krê prende o rizolve? *",
    lblRgpdCheck: "N ta aseita polítika di dadus (RGPD). *",
    btnSubmit: "N krê linia nha planu",
    btnSending: "Ta manda...",
    msgMissing: "Prenshe nómi, objetivu, RGPD i WhatsApp o e-mail.",
    msgInvalidEmail: "Põe un e-mail válidu.",
    msgSuccess: "Pididu rejistadu ku susesu!",
    msgSuccessWa: "Papia na WhatsApp",
    msgSuccessBook: "Marka Seson",
    msgError: "Ka konsigi manda gosi. Uza WhatsApp.",
    reviewsTitle: "Avaliason di Alunus",
    reviewsSub: "Sô avaliason real dipôs di rivizon umanu.",
    reviewsEmptyNote: "Primeru avaliason verifikadu ta aparesi li.",
    reviewFormTitle: "Deixa avaliason",
    lblStars: "Bu avaliason (1 a 5 estrela) *",
    lblRevNome: "Nómi o inisial *",
    lblRevPerfil: "Perfil",
    lblRevModalidade: "Modalidadi",
    lblRevComentario: "Komentáriu kurtu *",
    lblRevRgpd: "N ta aseita RGPD i rivizon umanu. *",
    btnReviewSubmit: "Manda avaliason",
    revMissing: "Prenshe nómi, komentáriu i RGPD.",
    revSuccess: "Avaliason risibidu!",
    revError: "Ka konsigi manda avaliason.",
    faqTitle: "Perguntas Frekuenti (FAQ)",
    faqs: [
      { q: "Presu ta aparesi na pájina?", a: "Nau. Primeru nu ta intendi bu objetivu." },
      { q: "Ta sirbi pa renda extra?", a: "Sin, pa prende na bu ritmu — sen promésa di ganhu garantidu." },
      { q: "Na ki língua?", a: "Purtugês, Fransês, Inglês i Kriolu Kabuverdianu." }
    ],
    footerBrand: "CV BOY RECORDS PRODUCTIONS • RGPD & Transparênsia",
    footerDisclaimer: "Formason prátika, kriason di sites i automason ku rivizon umanu. Dadus tratadu sima RGPD sô pa responde pididu, seson o orsamentu — sen bende pa térseiru. Pa altera o paga dadus, kontakta-nu dirétu. Sen promésa di lukru outomátiku.",
    footerCopyright: "© 2027 CV BOY RECORDS PRODUCTIONS • Tudu direitu rezervadu",
    footerBookingLink: "Agenda Online",
    footerAgencyLink: "Ajénsia Digital",
    footerMainSiteLink: "CVBoy Records",
    footerFormLink: "Inskrisôn",
    footerReviewsLink: "Avaliason",
    footerCopyBtn: "Kopia link",
    footerCopyOk: "Link kopia!",
    footerWaLink: "WhatsApp",
    profiles: [
      { value: "particular_renda_extra", label: "Partikular — renda extra / sirvisu" },
      { value: "empresa_qualquer_setor", label: "Enpréza / skritóriu" },
      { value: "quero_pronto", label: "N krê prontu (orsamentu)" }
    ],
    modalities: [
      { value: "online", label: "Online" },
      { value: "presencial", label: "Presensial" },
      { value: "hibrido", label: "Híbridu" }
    ],
    schedules: [
      { value: "manha", label: "Palmanhan" },
      { value: "tarde", label: "Tardi" },
      { value: "noite_pos_laboral", label: "Noiti" },
      { value: "fim_de_semana", label: "Fim di simana" }
    ]
  }
};

let currentLang = "pt";
let currentFilter = "all";
let isMediaOpen = false;
let selectedStars = 5;

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

function getWhatsappUrl(customMessage) {
  const msg = customMessage || COPY[currentLang].waMessage;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

function fillSelect(id, options) {
  const sel = document.getElementById(id);
  if (!sel) return;
  const prev = sel.value;
  sel.innerHTML = "";
  options.forEach((opt) => {
    const el = document.createElement("option");
    el.value = opt.value;
    el.textContent = opt.label;
    sel.appendChild(el);
  });
  if (prev && options.some((o) => o.value === prev)) sel.value = prev;
}

function syncMediaVisibility(lang) {
  const t = COPY[lang];
  const box = document.getElementById("mediaCollapsible");
  const filters = document.getElementById("projectFilters");
  const btn = document.getElementById("toggleMediaBtn");
  if (!box || !btn || !filters) return;
  box.classList.toggle("hidden", !isMediaOpen);
  filters.classList.toggle("hidden", !isMediaOpen);
  btn.setAttribute("aria-expanded", String(isMediaOpen));
  btn.textContent = isMediaOpen ? t.closeMediaBtn : t.openMediaBtn;
}

function renderProjectsSection(lang) {
  const t = COPY[lang];
  syncMediaVisibility(lang);

  const filtersWrap = document.getElementById("projectFilters");
  const filters = [
    { key: "all", label: t.filterAll },
    { key: "sites", label: t.filterSites },
    { key: "automacao", label: t.filterAuto },
    { key: "formandos", label: t.filterLearners }
  ];

  filtersWrap.innerHTML = "";
  filters.forEach((f) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-btn${currentFilter === f.key ? " active" : ""}`;
    btn.textContent = f.label;
    btn.addEventListener("click", () => {
      currentFilter = f.key;
      renderProjectsSection(currentLang);
    });
    filtersWrap.appendChild(btn);
  });

  const grid = document.getElementById("projectsGrid");
  grid.innerHTML = "";
  const catLabels = { sites: t.filterSites, automacao: t.filterAuto, formandos: t.filterLearners };

  PROJECT_ITEMS
    .filter((item) => currentFilter === "all" || item.cat === currentFilter)
    .forEach((item) => {
      const card = document.createElement("article");
      card.className = "project-card";
      card.innerHTML = `
        <button type="button" class="project-thumb-btn" data-open-id="${item.id}" aria-label="${escapeHtml(item.title)}">
          <img src="${item.img}" alt="${escapeHtml(item.title)}" loading="lazy" />
        </button>
        <div class="project-body">
          <span class="badge-cat">${escapeHtml(catLabels[item.cat] || item.cat)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p class="project-line"><strong>${escapeHtml(t.problemLabel)}</strong> ${escapeHtml(item.problem)}</p>
          <p class="project-line"><strong>${escapeHtml(t.solutionLabel)}</strong> ${escapeHtml(item.solution)}</p>
          <div class="project-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-ask-id="${item.id}">${escapeHtml(t.askSimilar)}</button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

  grid.querySelectorAll("[data-open-id]").forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(Number(btn.dataset.openId)));
  });

  grid.querySelectorAll("[data-ask-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = PROJECT_ITEMS.find((x) => x.id === Number(btn.dataset.askId));
      if (p) prefillProjectGoal(p.title);
    });
  });
}

function prefillProjectGoal(projectTitle) {
  const goalInput = document.getElementById("objetivo");
  if (goalInput) goalInput.value = `Tenho interesse numa solução/formação semelhante ao ${projectTitle}.`;
  document.getElementById("inscricao")?.scrollIntoView({ behavior: "smooth" });
}

function openLightbox(id) {
  const item = PROJECT_ITEMS.find((x) => x.id === id);
  if (!item) return;
  const t = COPY[currentLang];
  const catLabels = { sites: t.filterSites, automacao: t.filterAuto, formandos: t.filterLearners };

  document.getElementById("lightboxImg").src = item.img;
  document.getElementById("lightboxImg").alt = item.title;
  document.getElementById("lightboxCat").textContent = catLabels[item.cat] || item.cat;
  document.getElementById("lightboxTitle").textContent = item.title;
  document.getElementById("lightboxProblem").innerHTML = `<strong>${escapeHtml(t.problemLabel)}</strong> ${escapeHtml(item.problem)}`;
  document.getElementById("lightboxSolution").innerHTML = `<strong>${escapeHtml(t.solutionLabel)}</strong> ${escapeHtml(item.solution)}`;
  const askBtn = document.getElementById("lightboxAskBtn");
  askBtn.textContent = t.askSimilar;
  askBtn.onclick = () => {
    closeLightbox();
    prefillProjectGoal(item.title);
  };
  document.getElementById("projectLightbox").classList.remove("hidden");
}

function closeLightbox() {
  document.getElementById("projectLightbox").classList.add("hidden");
}

function renderApprovedReviews() {
  const grid = document.getElementById("approvedReviewsGrid");
  const emptyNote = document.getElementById("reviewsEmptyNote");
  grid.innerHTML = "";
  if (!APPROVED_REVIEWS.length) {
    emptyNote.classList.remove("hidden");
    emptyNote.textContent = COPY[currentLang].reviewsEmptyNote;
    return;
  }
  emptyNote.classList.add("hidden");
  APPROVED_REVIEWS.forEach((rev) => {
    const stars = "★".repeat(rev.estrelas) + "☆".repeat(5 - rev.estrelas);
    const card = document.createElement("article");
    card.className = "review-card";
    card.innerHTML = `
      <div class="review-stars">${stars} (${rev.estrelas}/5)</div>
      <p>"${escapeHtml(rev.comentario)}"</p>
      <div class="review-meta">${escapeHtml(rev.nome)} • ${escapeHtml(rev.perfil)} • ${escapeHtml(rev.modalidade)}</div>
    `;
    grid.appendChild(card);
  });
}

function updateStarButtons(val) {
  selectedStars = val;
  document.querySelectorAll(".star-btn").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.star) <= val);
  });
  document.getElementById("starsValueText").textContent = `${val} / 5`;
}

function applyLanguage(lang) {
  currentLang = lang;
  const t = COPY[lang];
  document.documentElement.lang = lang === "cv" ? "pt" : lang;
  document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setText("brandSub", t.brandSub);
  setText("navTracks", t.navTracks);
  setText("navProjects", t.navProjects);
  setText("navEnroll", t.navEnroll);
  setText("navReviews", t.navReviews);
  setText("navFaq", t.navFaq);

  setText("heroPill", t.heroPill);
  setText("heroTitle", t.heroTitle);
  setText("heroLead", t.heroLead);
  setText("heroNote", t.heroNote);
  setText("heroMicroTrust", t.heroMicroTrust);
  setText("ctaEnroll", t.ctaEnroll);
  setText("ctaSession", t.ctaSession);
  setText("ctaWhatsapp", t.ctaWhatsapp);
  setText("floatingWaText", t.floatingWaText);

  const waUrl = getWhatsappUrl();
  document.getElementById("ctaWhatsapp").href = waUrl;
  document.getElementById("floatingWhatsapp").href = waUrl;
  document.getElementById("footerWaLink").href = waUrl;

  setText("quickCardTitle", t.quickCardTitle);
  const quickList = document.getElementById("quickCardList");
  quickList.innerHTML = "";
  t.quickCardList.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    quickList.appendChild(li);
  });
  setText("quickCardFooter", t.quickCardFooter);

  setText("tracksTitle", t.tracksTitle);
  setText("tracksSub", t.tracksSub);
  const tracksGrid = document.getElementById("tracksGrid");
  tracksGrid.innerHTML = "";
  t.tracks.forEach((tr) => {
    const div = document.createElement("article");
    div.className = "card";
    div.innerHTML = `<h3>${escapeHtml(tr.title)}</h3><p>${escapeHtml(tr.text)}</p>`;
    tracksGrid.appendChild(div);
  });

  setText("buildTitle", t.buildTitle);
  const buildList = document.getElementById("buildList");
  buildList.innerHTML = "";
  t.buildList.forEach((txt) => {
    const li = document.createElement("li");
    li.textContent = txt;
    buildList.appendChild(li);
  });

  setText("noNeedTitle", t.noNeedTitle);
  const noNeedList = document.getElementById("noNeedList");
  noNeedList.innerHTML = "";
  t.noNeedList.forEach((txt) => {
    const li = document.createElement("li");
    li.textContent = txt;
    noNeedList.appendChild(li);
  });

  setText("fitYesTitle", t.fitYesTitle);
  const fitYesList = document.getElementById("fitYesList");
  fitYesList.innerHTML = "";
  t.fitYesList.forEach((txt) => {
    const li = document.createElement("li");
    li.textContent = txt;
    fitYesList.appendChild(li);
  });

  setText("fitNoTitle", t.fitNoTitle);
  const fitNoList = document.getElementById("fitNoList");
  fitNoList.innerHTML = "";
  t.fitNoList.forEach((txt) => {
    const li = document.createElement("li");
    li.textContent = txt;
    fitNoList.appendChild(li);
  });

  setText("formatsTitle", t.formatsTitle);
  setText("formatsSub", t.formatsSub);
  const formatsGrid = document.getElementById("formatsGrid");
  formatsGrid.innerHTML = "";
  t.formats.forEach((fm) => {
    const div = document.createElement("article");
    div.className = "card";
    div.innerHTML = `<h3>${escapeHtml(fm.title)}</h3><p>${escapeHtml(fm.text)}</p>`;
    formatsGrid.appendChild(div);
  });

  setText("projectsTitle", t.projectsTitle);
  setText("projectsSub", t.projectsSub);
  setText("video1Title", t.video1Title);
  setText("video1Desc", t.video1Desc);
  setText("video2Title", t.video2Title);
  setText("video2Desc", t.video2Desc);
  renderProjectsSection(lang);

  setText("ytHook", t.ytHook);
  setText("ytCtaLabel", t.ytCtaLabel);

  setText("formTitle", t.formTitle);
  setText("formSub", t.formSub);
  setText("urgencyPill", t.urgencyPill);
  setText("stepsTitle", t.stepsTitle);
  const stepsList = document.getElementById("stepsList");
  stepsList.innerHTML = "";
  t.stepsList.forEach((txt) => {
    const li = document.createElement("li");
    li.textContent = txt;
    stepsList.appendChild(li);
  });

  setText("quickPickTitle", t.quickPickTitle);
  setText("presetExtra", t.presetExtra);
  setText("presetBusiness", t.presetBusiness);
  setText("presetDone", t.presetDone);

  setText("rgpdTitle", t.rgpdTitle);
  setText("rgpdText", t.rgpdText);
  setText("lblNome", t.lblNome);
  setText("lblWhatsapp", t.lblWhatsapp);
  setText("lblEmail", t.lblEmail);
  setText("lblPerfil", t.lblPerfil);
  setText("lblModalidade", t.lblModalidade);
  setText("lblHorario", t.lblHorario);
  setText("lblProblemaPrioritario", t.lblProblemaPrioritario);
  setText("lblObjetivo", t.lblObjetivo);
  setText("lblRgpdCheck", t.lblRgpdCheck);
  setText("btnSubmit", t.btnSubmit);

  fillSelect("perfil", t.profiles);
  fillSelect("modalidade", t.modalities);
  fillSelect("faixaHoraria", t.schedules);
  fillSelect("problemaPrioritario", PROBLEM_OPTIONS[lang] || PROBLEM_OPTIONS.pt);

  setText("reviewsTitle", t.reviewsTitle);
  setText("reviewsSub", t.reviewsSub);
  setText("reviewFormTitle", t.reviewFormTitle);
  setText("lblStars", t.lblStars);
  setText("lblRevNome", t.lblRevNome);
  setText("lblRevPerfil", t.lblRevPerfil);
  setText("lblRevModalidade", t.lblRevModalidade);
  setText("lblRevComentario", t.lblRevComentario);
  setText("lblRevRgpd", t.lblRevRgpd);
  setText("btnReviewSubmit", t.btnReviewSubmit);
  fillSelect("revPerfil", t.profiles);
  fillSelect("revModalidade", t.modalities);
  renderApprovedReviews();

  setText("faqTitle", t.faqTitle);
  const faqList = document.getElementById("faqList");
  faqList.innerHTML = "";
  t.faqs.forEach((f) => {
    const det = document.createElement("details");
    det.className = "faq-item";
    det.innerHTML = `<summary>${escapeHtml(f.q)}</summary><p>${escapeHtml(f.a)}</p>`;
    faqList.appendChild(det);
  });

  setText("footerBrand", t.footerBrand);
  setText("footerDisclaimer", t.footerDisclaimer);
  setText("footerCopyright", t.footerCopyright);
  setText("footerBookingLink", t.footerBookingLink);
  setText("footerAgencyLink", t.footerAgencyLink);
  setText("footerMainSiteLink", t.footerMainSiteLink);
  setText("footerFormLink", t.footerFormLink);
  setText("footerReviewsLink", t.footerReviewsLink);
  setText("footerCopyBtn", t.footerCopyBtn);
  setText("footerWaLink", t.footerWaLink);
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

document.getElementById("toggleMediaBtn")?.addEventListener("click", () => {
  isMediaOpen = !isMediaOpen;
  syncMediaVisibility(currentLang);
});

document.querySelectorAll(".quick-pick-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".quick-pick-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const t = COPY[currentLang];
    const preset = btn.dataset.preset;
    const perfil = document.getElementById("perfil");
    const objetivo = document.getElementById("objetivo");
    if (preset === "extra") {
      perfil.value = "particular_renda_extra";
      objetivo.value = t.presetExtraText;
    } else if (preset === "business") {
      perfil.value = "empresa_qualquer_setor";
      objetivo.value = t.presetBusinessText;
    } else if (preset === "done") {
      perfil.value = "quero_pronto";
      objetivo.value = t.presetDoneText;
    }
    const waUrl = getWhatsappUrl(`Olá! ${objetivo.value}`);
    document.getElementById("ctaWhatsapp").href = waUrl;
    document.getElementById("floatingWhatsapp").href = waUrl;
  });
});

document.querySelectorAll(".star-btn").forEach((btn) => {
  btn.addEventListener("click", () => updateStarButtons(Number(btn.dataset.star)));
});

document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
document.getElementById("projectLightbox").addEventListener("click", (e) => {
  if (e.target.id === "projectLightbox") closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

document.getElementById("footerCopyBtn").addEventListener("click", async () => {
  const btn = document.getElementById("footerCopyBtn");
  try {
    await navigator.clipboard.writeText(ACADEMY_URL);
    btn.textContent = COPY[currentLang].footerCopyOk;
    setTimeout(() => { btn.textContent = COPY[currentLang].footerCopyBtn; }, 2200);
  } catch {
    btn.textContent = ACADEMY_URL;
  }
});

document.getElementById("academyForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const t = COPY[currentLang];
  const fb = document.getElementById("formFeedback");
  const btn = document.getElementById("btnSubmit");

  const nome = document.getElementById("nome").value.trim();
  const whatsapp = document.getElementById("whatsapp").value.trim();
  const email = document.getElementById("email").value.trim();
  const objetivo = document.getElementById("objetivo").value.trim();
  const rgpd = document.getElementById("rgpdConsent").checked;

  fb.className = "feedback hidden";
  fb.innerHTML = "";

  if (!nome || !objetivo || !rgpd || (!whatsapp && !email)) {
    fb.textContent = t.msgMissing;
    fb.className = "feedback err";
    return;
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fb.textContent = t.msgInvalidEmail;
    fb.className = "feedback err";
    return;
  }

  btn.disabled = true;
  btn.textContent = t.btnSending;

  try {
    const res = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome, whatsapp, email,
        idioma: currentLang,
        perfil: document.getElementById("perfil").value,
        modalidade: document.getElementById("modalidade").value,
        faixa_horaria: document.getElementById("faixaHoraria").value,
        problema_prioritario: document.getElementById("problemaPrioritario")?.value || "geral_base",
        objetivo,
        rgpd_consent: rgpd,
        origem: "academy_landing_v1",
        data_envio: new Date().toISOString()
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    fb.innerHTML = `
      <div>${escapeHtml(t.msgSuccess)}</div>
      <div class="post-submit-actions">
        <a href="${getWhatsappUrl(`Olá! Acabei de enviar o meu pedido (${nome}). Objetivo: ${objetivo}`)}" class="btn btn-whatsapp btn-sm" target="_blank" rel="noopener noreferrer">${escapeHtml(t.msgSuccessWa)}</a>
        <a href="${BOOKING_URL}" class="btn btn-secondary btn-sm" target="_blank" rel="noopener noreferrer">${escapeHtml(t.msgSuccessBook)}</a>
      </div>
    `;
    fb.className = "feedback ok";
    e.target.reset();
    document.querySelectorAll(".quick-pick-btn").forEach((b) => b.classList.remove("active"));
  } catch {
    fb.textContent = t.msgError;
    fb.className = "feedback err";
  } finally {
    btn.disabled = false;
    btn.textContent = t.btnSubmit;
  }
});

document.getElementById("reviewForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const t = COPY[currentLang];
  const fb = document.getElementById("reviewFeedback");
  const btn = document.getElementById("btnReviewSubmit");

  const nome = document.getElementById("revNome").value.trim();
  const comentario = document.getElementById("revComentario").value.trim();
  const rgpd = document.getElementById("revRgpdConsent").checked;

  fb.className = "feedback hidden";
  fb.textContent = "";

  if (!nome || !comentario || !rgpd) {
    fb.textContent = t.revMissing;
    fb.className = "feedback err";
    return;
  }

  btn.disabled = true;
  btn.textContent = t.btnSending;

  try {
    const res = await fetch(REVIEW_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tipo: "avaliacao_academy",
        estrelas: selectedStars,
        nome,
        perfil: document.getElementById("revPerfil").value,
        modalidade: document.getElementById("revModalidade").value,
        comentario,
        idioma: currentLang,
        rgpd_consent: rgpd,
        status: "pendente_revisao",
        data_envio: new Date().toISOString()
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    fb.textContent = t.revSuccess;
    fb.className = "feedback ok";
    e.target.reset();
    updateStarButtons(5);
  } catch {
    fb.textContent = t.revError;
    fb.className = "feedback err";
  } finally {
    btn.disabled = false;
    btn.textContent = t.btnReviewSubmit;
  }
});

applyLanguage("pt");
updateStarButtons(5);
