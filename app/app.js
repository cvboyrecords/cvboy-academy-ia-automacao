const CONFIG = {
  whatsappNumber: "33751370352",
  whatsappDisplay: "0033751370352",
  sessionBookingUrl: "https://digitalizagencia.cvboyrecords.com/",
  n8nLeadsWebhookUrl: "https://brain.cvboyrecords.com/webhook/cvboy-academy-leads",
  n8nReviewsWebhookUrl: "https://brain.cvboyrecords.com/webhook/cvboy-academy-reviews"
};

// Preenche aqui apenas avaliações reais aprovadas após revisão humana (nunca inventadas).
const APPROVED_REVIEWS = [];

const COPY = {
  pt: {
    heroPill: "Formação prática • Sites, Lojas, IA & n8n • Online e Presencial",
    heroTitle: "Aprende a criar sites, sistemas e automações — ou usa a tecnologia para fazer crescer o teu negócio.",
    heroLead: "Para quem quer renda extra ou novas competências a fazer para clientes, para donos de loja que querem organizar a operação e para quem prefere encomendar pronto.",
    heroNote: "Investimento alinhado após conversa ou sessão (sem tabela fixa na página). Foco em competências práticas e produtividade — sem promessa de lucro automático ou emprego garantido.",
    ctaEnroll: "Inscrever / Pedir Info",
    ctaSession: "Marcar Sessão",
    ctaWhatsapp: "WhatsApp: 0033751370352",
    waMessage: "Olá! Vim da CVBoy Academy e gostaria de falar sobre formação, sessão ou projeto.",
    quickCardTitle: "Por que começar agora?",
    quickCardList: [
      "4 idiomas: Português, Francês, Inglês e Crioulo Cabo-Verdiano",
      "Aulas online e presenciais com várias faixas horárias",
      "Aprender a fazer para vender/renda extra ou aplicar na própria loja",
      "Atendimento direto no WhatsApp e agendamento simples"
    ],
    quickCardFooter: "Dúvidas rápidas? Fala direto no WhatsApp 0033751370352 ou marca sessão.",
    tracksTitle: "Três caminhos claros no mesmo sistema",
    tracksSub: "Escolhe o objetivo que faz sentido para ti hoje.",
    tracks: [
      { title: "Particulares & Renda Extra", text: "Aprende a criar sites, estruturas de loja e fluxos práticos para ganhar renda extra ou reforçar o teu perfil." },
      { title: "Donos de Loja & Negócios", text: "Aprende a pôr site, atendimento e organização a trabalhar pela tua loja com acompanhamento claro." },
      { title: "Quero Que Façam Por Mim", text: "Se preferes delegar a criação do site, sistema ou automação, marca sessão e pede orçamento direto." }
    ],
    formatsTitle: "Formatos e horários feitos para a tua rotina",
    formatsSub: "Flexibilidade para quem trabalha, estuda ou gere negócio.",
    formats: [
      { title: "Online + Presencial", text: "Participa online de qualquer lugar ou combina sessão presencial quando aplicável." },
      { title: "Todas as faixas horárias", text: "Opções de manhã, tarde, noite / pós-laboral e fim de semana conforme disponibilidade." }
    ],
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
    lblObjetivo: "O que queres aprender ou resolver? *",
    lblRgpdCheck: "Aceito a política de dados (RGPD) e o tratamento deste contacto para resposta sobre formação, sessão ou orçamento. *",
    btnSubmit: "Enviar pedido",
    profiles: [
      { value: "particular_renda_extra", label: "Particular — aprender a fazer sites/sistemas para vender ou renda extra" },
      { value: "dono_loja_negocio", label: "Dono de loja / negócio — aplicar ao meu negócio" },
      { value: "encomenda_direta", label: "Quero contratar o serviço pronto (site / loja / automação)" }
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
      { q: "Os preços aparecem na página?", a: "Não. O investimento é alinhado após conversa ou sessão, conforme o formato (online ou presencial), nível de acompanhamento e objetivo." },
      { q: "Preciso já ter negócio para me inscrever?", a: "Não. Podes inscrever-te para aprender a fazer sites e sistemas para renda extra/clientes, ou para aplicar na tua loja/negócio." },
      { q: "Garante emprego ou lucro automático?", a: "Não. O foco é ensinar competências práticas e organização; os resultados dependem da prática e execução de cada pessoa." },
      { q: "Em que idiomas posso acompanhar?", a: "A interface está em Português, Francês, Inglês e Crioulo Cabo-Verdiano, com acompanhamento adaptado ao teu idioma." }
    ],
    footerBrand: "CVBoy Academy • RGPD & Transparência",
    footerDisclaimer: "Formação e apoio em tecnologia, sites e automação com revisão humana. Sem recolha de dados sensíveis nem promessas de ganhos garantidos.",
    footerBookingLink: "Agendar sessão",
    footerFormLink: "Ir para inscrição",
    footerReviewsLink: "Avaliações",
    errRequired: "Preenche o nome, o objetivo e aceita a política de dados (RGPD).",
    errContact: "Indica pelo menos um WhatsApp/telefone ou um e-mail válido para podermos responder.",
    okSent: "Pedido registado com sucesso! Verifica o teu contacto e, se quiseres, podes marcar sessão em https://digitalizagencia.cvboyrecords.com/.",
    errSend: "Não foi possível enviar agora. Fala direto pelo WhatsApp 0033751370352 ou marca em https://digitalizagencia.cvboyrecords.com/."
  },
  fr: {
    heroPill: "Formation pratique • Sites, Boutiques, IA & n8n • En ligne et Présentiel",
    heroTitle: "Apprenez à créer des sites, systèmes et automatisations — ou utilisez la tech pour développer votre activité.",
    heroLead: "Pour celles et ceux qui visent un complément de revenu ou de nouvelles compétences pour des clients, pour les commerçants/PME et pour ceux qui souhaitent déléguer.",
    heroNote: "Tarif défini après échange ou session (aucun tarif fixe affiché). Accent sur les compétences pratiques et la productivité — sans promesse de gain automatique ni d'emploi garanti.",
    ctaEnroll: "S'inscrire / Demander des infos",
    ctaSession: "Réserver une session",
    ctaWhatsapp: "WhatsApp : 0033751370352",
    waMessage: "Bonjour ! Je viens de CVBoy Academy et j'aimerais échanger sur une formation, une session ou un projet.",
    quickCardTitle: "Pourquoi commencer maintenant ?",
    quickCardList: [
      "4 langues : Français, Portugais, Anglais et Créole cap-verdien",
      "Cours en ligne et en présentiel sur plusieurs créneaux horaires",
      "Apprendre pour proposer aux clients ou organiser sa propre boutique",
      "Contact direct WhatsApp et prise de session simple"
    ],
    quickCardFooter: "Une question rapide ? Écrivez directement sur WhatsApp 0033751370352 ou réservez une session.",
    tracksTitle: "Trois parcours clairs au même endroit",
    tracksSub: "Choisissez l'objectif qui correspond à votre situation.",
    tracks: [
      { title: "Particuliers & Revenu complémentaire", text: "Apprenez à créer des sites, structures de boutique et flux utiles pour un complément de revenu ou votre profil." },
      { title: "Boutiques & Entreprises", text: "Apprenez à mettre site, relation client et organisation au service de votre commerce avec accompagnement." },
      { title: "Je préfère déléguer", text: "Si vous souhaitez faire réaliser votre site, système ou automatisation, réservez une session et demandez un devis." }
    ],
    formatsTitle: "Formats et créneaux adaptés à votre rythme",
    formatsSub: "Souplesse pour les actifs, étudiants et gérants.",
    formats: [
      { title: "En ligne + Présentiel", text: "Suivez en ligne ou planifiez une session en présentiel selon disponibilité." },
      { title: "Tous créneaux horaires", text: "Matin, après-midi, soir / après le travail et week-end." }
    ],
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
    lblObjetivo: "Ce que vous souhaitez apprendre ou résoudre ? *",
    lblRgpdCheck: "J'accepte la politique de données (RGPD) pour le traitement de cette demande de formation, session ou devis. *",
    btnSubmit: "Envoyer la demande",
    profiles: [
      { value: "particular_renda_extra", label: "Particulier — apprendre à créer sites/systèmes pour vendre ou complément de revenu" },
      { value: "dono_loja_negocio", label: "Boutique / Entreprise — appliquer à mon activité" },
      { value: "encomenda_direta", label: "Je souhaite faire réaliser le projet (site / boutique / automatisation)" }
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
      { q: "Les tarifs sont-ils affichés sur la page ?", a: "Non. Le budget est discuté après échange ou session selon le format (en ligne ou présentiel), l'accompagnement et l'objectif." },
      { q: "Faut-il déjà avoir une entreprise pour s'inscrire ?", a: "Non. Vous pouvez vous inscrire pour apprendre à créer des sites et systèmes pour un revenu complémentaire ou pour votre propre boutique." },
      { q: "Y a-t-il une garantie d'emploi ou de gain automatique ?", a: "Non. L'objectif est l'acquisition de compétences pratiques et d'organisation ; les résultats dépendent de la pratique de chacun." },
      { q: "Dans quelles langues puis-je être accompagné ?", a: "L'interface est disponible en Français, Portugais, Anglais et Créole cap-verdien." }
    ],
    footerBrand: "CVBoy Academy • RGPD & Transparence",
    footerDisclaimer: "Formation et accompagnement web, systèmes et automatisation avec revue humaine. Pas de collecte de données sensibles ni de promesse de gain garanti.",
    footerBookingLink: "Réserver une session",
    footerFormLink: "Aller à l'inscription",
    footerReviewsLink: "Avis",
    errRequired: "Veuillez renseigner votre nom, votre objectif et accepter la politique RGPD.",
    errContact: "Indiquez au moins un numéro WhatsApp/téléphone ou une adresse e-mail valide.",
    okSent: "Demande enregistrée ! Consultez votre confirmation et réservez une session sur https://digitalizagencia.cvboyrecords.com/.",
    errSend: "Envoi impossible pour le moment. Écrivez sur WhatsApp 0033751370352 ou réservez sur https://digitalizagencia.cvboyrecords.com/."
  },
  en: {
    heroPill: "Hands-on training • Websites, Stores, AI & n8n • Online & In-Person",
    heroTitle: "Learn to build websites, systems, and automations — or use tech to grow your business.",
    heroLead: "Built for people seeking extra income or client skills, store owners organizing daily operations, and clients who prefer done-for-you solutions.",
    heroNote: "Pricing discussed after a quick call or session (no fixed public price table). Focused on practical skills and productivity — no guaranteed job or automatic profit.",
    ctaEnroll: "Enroll / Request Info",
    ctaSession: "Book a Session",
    ctaWhatsapp: "WhatsApp: 0033751370352",
    waMessage: "Hello! I came from CVBoy Academy and would like to discuss training, a session, or a project.",
    quickCardTitle: "Why get started now?",
    quickCardList: [
      "4 languages: Portuguese, French, English, and Cabo Verdean Creole",
      "Online and in-person options across flexible time slots",
      "Learn to build for extra income/clients or run your own store",
      "Direct WhatsApp line and straightforward session booking"
    ],
    quickCardFooter: "Quick question? Message WhatsApp 0033751370352 directly or book a session.",
    tracksTitle: "Three clear paths in one place",
    tracksSub: "Pick the track that matches your current goal.",
    tracks: [
      { title: "Individuals & Extra Income", text: "Learn to build websites, store setups, and practical workflows for extra income or career growth." },
      { title: "Store Owners & Businesses", text: "Learn to put a site, customer flow, and daily organization to work for your business." },
      { title: "Done-For-You Requests", text: "Prefer us to build the site, store system, or automation? Book a session and request a quote." }
    ],
    formatsTitle: "Formats and schedules built around real life",
    formatsSub: "Flexible options for working professionals, students, and business owners.",
    formats: [
      { title: "Online + In-Person", text: "Join online or book an in-person session when available." },
      { title: "All time windows", text: "Morning, afternoon, evening / after-work, and weekend options." }
    ],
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
    lblObjetivo: "What do you want to learn or solve? *",
    lblRgpdCheck: "I accept the data policy (GDPR) to process this request regarding training, a session, or a quote. *",
    btnSubmit: "Submit request",
    profiles: [
      { value: "particular_renda_extra", label: "Individual — learn to build sites/systems for extra income or clients" },
      { value: "dono_loja_negocio", label: "Store / Business owner — apply to my business" },
      { value: "encomenda_direta", label: "I want a done-for-you build (website / store / automation)" }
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
      { q: "Are prices shown on the page?", a: "No. Investment is tailored after a brief conversation or session based on format (online or in-person), support level, and scope." },
      { q: "Do I need an existing business to join?", a: "No. You can join to build practical skills for extra income/clients or to organize your own shop." },
      { q: "Is employment or profit guaranteed?", a: "No. Training focuses on practical skills and workflow organization; outcomes depend on individual practice and execution." },
      { q: "Which languages are supported?", a: "The site supports Portuguese, French, English, and Cabo Verdean Creole." }
    ],
    footerBrand: "CVBoy Academy • GDPR & Transparency",
    footerDisclaimer: "Practical training and build support with human review. No sensitive data collection or guaranteed income claims.",
    footerBookingLink: "Book a session",
    footerFormLink: "Go to form",
    footerReviewsLink: "Reviews",
    errRequired: "Please enter your name, goal, and accept the GDPR data policy.",
    errContact: "Please provide at least a WhatsApp/phone number or a valid email address.",
    okSent: "Request recorded! Check your contact and book a session on https://digitalizagencia.cvboyrecords.com/.",
    errSend: "Could not send right now. Message WhatsApp 0033751370352 or book on https://digitalizagencia.cvboyrecords.com/."
  },
  cv: {
    heroPill: "Formaçon prátiku • Site, Loja, IA & n8n • Online i Prizencial",
    heroTitle: "N'krê prende faze site, sistema i automason — ôu poi teknologia ta djuda bu negócio kria.",
    heroLead: "Pa ken ki krê faze extra dinhero ôu ganha sabedoria pa trabadja pa kliente, pa donu di loja ki krê organiza, i pa ken ki krê manda faze prontu.",
    heroNote: "Valor ta konxedu dipôs di konbersa ô sesson (ka ten tabela fixu na página). Foku na sabedoria prátiku — sen promete ganho fácil ôu trabadju garantidu.",
    ctaEnroll: "Inskreve / Pedi Info",
    ctaSession: "Marka Sesson",
    ctaWhatsapp: "WhatsApp: 0033751370352",
    waMessage: "Bô! N bén di CVBoy Academy i n krê konberça sobri formaçon, sesson ôu prujetu.",
    quickCardTitle: "Pamodi kumeça goci?",
    quickCardList: [
      "4 língua: Kriolu Kabuverdianu, Português, Francês i Inglês",
      "Aula online i prizencial na vários hora di dia",
      "Mprende pa ganha extra dinhero/kliente ôu pa bu própi loja",
      "Kontaktu dirétu na WhatsApp i marka sesson fácil"
    ],
    quickCardFooter: "Ten dúvida? Fala dirétu na WhatsApp 0033751370352 ôu marka sesson.",
    tracksTitle: "Três kaminhu klaru na mésmu página",
    tracksSub: "Skodje kel ki ta sirbi bu objetivu goci.",
    tracks: [
      { title: "Partikular i Extra Dinhero", text: "N'krê prende faze site, struturas di loja i fluxu prátiku pa faze extra dinhero ôu fortalece bu perfil." },
      { title: "Donu di Loja i Negósio", text: "N'krê prende faze site, atendimentu i organizaçon ta trabadja pa bu loja ku akompanhamentu." },
      { title: "N Krê Pa Nhos Faze", text: "Si bu preferi manda faze site, sistema ô automason prontu, marka sesson i pedi orçaméntu." }
    ],
    formatsTitle: "Formatu i hora ki ta encaxa ku bu rotina",
    formatsSub: "Jeitu fácil pa ken ki ta trabadja, studa ôu toma kónta di loja.",
    formats: [
      { title: "Online + Prizencial", text: "Participa online di kalker lugar ôu marka sesson prizençial hora ki da." },
      { title: "Tudu óra di dia", text: "Cidadi/manhã, tardi, noti dipôs di trabadju i fin-di-simana." }
    ],
    formTitle: "Inskrison, Sesson ô Orçaméntu",
    formSub: "Poi kes dadu principal. Bu pididu ta entra pa akompanhamentu ku revizon humanu.",
    rgpdTitle: "Política di Dadu & RGPD",
    rgpdText: "Nu ta pega sô dadu ki meste pa respóndi bu pididu (nómi, kontaktu, língua, perfil, formatu, óra i objetivu). Ka bu manda sénha, PIN ôu dadu di banku.",
    lblNome: "Nómi kompletu *",
    lblWhatsapp: "WhatsApp / Telefoni",
    lblEmail: "E-mail (Gmail, Outlook, Hotmail ôu di trabadju)",
    lblPerfil: "Objetivu / Perfil",
    lblModalidade: "Formatu",
    lblHorario: "Hora ki bu ta preferi",
    lblObjetivo: "Kuzê ki bu krê aprende ôu rezolve? *",
    lblRgpdCheck: "N ta aceta política di dadu (RGPD) pa uza es kontaktu pa respóndi sobri formaçon, sesson ôu orçaméntu. *",
    btnSubmit: "Manda pididu",
    profiles: [
      { value: "particular_renda_extra", label: "Partikular — n'krê prende faze site/sistema pa bendi ôu extra dinhero" },
      { value: "dono_loja_negocio", label: "Donu di loja / negóçio — uza na nha negóçio" },
      { value: "encomenda_direta", label: "N krê manda faze prontu (site / loja / automason)" }
    ],
    modalities: [
      { value: "online", label: "Online" },
      { value: "presencial", label: "Prizensial" },
      { value: "ambos", label: "Online ô Prizencial (fléksivel)" }
    ],
    schedules: [
      { value: "manha", label: "Sidadi / Manhã" },
      { value: "tarde", label: "Tardi" },
      { value: "noite_pos_laboral", label: "Noti / Dipôs di trabadju" },
      { value: "fim_de_semana", label: "Fin-di-simana" },
      { value: "flexivel", label: "Kalker óra" }
    ],
    reviewsTitle: "Avaliaçon di Alunus (Strélas)",
    reviewsSub: "Sô avaliason real ku revizon humanu antis di parce, pa ten konfiança verdadi.",
    reviewsEmptyNote: "Kes primeru avaliaçon revistu ta parse li dipôs di revizon humanu.",
    reviewFormTitle: "Dexa avaliaçon ku strélas",
    lblStars: "Bu avaliason (1 té 5 stréla) *",
    lblRevNome: "Nómi ô inicial (ex.: Antonio S. / M.T.) *",
    lblRevPerfil: "Perfil",
    lblRevModalidade: "Formatu",
    lblRevComentario: "Kuméntariu kurto sobri bu speriéncia *",
    lblRevRgpd: "N ta aceta política di dadu (RGPD) i revizon humanu antis di kalker publikaçon. *",
    btnReviewSubmit: "Manda avaliaçon",
    revErr: "Skodje strélas, poi nómi/inicial, kuméntariu i aceta RGPD.",
    revOk: "Avaliaçon mandadu pa revizon umanu (`pending_human_review`). Obrigadu!",
    revFail: "Ka da pa manda avaliason goci. Torna tenta dipôs.",
    faqTitle: "Perguntas Freqüente (FAQ)",
    faqs: [
      { q: "Preksu ta parse na pájina?", a: "Nau. Valor ta konchedu dipôs di konbersa ô sesson, sima formatu (online ô prizencial), akompanhamentu i objetivu." },
      { q: "N meste ten negósio dja pa n inskreve?", a: "Nau. Bu pode inskreve pa mprende faze sait i sistema pa extra dinhero/kliente ô pa bu própi loja." },
      { q: "Ta garanti trabadju ô lukru automátiku?", a: "Nau. Foku é sabedoria prátiku i organizason; rezultadu ta depende di prátika di kada alunu." },
      { q: "Na ki língua n pode akompanha?", a: "Página ten Kriolu Kabuverdianu, Português, Francês i Inglês." }
    ],
    footerBrand: "CVBoy Academy • RGPD & Transparéncia",
    footerDisclaimer: "Formaçon i apoiu na site, sistema i automason ku revizon humanu. Sen pega dadu sensível i sen promete ganho garantidu.",
    footerBookingLink: "Marka sesson",
    footerFormLink: "Bai pa inskriçon",
    footerReviewsLink: "Avaliaçon",
    errRequired: "Prenchi nómi, objectivu i aceta política RGPD.",
    errContact: "Poi pelumenus un WhatsApp/telefoni ôu un e-mail válidu pa nu pode respóndi.",
    okSent: "Pididu gravadu ku suséssu! Odja bu kontaktu i marka seson na https://digitalizagencia.cvboyrecords.com/.",
    errSend: "Ka da pa manda goci. Fala na WhatsApp 0033751370352 ô marka na https://digitalizagencia.cvboyrecords.com/."
  }
};

