# Amor de Doce — Redesign B2B Artesanal Creme & Chocolate (Demo Independente)

Demonstração comercial independente de landing page B2B para captação de novos parceiros revendedores da fábrica de picolés artesanais **Amor de Doce** (Piracaia/SP).

> **Identificação:** `DEMO INDEPENDENTE · não é o site oficial da Amor de Doce Ltda.` (com link direto para `https://amordedoce.com.br` na faixa fixa superior e no rodapé). Configurado com `noindex, nofollow` e `robots.txt` bloqueado enquanto for demonstração.

---

## Direção Visual & Arquitetura

- **Paleta Artesanal Quente (WCAG AA):** base creme/baunilha (`#FBF4E8`) e superfícies areia/bege (`#F3E6D0`) integradas ao tom bege original das fotos dos picolés; blocos de destaque em chocolate escuro (`#2A1710` / `#4A2A1C`) para o **Kit Parceiro** e **CTA Final**; carmim oficial do logo (`#C8102E`) restrito ao CTA primário e acentos editoriais; verde restrito aos botões de WhatsApp.
- **Liquid Glass Sutil (restrito a 4 elementos):**
  1. Navegação flutuante + sheet mobile
  2. Barra fixa inferior no mobile (só aparece após rolar além do Hero)
  3. Chips de filtro dos 12 sabores
  4. Painel de indicadores no Hero (`30+` parceiros / `12 sabores` / `+35g`)
  - Inclui fallback sólido automático (`@supports` e `prefers-reduced-transparency: reduce`).
- **Tipografia Fluida Local (`.woff2` + `preload`):** títulos em **Fraunces** (`clamp()`, itálico em apenas 1 palavra por título) e corpo em **Plus Jakarta Sans** (`16–18px`, `line-height: 1.5`, máx. `65ch`).
- **Hero Editorial:** leque de picolés recortado (`picoles-leque-cutout.webp` + `srcset` mobile `580w`) flutuando suavemente sobre o creme sem moldura; logo oficial presente apenas no header.
- **Sabores Responsivos:** carrossel horizontal com `scroll-snap` no mobile (`360px`/`390px`) e grade de 4 colunas no desktop (`1440px`), com modal acessível ao tocar.
- **28 Logos Reais de Parceiros:** grade estática responsiva (`assets/img/parceiros/parceiro-01.webp` a `parceiro-28.webp`) em escala de cinza que ganha cor original no hover.
- **Formulário Rotulado como Demo:** sem coleta real (`data-netlify` removido), botão `"Enviar (demo)"`, aviso explícito *"Esta é uma demonstração; os dados não são enviados à Amor de Doce"*, validação de 4 campos obrigatórios + máscara/validação de telefone BR e opção real de abrir mensagem preenchida no WhatsApp via constante única `WHATSAPP_NUMBER` em `script.js`.
- **Lighthouse Mobile:** **Performance: `95`** · **Accessibility: `100`** · **Best Practices: `100`** (`CLS: 0`).
