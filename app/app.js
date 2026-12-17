const UTM_QUERY = "utm_source=academy&utm_medium=landing&utm_campaign=cvboy_academy";

function withUtm(baseUrl) {
  const sep = baseUrl.includes("?") ? "&" : "?";
  return `${baseUrl}${sep}${UTM_QUERY}`;
}

const CONFIG = {
  whatsappNumber: "33751370352",
  academyPublicUrl: "https://academy.cvboyrecords.com/",
  youtubeUrl: "https://www.youtube.com/@cvboyrecords01",
  sessionBookingUrl: withUtm("https://agenda-online.cvboyrecords.com/"),
  agencyUrl: withUtm("https://digitalizagencia.cvboyrecords.com/"),
  mainSiteUrl: withUtm("https://www.cvboyrecords.com/"),
  n8nLeadsWebhookUrl: "https://brain.cvboyrecords.com/webhook/cvboy-academy-leads",
  n8nReviewsWebhookUrl: "https://brain.cvboyrecords.com/webhook/cvboy-academy-reviews"
};

// Preenche aqui apenas avaliações reais aprovadas após revisão humana (nunca inventadas).
const APPROVED_REVIEWS = [];

// Projetos & Formandos (imagens .jpg em ./images/projetos/) — edita cada item conforme o projeto real.
const ACADEMY_PROJECTS = [
  {
    id: "p1",
    image: "./images/projetos/projeto-1.jpg",
    category: "sites",
    title: { pt: "Projeto 01 — Presença Web Estruturada", fr: "Projet 01 — Présence Web Structurée", en: "Project 01 — Structured Web Presence", cv: "Prujetu 01 — Prezensa Web Organizadu" },
    problem: { pt: "Atendimento sem ponto central e perda de contactos por falta de informação clara.", fr: "Contact dispersé et demandes perdues faute d'information structurée.", en: "Scattered inquiries and lost leads due to missing structured info.", cv: "Kontaktu spadadu i pididu ta perdi pamodi ka ten informason klaru." },
    solution: { pt: "Estrutura web clara com orientação direta para pedido, sessão ou conversa.", fr: "Structure web claire orientant vers la demande, la session ou l'échange.", en: "Clear web structure guiding visitors to inquiry, session, or chat.", cv: "Strutura web klaru ki ta guia pa pididu, sesson ôu konbersa." }
  },
  {
    id: "p2",
    image: "./images/projetos/projeto-2.jpg",
    category: "automacao",
    title: { pt: "Projeto 02 — Triagem e Fluxo Operacional", fr: "Projet 02 — Tri et Flux Opérationnel", en: "Project 02 — Triage & Workflow Structure", cv: "Prujetu 02 — Triagen i Fluxu di Trabdju" },
    problem: { pt: "Pedidos repetitivos respondidos manualmente sem registo organizado.", fr: "Demandes répétitives traitées manuellement sans suivi structuré.", en: "Repetitive requests handled manually without organized tracking.", cv: "Pididu ki ta ripiti respondidu na mon sem organizason." },
    solution: { pt: "Fluxo de recolha e encaminhamento organizado com revisão humana.", fr: "Parcours de collecte et d'orientation structuré avec revue humaine.", en: "Structured intake and routing flow with human review.", cv: "Fluxu di pega i direçona pididu ku revizon umanu." }
  },
  {
    id: "p3",
    image: "./images/projetos/projeto-3.jpg",
    category: "formandos",
    title: { pt: "Projeto 03 — Prática Guiada de Formandos", fr: "Projet 03 — Pratique Guidée des Apprenants", en: "Project 03 — Guided Learner Practice", cv: "Prujetu 03 — Prátika Giadu di Alunus" },
    problem: { pt: "Dificuldade em passar da teoria solta para uma entrega funcional real.", fr: "Difficulté à passer de la théorie isolée à une réalisation concrète.", en: "Gap between isolated theory and building a working setup.", cv: "Difikuldadi di passa di teoria pa faze un kuza ki ta funsiona." },
    solution: { pt: "Etapas práticas acompanhadas com foco em estrutura útil e revisão.", fr: "Étapes pratiques accompagnées axées sur l'utilité et la relecture.", en: "Step-by-step practical sessions focused on usefulness and review.", cv: "Etapas prátiku akompanhadu ku foku na kuzas útil i revizon." }
  },
  {
    id: "p4",
    image: "./images/projetos/projeto-4.jpg",
    category: "sites",
    title: { pt: "Projeto 04 — Apresentação de Serviços", fr: "Projet 04 — Présentation de Services", en: "Project 04 — Service Showcase", cv: "Prujetu 04 — Aprizentason di Sirviçu" },
    problem: { pt: "Serviços difíceis de explicar por mensagem curta a novos interessados.", fr: "Offre difficile à expliquer par message court aux prospects.", en: "Services hard to explain in short messages to new prospects.", cv: "Sirviçu difísil di splika na mensagen kurto pa kliente novu." },
    solution: { pt: "Página organizada por percursos e objetivos para acelerar o alinhamento.", fr: "Page structurée par parcours et objectifs pour clarifier l'échange.", en: "Page structured by tracks and goals to clarify next steps.", cv: "Pájina organizadu pa kaminhu i objetivu pa dexá tudu klaru." }
  },
  {
    id: "p5",
    image: "./images/projetos/projeto-5.jpg",
    category: "formandos",
    title: { pt: "Projeto 05 — Construção de Portfólio Prático", fr: "Projet 05 — Création de Portfolio Pratique", en: "Project 05 — Practical Portfolio Build", cv: "Prujetu 05 — Monta Portfóliu Prátiku" },
    problem: { pt: "Falta de exemplos concretos para apresentar competências a clientes ou equipas.", fr: "Absence d'exemples concrets pour présenter son savoir-faire.", en: "Lack of concrete examples to show practical capability.", cv: "Falta di izemplu klaru pa mostra kuzê ki sabe faze na prátika." },
    solution: { pt: "Montagem de casos práticos e documentação simples do que foi construído.", fr: "Création de cas concrets et structuration claire des réalisations.", en: "Building concrete examples and clear project summaries.", cv: "Monta izemplu prátiku i organiza kuzê ki foi fazedu." }
  },
  {
    id: "p6",
    image: "./images/projetos/projeto-6.jpg",
    category: "automacao",
    title: { pt: "Projeto 06 — Organização de Pedidos e Agenda", fr: "Projet 06 — Organisation des Demandes & Agenda", en: "Project 06 — Request & Booking Flow", cv: "Prujetu 06 — Organiza Pididu i Agenda" },
    problem: { pt: "Troca excessiva de mensagens apenas para marcar uma conversa ou validar dados.", fr: "Trop d'allers-retours uniquement pour cadrer un échange ou collecter l'essentiel.", en: "Too much back-and-forth just to frame a call or gather basics.", cv: "Txeu mensagen sô pa marka konbersa ôu pega dadu báziku." },
    solution: { pt: "Formulário direto ligado ao fluxo de acompanhamento e marcação.", fr: "Formulaire ciblé relié au suivi et à la prise de session.", en: "Focused form connected to follow-up and session booking.", cv: "Formuláriu dirétu ligadu pa akompanhamentu i markason." }
  },
  {
    id: "p7",
    image: "./images/projetos/projeto-7.jpg",
    category: "formandos",
    title: { pt: "Projeto 07 — Acompanhamento por Etapas", fr: "Projet 07 — Accompagnement par Étapes", en: "Project 07 — Step-by-Step Guidance", cv: "Prujetu 07 — Akompanhamentu pa Etapas" },
    problem: { pt: "Sobrecarga inicial ao tentar aprender várias ferramentas ao mesmo tempo.", fr: "Surcharge au démarrage en voulant tout faire en même temps.", en: "Early overwhelm when trying to learn everything at once.", cv: "Fika konfuzu na kumeça pamodi krê faze tudu na mésmu ténpu." },
    solution: { pt: "Roteiro progressivo do simples ao funcional com validação humana.", fr: "Progression graduée du simple au fonctionnel avec validation humaine.", en: "Gradual progression from simple to functional with human check.", cv: "Avansa devagar di kel simples pa kel ki ta funsiona ku revizon." }
  },
  {
    id: "p8",
    image: "./images/projetos/projeto-8.jpg",
    category: "sites",
    title: { pt: "Projeto 08 — Comunicação Multilingue", fr: "Projet 08 — Communication Multilingue", en: "Project 08 — Multilingual Experience", cv: "Prujetu 08 — Komunikason na Vários Língua" },
    problem: { pt: "Barreiras de idioma com clientes ou formandos em diferentes países.", fr: "Freins de langue avec des interlocuteurs de différents horizons.", en: "Language friction across audiences and regions.", cv: "Difikuldadi di língua ku jenti di diferenti lugar." },
    solution: { pt: "Interface adaptada a vários idiomas mantendo a mesma estrutura e clareza.", fr: "Interface multilingue conservant la même clarté de structure.", en: "Multilingual interface preserving consistent structure and clarity.", cv: "Pájina na vários língua sem perde organizason i klaréza." }
  },
  {
    id: "p9",
    image: "./images/projetos/projeto-9.jpg",
    category: "automacao",
    title: { pt: "Projeto 09 — Padronização de Respostas", fr: "Projet 09 — Standardisation des Processus", en: "Project 09 — Process Standardization", cv: "Prujetu 09 — Padroniza Próssessu" },
    problem: { pt: "Cada pedido era tratado de forma diferente, gerando falhas ou atrasos.", fr: "Traitement irrégulier des demandes entraînant oublis ou délais.", en: "Inconsistent handling of requests leading to delays or missed steps.", cv: "Kada pididu ta tratadu diferenti i ta kria atrasu ôu falhas." },
    solution: { pt: "Campos essenciais definidos e fluxo padronizado antes da execução.", fr: "Champs essentiels cadrés et circuit standardisé avant exécution.", en: "Essential fields defined and standardized flow before execution.", cv: "Dadu esensial definidu i fluxu organizadu antis di faze." }
  },
  {
    id: "p10",
    image: "./images/projetos/projeto-10.jpg",
    category: "formandos",
    title: { pt: "Projeto 10 — Mentoria e Resolução de Bloqueios", fr: "Projet 10 — Résolution de Blocages", en: "Project 10 — Unblocking & Mentoring", cv: "Prujetu 10 — Rezolve Blokeiu na Prátika" },
    problem: { pt: "Pequenos erros técnicos ou de estrutura travam o avanço durante horas.", fr: "Petits blocages techniques ou de structure qui ralentissent la progression.", en: "Small technical or structural snags slowing down progress.", cv: "Pikinoti blokeiu tékniku ki ta trava avansu pa txeu óra." },
    solution: { pt: "Diagnóstico direto do ponto de bloqueio e correção guiada.", fr: "Diagnostic ciblé du blocage et correction guidée.", en: "Focused bottleneck diagnosis and guided fix.", cv: "Odja undi ki sta blokeadu i koriji ku orientason." }
  },
  {
    id: "p11",
    image: "./images/projetos/projeto-11.jpg",
    category: "sites",
    title: { pt: "Projeto 11 — Estrutura de Captação e Contacto", fr: "Projet 11 — Structure de Contact & Cadrage", en: "Project 11 — Inquiry & Scoping Flow", cv: "Prujetu 11 — Strutura di Kontaktu i Pididu" },
    problem: { pt: "Visitantes interessados não sabem que passo seguinte tomar.", fr: "Visiteurs intéressés sans repère clair sur la prochaine étape.", en: "Interested visitors unsure what step to take next.", cv: "Jenti ki ta intersa ka sabi kal ki é prósimu passu." },
    solution: { pt: "Chamadas claras para formulário, agenda online ou conversa direta.", fr: "Appels à l'action clairs vers formulaire, agenda ou échange direct.", en: "Clear paths to form, online booking, or direct chat.", cv: "Kaminhu klaru pa formuláriu, agenda online ôu konbersa." }
  },
  {
    id: "p12",
    image: "./images/projetos/projeto-12.jpg",
    category: "automacao",
    title: { pt: "Projeto 12 — Apoio Operacional Para Equipas", fr: "Projet 12 — Appui Opérationnel", en: "Project 12 — Operational Support Setup", cv: "Prujetu 12 — Apoiu Operasional" },
    problem: { pt: "Tempo gasto em tarefas manuais de rotina que podiam ser mais organizadas.", fr: "Temps consacré à des tâches répétitives pouvant être mieux structurées.", en: "Time spent on routine manual tasks that can be better structured.", cv: "Ténpu gastu na trabadju ki ta ripiti ki pode ser más organizadu." },
    solution: { pt: "Base organizada para triagem, registo e acompanhamento com revisão.", fr: "Base structurée pour le tri, l'enregistrement et le suivi avec revue.", en: "Structured base for triage, logging, and follow-up with review.", cv: "Bazi organizadu pa triagen, gravason i akompanhamentu." }
  },
  {
    id: "p13",
    image: "./images/projetos/projeto-13.jpg",
    category: "formandos",
    title: { pt: "Projeto 13 — Aplicação em Contexto Real", fr: "Projet 13 — Mise en Application Réelle", en: "Project 13 — Real-World Application", cv: "Prujetu 13 — Aplika na Situason Real" },
    problem: { pt: "Exercícios genéricos que não refletem situações reais de negócios ou clientes.", fr: "Exercices déconnectés des besoins concrets d'activité ou de clientèle.", en: "Generic exercises detached from real business or client needs.", cv: "Izersísiu jéneriku ki ka ta mostra situason real di negósiu." },
    solution: { pt: "Construção orientada a cenários reais com responsabilidade e clareza.", fr: "Réalisation orientée vers des cas concrets avec méthode et clarté.", en: "Building around realistic scenarios with method and clarity.", cv: "Faze prujetu ku bazi na situason real ku klaréza." }
  }
];