let currentLang = "pt";
let selectedStars = 5;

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

function updateWhatsappLinks(message) {
  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  document.getElementById("ctaWhatsapp").href = url;
  document.getElementById("footerWaLink").href = url;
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

function applyLanguage(lang) {
  currentLang = COPY[lang] ? lang : "pt";
  const t = COPY[currentLang];
  document.documentElement.lang = currentLang === "cv" ? "kea" : currentLang;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });

  document.getElementById("heroPill").textContent = t.heroPill;
  document.getElementById("heroTitle").textContent = t.heroTitle;
  document.getElementById("heroLead").textContent = t.heroLead;
  document.getElementById("heroNote").textContent = t.heroNote;
  document.getElementById("ctaEnroll").textContent = t.ctaEnroll;
  document.getElementById("ctaSession").textContent = t.ctaSession;
  document.getElementById("ctaSession").href = CONFIG.sessionBookingUrl;
  document.getElementById("ctaWhatsapp").textContent = t.ctaWhatsapp;
  updateWhatsappLinks(t.waMessage);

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
  document.getElementById("btnSubmit").textContent = t.btnSubmit;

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
  document.getElementById("btnReviewSubmit").textContent = t.btnReviewSubmit;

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
  document.getElementById("footerBookingLink").textContent = t.footerBookingLink;
  document.getElementById("footerFormLink").textContent = t.footerFormLink;
  document.getElementById("footerReviewsLink").textContent = t.footerReviewsLink;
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

const form = document.getElementById("academyForm");
const feedback = document.getElementById("formFeedback");

function showFeedback(el, type, msg) {
  el.className = `feedback ${type}`;
  el.textContent = msg;
}

function isValidEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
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
    origem_cta: "formulario_inscricao",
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
    applyLanguage(currentLang);
  } catch (err) {
    showFeedback(feedback, "err", t.errSend);
  }
});

const reviewForm = document.getElementById("reviewForm");
const reviewFeedback = document.getElementById("reviewFeedback");

reviewForm.addEventListener("submit", async (e) => {
  e.preventDefault();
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
  }
});

applyLanguage("pt");
