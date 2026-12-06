# CVBoy Academy — Sites, Lojas, IA & Automação n8n (`PT / FR / EN / CV`)

Landing page multilingue (`PT`, `FR`, `EN`, `CV`) com captura de leads (`https://brain.cvboyrecords.com/webhook/cvboy-academy-leads`), agendamento (`https://digitalizagencia.cvboyrecords.com/`), WhatsApp direto (`0033751370352`) e secção + formulário de avaliações com estrelas e revisão humana (`https://brain.cvboyrecords.com/webhook/cvboy-academy-reviews`).

## Estrutura
- `docs/PLANO-E-RGPD.md` — diretrizes, RGPD, revisão humana e estrutura das abas (`Leads` e `Avaliacoes`)
- `app/` — frontend multilingue (`index.html`, `styles.css`, `app.js`) pronto para Vercel (`academy.cvboyrecords.com`)
- `n8n/cvboy-academy-reviews-workflow.json` — fluxo `n8n` para validar avaliações com estrelas e gravar na aba `Avaliacoes` em `pending_human_review`