const COPY = {
  pt: {
    brandSub: "Formação & Soluções Digitais",
    navTracks: "Percursos",
    navProjects: "Projetos",
    navEnroll: "Inscrição",
    navReviews: "Avaliações",
    navFaq: "FAQ",
    heroPill: "Formação prática • Todos os setores • Criação de Sites & Automação • Online e Presencial",
    heroTitle: "CVBoy Academy — Formação em Criação de Sites & Automação de Empresas",
    heroLead: "Para quem quer desenvolver competências práticas ou renda extra, para escritórios, lojas e negócios de qualquer setor (advogados, contabilistas, clínicas, serviços, comércio) e para quem prefere encomendar pronto.",
    heroNote: "Primeiro alinhamos o teu objetivo numa conversa ou sessão (sem tabela fixa na página). Começa pelo simples na prática — sem promessa de lucro automático ou emprego garantido.",
    ctaEnroll: "Inscrever / Pedir Info",
    ctaSession: "Agenda Online (Google Meet)",
    ctaWhatsapp: "Falar no WhatsApp",
    footerWaLabel: "WhatsApp",
    floatingWaText: "WhatsApp",
    copyBtnLabel: "Copiar link",
    copyBtnDone: "Link copiado!",
    waMessage: "Olá! Vim da CVBoy Academy e gostaria de falar sobre formação, sessão ou projeto para o meu setor.",
    quickCardTitle: "Por que começar agora?",
    quickCardList: [
      "4 idiomas: Português, Francês, Inglês e Crioulo Cabo-Verdiano",
      "Serve para qualquer setor: escritórios, advogados, contabilistas, lojas, serviços e renda extra",
      "Aulas online e presenciais em várias faixas horárias, começando pelo simples",
      "Sem decisão no escuro: alinhas o formato em conversa/sessão ou WhatsApp"
    ],
    quickCardFooter: "Dúvidas rápidas? Fala connosco pelo botão do WhatsApp ou agenda sessão online.",
    tracksTitle: "Três caminhos claros para qualquer setor",
    tracksSub: "Escolhe o caminho que faz sentido para ti hoje — do primeiro passo prático à delegação.",
    tracks: [
      { title: "Particulares & Renda Extra", text: "Aprende a criar sites, páginas de captura e fluxos práticos passo a passo para gerar renda extra ou prestar serviços a clientes de vários setores." },
      { title: "Empresas, Escritórios & Todos os Setores", text: "Aplica sites, triagem de pedidos, marcações e organização operacional em escritórios (advogados, contabilistas), lojas, clínicas ou serviços com revisão humana." },
      { title: "Quero Que Façam Por Mim", text: "Se preferes delegar um site, sistema ou automação para o teu negócio ou escritório, marca sessão e pede orçamento direto." }
    ],
    fitYesTitle: "Para quem faz sentido",
    fitYesList: [
      "Quem quer aprender a montar sites e fluxos práticos com acompanhamento.",
      "Empresas, escritórios e profissionais que precisam organizar pedidos e processos.",
      "Quem prefere encomendar uma solução estruturada com revisão humana."
    ],
    fitNoTitle: "Para quem não é indicado",
    fitNoList: [
      "Quem procura promessas de lucro automático ou emprego garantido.",
      "Quem não quer praticar nem alinhar o objetivo real do projeto."
    ],
    formatsTitle: "Formatos, etapas e horários feitos para a tua rotina",
    formatsSub: "Avança por etapas práticas — entender a base, montar algo útil e ajustar com acompanhamento.",
    formats: [
      { title: "Online + Presencial por Etapas", text: "Começa pelo simples online ou em sessão presencial, com foco em aplicação real e revisão humana." },
      { title: "Todas as faixas horárias", text: "Opções de manhã, tarde, noite / pós-laboral e fim de semana conforme disponibilidade." }
    ],
    projectsTitle: "Projetos, Formandos & Problemas Resolvidos",
    projectsSub: "Explora os vídeos e os 13 projetos/atividades com foco no problema real e na solução estruturada.",
    filterAll: "Todos",
    filterSites: "Sites & Presença",
    filterAuto: "Automação & Fluxos",
    filterLearners: "Formandos & Prática",
    openMediaBtn: "Ver Vídeos & 13 Projetos",
    closeMediaBtn: "Fechar Vídeos & Projetos",
    problemLabel: "Problema:",
    solutionLabel: "Solução:",
    askProjectBtn: "Pedir info semelhante",
    video1Title: "Apresentação & Bastidores da Academia",
    video1Desc: "Visão geral da abordagem prática, organização e acompanhamento.",
    video2Title: "Demonstração Prática & Estrutura Digital",
    video2Desc: "Como estruturar soluções e fluxos úteis para negócios e projetos.",
    ytTitle: "Acompanha o canal no YouTube (@cvboyrecords01)",
    ytDesc: "Inscreve-te para seguir conteúdos práticos, demonstrações e produtos digitais publicados no canal oficial.",
    ytCtaLabel: "YouTube",
    formTitle: "Inscrição, Sessão ou Orçamento",
    formSub: "Preenche os dados essenciais. A tua inscrição é registada para acompanhamento com revisão humana.",
    rgpdTitle: "Política de Dados & RGPD",
    rgpdText: "Recolhemos apenas os dados necessários para responder ao teu pedido (nome, contacto, idioma, perfil, modalidade, faixa horária e objetivo). Não envies senhas, PINs nem dados bancários sensíveis.",
    lblNome: "Nome completo *",
    lblWhatsapp: "WhatsApp / Telefone",
    lblEmail: "E-mail (Gmail, Outlook, Hotmail ou empresa)",
    lblPerfil: "Objetivo / Perfil",
    lblModalidade: "Modalidade",
    lblHorario: "Faixa horária preferida",
    lblObjetivo: "Qual é o teu setor e o que queres aprender, organizar ou resolver? *",
    lblRgpdCheck: "Aceito a política de dados (RGPD) e o tratamento deste contacto para resposta sobre formação, sessão ou orçamento. *",
    btnSubmit: "Enviar pedido",
    btnSending: "A enviar...",
    profiles: [
      { value: "particular_renda_extra", label: "Particular — aprender a criar sites/sistemas para clientes ou renda extra" },
      { value: "negocio_escritorio_setor", label: "Negócio / Escritório / Setor — aplicar (advocacia, contabilidade, loja, serviços)" },
      { value: "encomenda_direta", label: "Quero contratar o serviço pronto (site / sistema / automação)" }
    ],
    modalities: [
      { value: "online", label: "Online" },
      { value: "presencial", label: "Presencial" },
      { value: "ambos", label: "Online ou Presencial (flexível)" }
    ],
    schedules: [
      { value: "manha", label: "Manhã" },
      { value: "tarde", label: "Tarde" },
      { value: "noite_pos_laboral", label: "Noite / Pós-laboral" },
      { value: "fim_de_semana", label: "Fim de semana" },
      { value: "flexivel", label: "Qualquer faixa horária" }
    ],
    reviewsTitle: "Avaliações dos Alunos (Estrelas)",
    reviewsSub: "Apenas avaliações reais revistas antes da publicação, para manter transparência e confiança.",
    reviewsEmptyNote: "As primeiras avaliações verificadas aparecerão aqui após revisão humana.",
    reviewFormTitle: "Deixar avaliação com estrelas",
    lblStars: "A tua avaliação (1 a 5 estrelas) *",
    lblRevNome: "Nome ou inicial (ex.: Florivindo S. / M.T.) *",
    lblRevPerfil: "Perfil",
    lblRevModalidade: "Modalidade",
    lblRevComentario: "Comentário curto sobre a experiência *",
    lblRevRgpd: "Aceito a política de dados (RGPD) e a revisão humana antes de qualquer eventual publicação. *",
    btnReviewSubmit: "Enviar avaliação",
    revErr: "Escolhe as estrelas, preenche o nome/inicial, o comentário e aceita a política RGPD.",
    revOk: "Avaliação enviada para revisão humana (`pending_human_review`). Obrigado pelo feedback!",
    revFail: "Não foi possível enviar a avaliação agora. Tenta novamente em instantes.",
    faqTitle: "Perguntas Frequentes (FAQ)",
    faqs: [
      { q: "Os preços aparecem na página?", a: "Não. Primeiro alinhamos o teu objetivo numa conversa ou sessão; o investimento é definido conforme o formato (online ou presencial), acompanhamento ou escopo do projeto." },
      { q: "Serve apenas para lojas ou também para outros setores?", a: "Serve para qualquer setor de atividade — escritórios de advocacia, contabilidade, clínicas, imobiliário, restauração, construção, comércio ou serviços — bem como para quem quer aprender para renda extra." },
      { q: "Garante emprego ou lucro automático?", a: "Não. O foco é ensinar competências práticas, triagem e organização com revisão humana; os resultados dependem da prática e execução de cada pessoa." },
      { q: "Em que idiomas posso acompanhar?", a: "A interface está em Português, Francês, Inglês e Crioulo Cabo-Verdiano, com acompanhamento adaptado ao teu idioma." }
    ],
    footerBrand: "CVBoy Academy • RGPD & Transparência",
    footerDisclaimer: "Formação e apoio em tecnologia, sites e automação para vários setores com revisão humana. Sem recolha de dados sensíveis nem promessas de ganhos garantidos.",
    footerCopyright: "© 2027 CVBoy Academy • Todos os direitos reservados",
    footerBookingLink: "Agenda Online",
    footerAgencyLink: "Agência Digital",
    footerMainSiteLink: "CVBoy Records",
    footerFormLink: "Ir para inscrição",
    footerReviewsLink: "Avaliações",
    errRequired: "Preenche o nome, o objetivo e aceita a política de dados (RGPD).",
    errContact: "Indica pelo menos um WhatsApp/telefone ou um e-mail válido para podermos responder.",
    okSent: "Pedido registado com sucesso! Verifica o teu contacto e, se quiseres, podes marcar sessão em https://agenda-online.cvboyrecords.com/ ou visitar https://digitalizagencia.cvboyrecords.com/.",
    errSend: "Não foi possível enviar agora. Fala pelo botão do WhatsApp ou agenda em https://agenda-online.cvboyrecords.com/."
  },
  fr: {
    brandSub: "Formation & Solutions Digitales",
    navTracks: "Parcours",
    navProjects: "Projets",
    navEnroll: "Inscription",
    navReviews: "Avis",
    navFaq: "FAQ",
    heroPill: "Formation pratique • Tous secteurs • Création de Sites & Automatisation • En ligne et Présentiel",
    heroTitle: "CVBoy Academy — Formation en Création de Sites & Automatisation d'Entreprises",
    heroLead: "Pour celles et ceux qui visent un complément de revenu ou des compétences clients, pour les cabinets, boutiques et entreprises de tous secteurs (avocats, comptables, services, commerce) et pour ceux qui souhaitent déléguer.",
    heroNote: "Échange ou session d'alignement avant toute décision (aucun tarif fixe affiché). Avancez étape par étape — sans promesse de gain automatique ni d'emploi garanti.",
    ctaEnroll: "S'inscrire / Demander des infos",
    ctaSession: "Agenda en ligne (Google Meet)",
    ctaWhatsapp: "Discuter sur WhatsApp",
    footerWaLabel: "WhatsApp",
    floatingWaText: "WhatsApp",
    copyBtnLabel: "Copier le lien",
    copyBtnDone: "Lien copié !",
    waMessage: "Bonjour ! Je viens de CVBoy Academy et j'aimerais échanger sur une formation, une session ou un projet pour mon secteur.",
    quickCardTitle: "Pourquoi commencer maintenant ?",
    quickCardList: [
      "4 langues : Français, Portugais, Anglais et Créole cap-verdien",
      "Adapté à tous secteurs : cabinets, avocats, comptables, boutiques, services et revenu complémentaire",
      "Cours en ligne et en présentiel sur plusieurs créneaux, en commençant simplement",
      "Décision éclairée après échange/session ou contact direct WhatsApp"
    ],
    quickCardFooter: "Une question rapide ? Utilisez le bouton WhatsApp ou réservez une session en ligne.",
    tracksTitle: "Trois parcours clairs pour tous les secteurs",
    tracksSub: "Choisissez le parcours adapté à votre situation aujourd'hui.",
    tracks: [
      { title: "Particuliers & Revenu complémentaire", text: "Apprenez à créer des sites, pages de capture et flux pratiques étape par étape pour un complément de revenu ou des missions clients." },
      { title: "Entreprises, Cabinets & Tous Secteurs", text: "Appliquez sites, tri des demandes, prise de rendez-vous et organisation dans un cabinet (avocats, comptables), boutique ou service avec revue humaine." },
      { title: "Je préfère déléguer", text: "Si vous souhaitez faire réaliser votre site, système ou automatisation, réservez une session et demandez un devis." }
    ],
    fitYesTitle: "Pertinent si vous cherchez",
    fitYesList: [
      "Une pratique guidée pour créer des sites et flux utiles.",
      "Une meilleure organisation des demandes et opérations dans votre activité.",
      "Un accompagnement clair avec revue humaine."
    ],
    fitNoTitle: "Moins adapté si vous cherchez",
    fitNoList: [
      "Des promesses de gain automatique ou d'emploi garanti.",
      "Une démarche sans pratique ni cadrage de besoin."
    ],
    formatsTitle: "Formats, étapes et créneaux adaptés à votre rythme",
    formatsSub: "Une progression concrète : comprendre la base, monter un outil utile et ajuster.",
    formats: [
      { title: "En ligne + Présentiel par étapes", text: "Démarrez simplement en ligne ou en présentiel selon disponibilité, avec revue humaine." },
      { title: "Tous créneaux horaires", text: "Matin, après-midi, soir / après le travail et week-end." }
    ],
    projectsTitle: "Projets, Apprenants & Problèmes Traités",
    projectsSub: "Découvrez les vidéos et les 13 projets/activités autour du problème réel et de la solution.",
    filterAll: "Tous",
    filterSites: "Sites & Présence",
    filterAuto: "Automatisation & Flux",
    filterLearners: "Apprenants & Pratique",
    openMediaBtn: "Voir Vidéos & 13 Projets",
    closeMediaBtn: "Masquer Vidéos & Projets",
    problemLabel: "Problème :",
    solutionLabel: "Solution :",
    askProjectBtn: "Demander un besoin similaire",
    video1Title: "Présentation & Coulisses de l'Académie",
    video1Desc: "Aperçu de l'approche pratique, de l'organisation et du suivi.",
    video2Title: "Démonstration Pratique & Structure Digitale",
    video2Desc: "Comment structurer des outils et flux utiles pour l'activité.",
    ytTitle: "Suivez la chaîne YouTube (@cvboyrecords01)",
    ytDesc: "Abonnez-vous pour suivre les contenus pratiques, démonstrations et produits numériques de la chaîne.",
    ytCtaLabel: "YouTube",
    formTitle: "Inscription, Session ou Devis",
    formSub: "Renseignez les informations essentielles. Votre demande est enregistrée avec revue humaine.",
    rgpdTitle: "Politique de données & RGPD",
    rgpdText: "Nous collectons uniquement les données nécessaires pour répondre à votre demande (nom, contact, langue, profil, format, créneau et objectif). N'envoyez ni mot de passe, ni code PIN, ni donnée bancaire sensible.",
    lblNome: "Nom complet *",
    lblWhatsapp: "WhatsApp / Téléphone",
    lblEmail: "E-mail (Gmail, Outlook, Hotmail ou pro)",
    lblPerfil: "Objectif / Profil",
    lblModalidade: "Format",
    lblHorario: "Créneau horaire souhaité",
    lblObjetivo: "Quel est votre secteur et ce que vous souhaitez apprendre, structurer ou résoudre ? *",
    lblRgpdCheck: "J'accepte la politique de données (RGPD) pour le traitement de cette demande de formation, session ou devis. *",
    btnSubmit: "Envoyer la demande",
    btnSending: "Envoi en cours...",
    profiles: [
      { value: "particular_renda_extra", label: "Particulier — apprendre à créer sites/systèmes pour clients ou complément de revenu" },
      { value: "negocio_escritorio_setor", label: "Entreprise / Cabinet / Secteur — appliquer (juridique, compta, commerce, services)" },
      { value: "encomenda_direta", label: "Je souhaite faire réaliser le projet (site / système / automatisation)" }
    ],
    modalities: [
      { value: "online", label: "En ligne" },
      { value: "presencial", label: "Présentiel" },
      { value: "ambos", label: "En ligne ou Présentiel (flexible)" }
    ],
    schedules: [
      { value: "manha", label: "Matin" },
      { value: "tarde", label: "Après-midi" },
      { value: "noite_pos_laboral", label: "Soir / Après le travail" },
      { value: "fim_de_semana", label: "Week-end" },
      { value: "flexivel", label: "Tous créneaux" }
    ],
    reviewsTitle: "Avis des Participants (Étoiles)",
    reviewsSub: "Uniquement de vrais retours vérifiés avec revue humaine afin de garder une confiance solide.",
    reviewsEmptyNote: "Les premiers avis vérifiés s'afficheront ici après revue humaine.",
    reviewFormTitle: "Laisser un avis avec étoiles",
    lblStars: "Votre note (1 à 5 étoiles) *",
    lblRevNome: "Nom ou initiale (ex. : Florivindo S. / M.T.) *",
    lblRevPerfil: "Profil",
    lblRevModalidade: "Format",
    lblRevComentario: "Court commentaire sur votre expérience *",
    lblRevRgpd: "J'accepte la politique de données (RGPD) et la revue humaine avant publication éventuelle. *",
    btnReviewSubmit: "Envoyer l'avis",
    revErr: "Choisissez la note, renseignez le nom/initiale, le commentaire et acceptez le RGPD.",
    revOk: "Avis transmis pour revue humaine (`pending_human_review`). Merci pour votre retour !",
    revFail: "Envoi de l'avis impossible pour le moment. Réessayez dans un instant.",
    faqTitle: "Questions Fréquentes (FAQ)",
    faqs: [
      { q: "Les tarifs sont-ils affichés sur la page ?", a: "Non. Nous commençons par cadrer votre besoin lors d'un échange ou d'une session ; le budget est ensuite défini selon le format, l'accompagnement ou le périmètre." },
      { q: "Est-ce uniquement pour les boutiques ou pour tous les secteurs ?", a: "Cela s'adresse à tous les secteurs d'activité — cabinets d'avocats, comptables, santé, immobilier, restauration, bâtiment, commerce ou services — ainsi qu'aux personnes visant un complément de revenu." },
      { q: "Y a-t-il une garantie d'emploi ou de gain automatique ?", a: "Non. L'objectif est l'acquisition de compétences pratiques, de tri et d'organisation avec revue humaine ; les résultats dépendent de la pratique de chacun." },
      { q: "Dans quelles langues puis-je être accompagné ?", a: "L'interface est disponible en Français, Portugais, Anglais et Créole cap-verdien." }
    ],
    footerBrand: "CVBoy Academy • RGPD & Transparence",
    footerDisclaimer: "Formation et accompagnement web, systèmes et automatisation tous secteurs avec revue humaine. Pas de collecte de données sensibles ni de promesse de gain garanti.",
    footerCopyright: "© 2027 CVBoy Academy • Tous droits réservés",
    footerBookingLink: "Agenda en ligne",
    footerAgencyLink: "Agence Digitale",
    footerMainSiteLink: "CVBoy Records",
    footerFormLink: "Aller à l'inscription",
    footerReviewsLink: "Avis",
    errRequired: "Veuillez renseigner votre nom, votre objectif et accepter la politique RGPD.",
    errContact: "Indiquez au moins un numéro WhatsApp/téléphone ou une adresse e-mail valide.",
    okSent: "Demande enregistrée ! Consultez votre confirmation et réservez sur https://agenda-online.cvboyrecords.com/ ou visitez https://digitalizagencia.cvboyrecords.com/.",
    errSend: "Envoi impossible pour le moment. Utilisez le bouton WhatsApp ou réservez sur https://agenda-online.cvboyrecords.com/."
  },
  en: {
    brandSub: "Training & Digital Solutions",
    navTracks: "Tracks",
    navProjects: "Projects",
    navEnroll: "Enroll",
    navReviews: "Reviews",
    navFaq: "FAQ",
    heroPill: "Hands-on training • All industries • Website Creation & Automation • Online & In-Person",
    heroTitle: "CVBoy Academy — Training in Website Creation & Business Automation",
    heroLead: "Built for people seeking extra income or client skills, offices, shops, and businesses across industries (lawyers, accountants, clinics, services, retail), and clients who prefer done-for-you builds.",
    heroNote: "Align your goal on a quick call or session first (no fixed public price table). Start simple in practice — no guaranteed job or automatic profit.",
    ctaEnroll: "Enroll / Request Info",
    ctaSession: "Online Agenda (Google Meet)",
    ctaWhatsapp: "Chat on WhatsApp",
    footerWaLabel: "WhatsApp",
    floatingWaText: "WhatsApp",
    copyBtnLabel: "Copy link",
    copyBtnDone: "Link copied!",
    waMessage: "Hello! I came from CVBoy Academy and would like to discuss training, a session, or a project for my industry.",
    quickCardTitle: "Why get started now?",
    quickCardList: [
      "4 languages: Portuguese, French, English, and Cabo Verdean Creole",
      "Fits any industry: law, accounting, clinics, shops, services, and extra income",
      "Online and in-person options across flexible time slots, starting simple",
      "Low-friction start via call/session or direct WhatsApp"
    ],
    quickCardFooter: "Quick question? Use the WhatsApp button or book an online session.",
    tracksTitle: "Three clear paths across industries",
    tracksSub: "Choose the path that fits your goal today — from first steps to full delegation.",
    tracks: [
      { title: "Individuals & Extra Income", text: "Learn to build websites, capture flows, and practical automations step by step for extra income or client work across sectors." },
      { title: "Businesses, Offices & All Sectors", text: "Apply websites, inquiry triage, scheduling, and workflow structure in law or accounting firms, shops, clinics, or service businesses with human review." },
      { title: "Done-For-You Requests", text: "Prefer us to build the site, system, or automation for your business or office? Book a session and request a quote." }
    ],
    fitYesTitle: "A strong fit if you want",
    fitYesList: [
      "Hands-on guidance to build websites and practical workflows.",
      "Clearer intake and operational structure for your business or office.",
      "Structured support with human review."
    ],
    fitNoTitle: "Not a fit if you expect",
    fitNoList: [
      "Guaranteed profit promises or guaranteed employment.",
      "Results without practice or defining a clear goal."
    ],
    formatsTitle: "Formats, steps and schedules built around real life",
    formatsSub: "Practical progression: grasp the basics, build a useful setup, and refine.",
    formats: [
      { title: "Online + In-Person by Steps", text: "Start small online or in person when available, backed by human review." },
      { title: "All time windows", text: "Morning, afternoon, evening / after-work, and weekend options." }
    ],
    projectsTitle: "Projects, Learners & Problems Addressed",
    projectsSub: "Explore the videos and 13 projects/activities focused on real problems and practical solutions.",
    filterAll: "All",
    filterSites: "Websites & Presence",
    filterAuto: "Automation & Flows",
    filterLearners: "Learners & Practice",
    openMediaBtn: "Show Videos & 13 Projects",
    closeMediaBtn: "Hide Videos & 13 Projects",
    problemLabel: "Problem:",
    solutionLabel: "Solution:",
    askProjectBtn: "Request similar setup",
    video1Title: "Academy Overview & Behind the Scenes",
    video1Desc: "Practical approach, workflow structure, and guided support.",
    video2Title: "Hands-On Walkthrough & Digital Structure",
    video2Desc: "Structuring useful setups and flows for businesses and projects.",
    ytTitle: "Follow the YouTube channel (@cvboyrecords01)",
    ytDesc: "Subscribe for practical walkthroughs, demonstrations, and digital products shared on the official channel.",
    ytCtaLabel: "YouTube",
    formTitle: "Enrollment, Session or Quote Request",
    formSub: "Share the essentials. Submissions are routed for organized follow-up with human review.",
    rgpdTitle: "Data Policy & GDPR",
    rgpdText: "We collect only the data needed to respond to your request (name, contact, language, track, format, time slot, and goal). Never submit passwords, PINs, or sensitive banking details.",
    lblNome: "Full name *",
    lblWhatsapp: "WhatsApp / Phone",
    lblEmail: "Email (Gmail, Outlook, Hotmail or work)",
    lblPerfil: "Goal / Track",
    lblModalidade: "Format",
    lblHorario: "Preferred time slot",
    lblObjetivo: "What is your industry and what do you want to learn, organize, or solve? *",
    lblRgpdCheck: "I accept the data policy (GDPR) to process this request regarding training, a session, or a quote. *",
    btnSubmit: "Submit request",
    btnSending: "Sending...",
    profiles: [
      { value: "particular_renda_extra", label: "Individual — learn to build sites/systems for extra income or clients" },
      { value: "negocio_escritorio_setor", label: "Business / Office / Sector — apply (legal, accounting, retail, services)" },
      { value: "encomenda_direta", label: "I want a done-for-you build (website / system / automation)" }
    ],
    modalities: [
      { value: "online", label: "Online" },
      { value: "presencial", label: "In-person" },
      { value: "ambos", label: "Online or In-person (flexible)" }
    ],
    schedules: [
      { value: "manha", label: "Morning" },
      { value: "tarde", label: "Afternoon" },
      { value: "noite_pos_laboral", label: "Evening / After work" },
      { value: "fim_de_semana", label: "Weekend" },
      { value: "flexivel", label: "Any time slot" }
    ],
    reviewsTitle: "Learner Ratings & Reviews (Stars)",
    reviewsSub: "Only real submissions reviewed by a human before display, keeping trust genuine.",
    reviewsEmptyNote: "Verified reviews will appear here after human review.",
    reviewFormTitle: "Leave a star rating",
    lblStars: "Your rating (1 to 5 stars) *",
    lblRevNome: "Name or initial (e.g. Florivindo S. / M.T.) *",
    lblRevPerfil: "Track",
    lblRevModalidade: "Format",
    lblRevComentario: "Short comment about your experience *",
    lblRevRgpd: "I accept the data policy (GDPR) and human review before any potential publication. *",
    btnReviewSubmit: "Submit rating",
    revErr: "Select a rating, enter name/initial and comment, and accept the GDPR policy.",
    revOk: "Rating sent for human review (`pending_human_review`). Thank you!",
    revFail: "Could not submit your rating right now. Please try again shortly.",
    faqTitle: "Frequently Asked Questions (FAQ)",
    faqs: [
      { q: "Are prices shown on the page?", a: "No. We align on your goals in a brief conversation or session first; investment depends on format, support level, or project scope." },
      { q: "Is this only for shops or also for other industries?", a: "It works across industries — legal, accounting, clinics, real estate, hospitality, construction, retail, and services — as well as for people building extra-income skills." },
      { q: "Is employment or profit guaranteed?", a: "No. Training focuses on practical skills, triage, and workflow organization with human review; outcomes depend on individual practice and execution." },
      { q: "Which languages are supported?", a: "The site supports Portuguese, French, English, and Cabo Verdean Creole." }
    ],
    footerBrand: "CVBoy Academy • GDPR & Transparency",
    footerDisclaimer: "Practical training and build support across industries with human review. No sensitive data collection or guaranteed income claims.",
    footerCopyright: "© 2027 CVBoy Academy • All rights reserved",
    footerBookingLink: "Online Agenda",
    footerAgencyLink: "Digital Agency",
    footerMainSiteLink: "CVBoy Records",
    footerFormLink: "Go to form",
    footerReviewsLink: "Reviews",
    errRequired: "Please enter your name, goal, and accept the GDPR data policy.",
    errContact: "Please provide at least a WhatsApp/phone number or a valid email address.",
    okSent: "Request recorded! Check your contact and book on https://agenda-online.cvboyrecords.com/ or visit https://digitalizagencia.cvboyrecords.com/.",
    errSend: "Could not send right now. Use the WhatsApp button or book on https://agenda-online.cvboyrecords.com/."
  },
  cv: {
    brandSub: "Formaçon & Soluson Dijital",
    navTracks: "Kaminhu",
    navProjects: "Prujetu",
    navEnroll: "Inskrison",
    navReviews: "Avaliaçon",
    navFaq: "FAQ",
    heroPill: "Formaçon prátiku • Tudu sector • Faze Site & Automason • Online i Prizencial",
    heroTitle: "CVBoy Academy — Formaçon na Kriason di Site & Automason di Empresa",
    heroLead: "Pa ken ki krê faze extra dinhero ôu ganha sabedoria pa kliente, pa skritóriu, loja i negócio di kalker setor (Advogadu, Contabilista, Clínika, Sirviçu, Comérciu) i pa ken ki krê manda faze prontu.",
    heroNote: "Primeru nu ta konbersa ôu marka sesson pa alinha bu objetivu (ka ten tabela fixu na página). Kumeça na kel simples na prátika — sem promete ganho fácil ôu trabadju garantidu.",
    ctaEnroll: "Inskreve / Pedi Info",
    ctaSession: "Agenda Online (Google Meet)",
    ctaWhatsapp: "Fala na WhatsApp",
    footerWaLabel: "WhatsApp",
    floatingWaText: "WhatsApp",
    copyBtnLabel: "Kopia link",
    copyBtnDone: "Link kopiadu!",
    waMessage: "Bô! N bén di CVBoy Academy i n krê konberça sobri formaçon, sesson ôu prujetu pa nha sector.",
    quickCardTitle: "Pamodi kumeça goci?",
    quickCardList: [
      "4 língua: Kriolu Kabuverdianu, Português, Francês i Inglês",
      "Ta sirbi pa kalker setor: skritóriu, advogadu, contabilista, loja, sirviçu i extra dinhero",
      "Aula online i prizencial na vários hora di dia, ta kumeça na kel simples",
      "Sem disizon na skuru: bu ta alinha na konbersa/sesson ôu WhatsApp"
    ],
    quickCardFooter: "Ten dúvida? Fala através di botão di WhatsApp ôu marka sesson online.",
    tracksTitle: "Três kaminhu klaru pa kalker sector",
    tracksSub: "Skodje kaminhu ki ta sirbi bu objetivu goci — di primeru passu prátiku té delega.",
    tracks: [
      { title: "Partikular i Extra Dinhero", text: "Aprende faze site, página di kaptura i fluxu prátiku passu a passu pa faze extra dinhero ôu trabadja pa kliente di vários sector." },
      { title: "Empresas, Skritóriu i Tudu Sector", text: "Aplika site, triagen di pididu, markaçon i organizaçon na skritóriu (advogadu, contabilista), loja, clínika ôu sirviçu ku revizon humanu." },
      { title: "N Krê Pa Nhos Faze", text: "Si bu preferi delega site, sistema ôu automason pa bu negócio ôu skritóriu, marka sesson i pedi orçaméntu dirétu." }
    ],
    fitYesTitle: "Ta sirbi bon pa ken ki krê",
    fitYesList: [
      "Aprende na prátika ku orientason pa faze site i fluxu útil.",
      "Organiza pididu i trabadju di negósiu ôu skritóriu.",
      "Akompanhamentu klaru ku revizon umanu."
    ],
    fitNoTitle: "Ka ta sirbi pa ken ki ta spéra",
    fitNoList: [
      "Promesa di ganho fásil ôu trabadju garantidu.",
      "Rezultadu sem prátika ôu sem defini objetivu."
    ],
    formatsTitle: "Formatu, etapas i hora ki ta encaxa ku bu rotina",
    formatsSub: "Avansa pa etapas prátiku — intende bazi, monta kuzas útil i ajusta ku akompanhamentu.",
    formats: [
      { title: "Online + Prizencial pa Etapas", text: "Kumeça na kel simples online ôu na sesson prizençial, ku foku na prátika real i revizon humanu." },
      { title: "Tudu hora di dia", text: "Cidadi/manhã, tardi, noti dipôs di trabadju i fin-di-simana." }
    ],
    projectsTitle: "Prujetu, Alunus & PruBLEMA Rezolvidu",
    projectsSub: "Odja kes vídiu i kes 13 prujetu/atividade ku prublema real i soluson prátiku.",
    filterAll: "Tudu",
    filterSites: "Site & Prezensa",
    filterAuto: "Automason & Fluxu",
    filterLearners: "Alunus & Prátika",
    openMediaBtn: "Odja Vídiu & 13 Prujetu",
    closeMediaBtn: "Fexa Vídiu & 13 Prujetu",
    problemLabel: "Prublema:",
    solutionLabel: "Soluson:",
    askProjectBtn: "Pedi info sima ês",
    video1Title: "Aprizentason & Bastidoris di Academia",
    video1Desc: "Odja modi ki nos ta trabadja na prátika i ku organizason.",
    video2Title: "Demonstason Prátiku & Strutura Dijital",
    video2Desc: "Modi ki ta monta kuzas i fluxu útil pa negósiu i prujetu.",
    ytTitle: "Akompanha kanal na YouTube (@cvboyrecords01)",
    ytDesc: "Inskreve pa odja konteúdu prátiku, demonstrason i produtuz dijitál ki nu ta poi na kanal.",
    ytCtaLabel: "YouTube",
    formTitle: "Inskrison, Sesson ôu Orçaméntu",
    formSub: "Poi kes dadu principal. Bu pididu ta entra pa akompanhamentu ku revizon humanu.",
    rgpdTitle: "Política di Dadu & RGPD",
    rgpdText: "Nu ta pega sô dadu ki meste pa respóndi bu pididu (nómi, kontaktu, língua, perfil, formatu, hora i objetivu). Ka bu manda sénha, PIN ôu dadu di banku.",
    lblNome: "Nómi kompletu *",
    lblWhatsapp: "WhatsApp / Telefoni",
    lblEmail: "E-mail (Gmail, Outlook, Hotmail ôu di trabadju)",
    lblPerfil: "Objetivu / Perfil",
    lblModalidade: "Formatu",
    lblHorario: "Hora ki bu ta preferi",
    lblObjetivo: "Kal ki é bu sector i kuzê ki bu krê aprende, organiza ôu rezolve? *",
    lblRgpdCheck: "N ta aceta política di dadu (RGPD) pa uza ês kontaktu pa respóndi sobri formaçon, sesson ôu orçaméntu. *",
    btnSubmit: "Manda pididu",
    btnSending: "Ta manda...",
    profiles: [
      { value: "particular_renda_extra", label: "Partikular — n'krê prende faze site/sistema pa kliente ôu extra dinhero" },
      { value: "negocio_escritorio_setor", label: "Negóçio / Skritóriu / Setor — aplika (advogacia, kontabilidadi, loja, sirviçu)" },
      { value: "encomenda_direta", label: "N krê manda faze prontu (site / sistema / automason)" }
    ],
    modalities: [
      { value: "online", label: "Online" },
      { value: "presencial", label: "Prizencial" },
      { value: "ambos", label: "Online ôu Prizencial (fléksivel)" }
    ],
    schedules: [
      { value: "manha", label: "Cidadi / Manhã" },
      { value: "tarde", label: "Tardi" },
      { value: "noite_pos_laboral", label: "Noti / Dipôs di trabadju" },
      { value: "fim_de_semana", label: "Fin-di-simana" },
      { value: "flexivel", label: "Kalker hora" }
    ],
    reviewsTitle: "Avaliaçon di Alunus (Strélas)",
    reviewsSub: "Sô avaliason real ku revizon humanu antis di parce, pa ten konfiança verdadi.",
    reviewsEmptyNote: "Kes primeru avaliaçon revistu ta parse li dipôs di revizon humanu.",
    reviewFormTitle: "Dexa avaliaçon ku strélas",
    lblStars: "Bu avaliaçon (1 té 5 stréla) *",
    lblRevNome: "Nómi ôu inicial (ex.: Antonio S. / M.T.) *",
    lblRevPerfil: "Perfil",
    lblRevModalidade: "Formatu",
    lblRevComentario: "Kuméntariu kurto sobri bu speriéncia *",
    lblRevRgpd: "N ta aceta política di dadu (RGPD) i revizon humanu antis di kalker publikaçon. *",
    btnReviewSubmit: "Manda avaliaçon",
    revErr: "Skodje strélas, poi nómi/inicial, kuméntariu i aceta RGPD.",
    revOk: "Avaliaçon mandadu pa revizon umanu (`pending_human_review`). Obrigadu!",
    revFail: "Ka da pa manda avaliaçon goci. Torna tenta dipôs.",
    faqTitle: "Perguntas Freqüente (FAQ)",
    faqs: [
      { q: "Preçu ta parce na página?", a: "Nau. Primeru nu ta alinha bu objetivu na konbersa ôu sesson; valor ta definidu konformi formatu (online ôu prizencial), acompanhamentu ôu tamanhu di prujetu." },
      { q: "Ta sirbi sô pa loja ôu tanbê pa outrus sector?", a: "Ta sirbi pa kalker sector di atividadi — skritóriu di advokasia, kontabilidadi, klínika, imobiliáriu, restauraçon, construçon, komérciu ôu sirviçu — i tanbê pa ken ki krê aprende pa extra dinhero." },
      { q: "Ta garanti trabadju ôu lukru automátiku?", a: "Nau. Foku é insina sabedoria prátiku, triajen i organizaçon ku revizon humanu; rezultadu ta depende di prátika di kada alunu." },
      { q: "Na ki língua n pode acompanha?", a: "Página ten Kriolu Kabuverdianu, Português, Francês i Inglês." }
    ],
    footerBrand: "CVBoy Academy • RGPD & Transparéncia",
    footerDisclaimer: "Formaçon i apoiu na site, sistema i automason pa vários setor ku revizon humanu. Sem pega dadu sensível i sen promete ganho garantidu.",
    footerCopyright: "© 2027 CVBoy Academy • Tudu direitu rezervadu",
    footerBookingLink: "Agenda Online",
    footerAgencyLink: "Agência Digital",
    footerMainSiteLink: "CVBoy Records",
    footerFormLink: "Bai pa inskriçon",
    footerReviewsLink: "Avaliaçon",
    errRequired: "Prenchi nómi, objectivu i aceta política RGPD.",
    errContact: "Poi pelumenus un WhatsApp/telefoni ôu un e-mail válidu pa nu pode respóndi.",
    okSent: "Pididu gravadu ku suséssu! Odja bu kontaktu i marka sesson na https://agenda-online.cvboyrecords.com/ ôu odja https://digitalizagencia.cvboyrecords.com/.",
    errSend: "Ka da pa manda goci. Fala na botão di WhatsApp ôu marka na https://agenda-online.cvboyrecords.com/."
  }
};

let currentLang = "pt";
let currentFilter = "all";
let isMediaOpen = false;
let selectedStars = 5;
let isSubmittingLead = false;
let isSubmittingReview = false;
let lastCtaOrigin = "formulario_inscricao";

function populateSelect(selectEl, options) {
  const prev = selectEl.value;
  selectEl.innerHTML = "";
  options.forEach((opt) => {
    const el = document.createElement("option");
    el.value = opt.value;
    el.textContent = opt.label;
    selectEl.appendChild(el);
  });
  if (prev && Array.from(selectEl.options).some((o) => o.value === prev)) {
    selectEl.value = prev;
  }
}

function updateWhatsappLinks(message, footerLabel, floatingLabel) {
  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  document.getElementById("ctaWhatsapp").href = url;
  const footerWa = document.getElementById("footerWaLink");
  footerWa.href = url;
  footerWa.textContent = footerLabel;
  const floatingWa = document.getElementById("floatingWhatsapp");
  floatingWa.href = url;
  document.getElementById("floatingWaText").textContent = floatingLabel;
}

function renderStarsPicker() {
  document.querySelectorAll(".star-btn").forEach((btn) => {
    const val = Number(btn.dataset.star);
    btn.classList.toggle("active", val <= selectedStars);
  });
  document.getElementById("starsValueText").textContent = `${selectedStars} / 5`;
}

function renderApprovedReviews(emptyNoteText) {
  const grid = document.getElementById("approvedReviewsGrid");
  const emptyNote = document.getElementById("reviewsEmptyNote");
  grid.innerHTML = "";

  if (!Array.isArray(APPROVED_REVIEWS) || APPROVED_REVIEWS.length === 0) {
    emptyNote.textContent = emptyNoteText;
    emptyNote.classList.remove("hidden");
    return;
  }

  emptyNote.classList.add("hidden");
  APPROVED_REVIEWS.forEach((rev) => {
    const starsCount = Math.max(1, Math.min(5, Number(rev.estrelas) || 5));
    const card = document.createElement("article");
    card.className = "review-card";
    card.innerHTML = `
      <div class="review-stars">${"★".repeat(starsCount)}${"☆".repeat(5 - starsCount)} (${starsCount}/5)</div>
      <p>${rev.comentario}</p>
      <div class="review-meta">${rev.nome_ou_inicial} • ${rev.perfil || ""} • ${rev.modalidade || ""}</div>
    `;
    grid.appendChild(card);
  });
}

function getCategoryLabel(cat, t) {
  if (cat === "sites") return t.filterSites;
  if (cat === "automacao") return t.filterAuto;
  if (cat === "formandos") return t.filterLearners;
  return t.filterAll;
}

function prefillProjectGoal(proj, lang) {
  const objetivoEl = document.getElementById("objetivo");
  const titleText = proj.title[lang] || proj.title.pt;
  const probText = proj.problem[lang] || proj.problem.pt;
  objetivoEl.value = `${titleText} — ${probText}`;
  lastCtaOrigin = `projeto_${proj.id}`;
  document.getElementById("inscricao").scrollIntoView({ behavior: "smooth" });
}

function openLightbox(proj, lang) {
  const t = COPY[lang];
  const lb = document.getElementById("projectLightbox");
  document.getElementById("lightboxImg").src = proj.image;
  document.getElementById("lightboxImg").alt = proj.title[lang] || proj.title.pt;
  document.getElementById("lightboxCat").textContent = getCategoryLabel(proj.category, t);
  document.getElementById("lightboxTitle").textContent = proj.title[lang] || proj.title.pt;
  document.getElementById("lightboxProblem").innerHTML = `<strong>${t.problemLabel}</strong> ${proj.problem[lang] || proj.problem.pt}`;
  document.getElementById("lightboxSolution").innerHTML = `<strong>${t.solutionLabel}</strong> ${proj.solution[lang] || proj.solution.pt}`;

  const askBtn = document.getElementById("lightboxAskBtn");
  askBtn.textContent = t.askProjectBtn;
  askBtn.onclick = () => {
    lb.classList.add("hidden");
    prefillProjectGoal(proj, lang);
  };

  lb.classList.remove("hidden");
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
  syncMediaVisibility(lang);
  const t = COPY[lang];
  const filterBar = document.getElementById("projectFilters");
  const grid = document.getElementById("projectsGrid");

  const filterDefs = [
    { key: "all", label: t.filterAll },
    { key: "sites", label: t.filterSites },
    { key: "automacao", label: t.filterAuto },
    { key: "formandos", label: t.filterLearners }
  ];

  filterBar.innerHTML = "";
  filterDefs.forEach((f) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-btn ${currentFilter === f.key ? "active" : ""}`;
    btn.textContent = f.label;
    btn.addEventListener("click", () => {
      currentFilter = f.key;
      renderProjectsSection(currentLang);
    });
    filterBar.appendChild(btn);
  });

  const list = currentFilter === "all"
    ? ACADEMY_PROJECTS
    : ACADEMY_PROJECTS.filter((p) => p.category === currentFilter);

  grid.innerHTML = "";
  list.forEach((proj) => {
    const title = proj.title[lang] || proj.title.pt;
    const problem = proj.problem[lang] || proj.problem.pt;
    const solution = proj.solution[lang] || proj.solution.pt;

    const card = document.createElement("article");
    card.className = "project-card";
    card.innerHTML = `
      <button type="button" class="project-thumb-btn" aria-label="${title}">
        <img src="${proj.image}" alt="${title}" loading="lazy" />
      </button>
      <div class="project-body">
        <span class="badge-cat">${getCategoryLabel(proj.category, t)}</span>
        <h3>${title}</h3>
        <p class="project-line"><strong>${t.problemLabel}</strong> ${problem}</p>
        <p class="project-line"><strong>${t.solutionLabel}</strong> ${solution}</p>
        <div class="project-actions">
          <button type="button" class="btn btn-secondary btn-sm ask-proj-btn">${t.askProjectBtn}</button>
        </div>
      </div>
    `;

    card.querySelector(".project-thumb-btn").addEventListener("click", () => openLightbox(proj, currentLang));
    card.querySelector(".ask-proj-btn").addEventListener("click", () => prefillProjectGoal(proj, currentLang));
    grid.appendChild(card);
  });
}

function applyLanguage(lang) {
  currentLang = COPY[lang] ? lang : "pt";
  const t = COPY[currentLang];
  document.documentElement.lang = currentLang === "cv" ? "kea" : currentLang;
  document.title = t.heroTitle;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });

  document.getElementById("brandSub").textContent = t.brandSub;
  document.getElementById("navTracks").textContent = t.navTracks;
  document.getElementById("navProjects").textContent = t.navProjects;
  document.getElementById("navEnroll").textContent = t.navEnroll;
  document.getElementById("navReviews").textContent = t.navReviews;
  document.getElementById("navFaq").textContent = t.navFaq;

  document.getElementById("heroPill").textContent = t.heroPill;
  document.getElementById("heroTitle").textContent = t.heroTitle;
  document.getElementById("heroLead").textContent = t.heroLead;
  document.getElementById("heroNote").textContent = t.heroNote;
  document.getElementById("ctaEnroll").textContent = t.ctaEnroll;
  document.getElementById("ctaSession").textContent = t.ctaSession;
  document.getElementById("ctaSession").href = CONFIG.sessionBookingUrl;
  document.getElementById("ctaWhatsapp").textContent = t.ctaWhatsapp;
  updateWhatsappLinks(t.waMessage, t.footerWaLabel, t.floatingWaText);

  document.getElementById("quickCardTitle").textContent = t.quickCardTitle;
  const qList = document.getElementById("quickCardList");
  qList.innerHTML = "";
  t.quickCardList.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    qList.appendChild(li);
  });
  document.getElementById("quickCardFooter").textContent = t.quickCardFooter;

  document.getElementById("tracksTitle").textContent = t.tracksTitle;
  document.getElementById("tracksSub").textContent = t.tracksSub;
  const tGrid = document.getElementById("tracksGrid");
  tGrid.innerHTML = "";
  t.tracks.forEach((tr) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `<h3>${tr.title}</h3><p>${tr.text}</p>`;
    tGrid.appendChild(card);
  });

  document.getElementById("fitYesTitle").textContent = t.fitYesTitle;
  const fitYes = document.getElementById("fitYesList");
  fitYes.innerHTML = "";
  t.fitYesList.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    fitYes.appendChild(li);
  });

  document.getElementById("fitNoTitle").textContent = t.fitNoTitle;
  const fitNo = document.getElementById("fitNoList");
  fitNo.innerHTML = "";
  t.fitNoList.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    fitNo.appendChild(li);
  });

  document.getElementById("formatsTitle").textContent = t.formatsTitle;
  document.getElementById("formatsSub").textContent = t.formatsSub;
  const fGrid = document.getElementById("formatsGrid");
  fGrid.innerHTML = "";
  t.formats.forEach((fm) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `<h3>${fm.title}</h3><p>${fm.text}</p>`;
    fGrid.appendChild(card);
  });

  document.getElementById("projectsTitle").textContent = t.projectsTitle;
  document.getElementById("projectsSub").textContent = t.projectsSub;
  document.getElementById("video1Title").textContent = t.video1Title;
  document.getElementById("video1Desc").textContent = t.video1Desc;
  document.getElementById("video2Title").textContent = t.video2Title;
  document.getElementById("video2Desc").textContent = t.video2Desc;
  renderProjectsSection(currentLang);

  document.getElementById("ytTitle").textContent = t.ytTitle;
  document.getElementById("ytDesc").textContent = t.ytDesc;
  document.getElementById("ytCtaLabel").textContent = t.ytCtaLabel;
  document.getElementById("ytCta").href = CONFIG.youtubeUrl;

  document.getElementById("formTitle").textContent = t.formTitle;
  document.getElementById("formSub").textContent = t.formSub;
  document.getElementById("rgpdTitle").textContent = t.rgpdTitle;
  document.getElementById("rgpdText").textContent = t.rgpdText;

  document.getElementById("lblNome").textContent = t.lblNome;
  document.getElementById("lblWhatsapp").textContent = t.lblWhatsapp;
  document.getElementById("lblEmail").textContent = t.lblEmail;
  document.getElementById("lblPerfil").textContent = t.lblPerfil;
  document.getElementById("lblModalidade").textContent = t.lblModalidade;
  document.getElementById("lblHorario").textContent = t.lblHorario;
  document.getElementById("lblObjetivo").textContent = t.lblObjetivo;
  document.getElementById("lblRgpdCheck").textContent = t.lblRgpdCheck;
  document.getElementById("btnSubmit").textContent = isSubmittingLead ? t.btnSending : t.btnSubmit;

  populateSelect(document.getElementById("perfil"), t.profiles);
  populateSelect(document.getElementById("modalidade"), t.modalities);
  populateSelect(document.getElementById("faixaHoraria"), t.schedules);

  document.getElementById("reviewsTitle").textContent = t.reviewsTitle;
  document.getElementById("reviewsSub").textContent = t.reviewsSub;
  document.getElementById("reviewFormTitle").textContent = t.reviewFormTitle;
  document.getElementById("lblStars").textContent = t.lblStars;
  document.getElementById("lblRevNome").textContent = t.lblRevNome;
  document.getElementById("lblRevPerfil").textContent = t.lblRevPerfil;
  document.getElementById("lblRevModalidade").textContent = t.lblRevModalidade;
  document.getElementById("lblRevComentario").textContent = t.lblRevComentario;
  document.getElementById("lblRevRgpd").textContent = t.lblRevRgpd;
  document.getElementById("btnReviewSubmit").textContent = isSubmittingReview ? t.btnSending : t.btnReviewSubmit;

  populateSelect(document.getElementById("revPerfil"), t.profiles);
  populateSelect(document.getElementById("revModalidade"), t.modalities);
  renderStarsPicker();
  renderApprovedReviews(t.reviewsEmptyNote);

  const faqList = document.getElementById("faqList");
  document.getElementById("faqTitle").textContent = t.faqTitle;
  faqList.innerHTML = "";
  t.faqs.forEach((item) => {
    const det = document.createElement("details");
    det.className = "faq-item";
    det.innerHTML = `<summary>${item.q}</summary><p>${item.a}</p>`;
    faqList.appendChild(det);
  });

  document.getElementById("footerBrand").textContent = t.footerBrand;
  document.getElementById("footerDisclaimer").textContent = t.footerDisclaimer;
  document.getElementById("footerCopyright").textContent = t.footerCopyright;
  document.getElementById("footerBookingLink").textContent = t.footerBookingLink;
  document.getElementById("footerBookingLink").href = CONFIG.sessionBookingUrl;
  document.getElementById("footerAgencyLink").textContent = t.footerAgencyLink;
  document.getElementById("footerAgencyLink").href = CONFIG.agencyUrl;
  document.getElementById("footerMainSiteLink").textContent = t.footerMainSiteLink;
  document.getElementById("footerMainSiteLink").href = CONFIG.mainSiteUrl;
  document.getElementById("footerFormLink").textContent = t.footerFormLink;
  document.getElementById("footerReviewsLink").textContent = t.footerReviewsLink;
  document.getElementById("footerCopyBtn").textContent = t.copyBtnLabel;
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

document.querySelectorAll(".star-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedStars = Number(btn.dataset.star) || 5;
    renderStarsPicker();
  });
});

document.getElementById("ctaEnroll").addEventListener("click", () => {
  lastCtaOrigin = "hero_cta_inscrever";
});

document.getElementById("footerFormLink").addEventListener("click", () => {
  lastCtaOrigin = "footer_cta_inscrever";
});

document.getElementById("lightboxClose").addEventListener("click", () => {
  document.getElementById("projectLightbox").classList.add("hidden");
});

document.getElementById("projectLightbox").addEventListener("click", (e) => {
  if (e.target.id === "projectLightbox") {
    e.currentTarget.classList.add("hidden");
  }
});

document.getElementById("footerCopyBtn").addEventListener("click", async () => {
  const btn = document.getElementById("footerCopyBtn");
  try {
    await navigator.clipboard.writeText(CONFIG.academyPublicUrl);
    btn.textContent = COPY[currentLang].copyBtnDone;
    setTimeout(() => {
      btn.textContent = COPY[currentLang].copyBtnLabel;
    }, 2200);
  } catch (err) {
    // Fallback silencioso se o browser bloquear clipboard
  }
});

const form = document.getElementById("academyForm");
const feedback = document.getElementById("formFeedback");
const btnSubmit = document.getElementById("btnSubmit");

function showFeedback(el, type, msg) {
  el.className = `feedback ${type}`;
  el.textContent = msg;
}

function isValidEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (isSubmittingLead) return;

  const t = COPY[currentLang];
  const nome = document.getElementById("nome").value.trim();
  const whatsapp = document.getElementById("whatsapp").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const perfil = document.getElementById("perfil").value;
  const modalidade = document.getElementById("modalidade").value;
  const faixaHoraria = document.getElementById("faixaHoraria").value;
  const objetivo = document.getElementById("objetivo").value.trim();
  const rgpdOk = document.getElementById("rgpdConsent").checked;

  if (!nome || !objetivo || !rgpdOk) {
    showFeedback(feedback, "err", t.errRequired);
    return;
  }

  const hasValidEmail = Boolean(email && isValidEmail(email));
  const hasPhone = Boolean(whatsapp.replace(/[^0-9]/g, "").length >= 6);

  if (!hasValidEmail && !hasPhone) {
    showFeedback(feedback, "err", t.errContact);
    return;
  }

  isSubmittingLead = true;
  btnSubmit.disabled = true;
  btnSubmit.textContent = t.btnSending;

  const payload = {
    data_hora: new Date().toISOString(),
    idioma: currentLang,
    perfil,
    objetivo_resumo: objetivo,
    modalidade,
    faixa_horaria: faixaHoraria,
    nome,
    whatsapp,
    email: hasValidEmail ? email : "",
    origem_cta: lastCtaOrigin,
    estado_contacto: "novo",
    notas_internas: "RGPD confirmado",
    rgpd_consentido: true
  };

  try {
    const res = await fetch(CONFIG.n8nLeadsWebhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("Webhook error");
    showFeedback(feedback, "ok", t.okSent);
    form.reset();
    lastCtaOrigin = "formulario_inscricao";
    applyLanguage(currentLang);
  } catch (err) {
    showFeedback(feedback, "err", t.errSend);
  } finally {
    isSubmittingLead = false;
    btnSubmit.disabled = false;
    btnSubmit.textContent = COPY[currentLang].btnSubmit;
  }
});

const reviewForm = document.getElementById("reviewForm");
const reviewFeedback = document.getElementById("reviewFeedback");
const btnReviewSubmit = document.getElementById("btnReviewSubmit");

reviewForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (isSubmittingReview) return;

  const t = COPY[currentLang];
  const nomeOuInicial = document.getElementById("revNome").value.trim();
  const perfil = document.getElementById("revPerfil").value;
  const modalidade = document.getElementById("revModalidade").value;
  const comentario = document.getElementById("revComentario").value.trim();
  const rgpdOk = document.getElementById("revRgpdConsent").checked;

  if (!selectedStars || !nomeOuInicial || !comentario || !rgpdOk) {
    showFeedback(reviewFeedback, "err", t.revErr);
    return;
  }

  isSubmittingReview = true;
  btnReviewSubmit.disabled = true;
  btnReviewSubmit.textContent = t.btnSending;

  const payload = {
    data_hora: new Date().toISOString(),
    idioma: currentLang,
    estrelas: selectedStars,
    perfil,
    modalidade,
    nome_ou_inicial: nomeOuInicial,
    comentario,
    estado_revisao: "pending_human_review",
    aprovado_publicar: "nao",
    origem_cta: "formulario_avaliacao",
    rgpd_consentido: true
  };

  try {
    const res = await fetch(CONFIG.n8nReviewsWebhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("Review webhook error");
    showFeedback(reviewFeedback, "ok", t.revOk);
    reviewForm.reset();
    selectedStars = 5;
    applyLanguage(currentLang);
  } catch (err) {
    showFeedback(reviewFeedback, "err", t.revFail);
  } finally {
    isSubmittingReview = false;
    btnReviewSubmit.disabled = false;
    btnReviewSubmit.textContent = COPY[currentLang].btnReviewSubmit;
  }
});

applyLanguage("pt");
document.getElementById("toggleMediaBtn")?.addEventListener("click", () => {
  isMediaOpen = !isMediaOpen;
  syncMediaVisibility(currentLang);
});
