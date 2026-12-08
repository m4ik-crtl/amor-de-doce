# Amor de Doce — Landing Page B2B Liquid Glass (Demo Independente)

Demonstração comercial independente de redesign B2B com estética **Liquid Glass** para captação de parceiros revendedores da **Amor de Doce** (Piracaia, SP).

> **Identificação:** Este projeto é uma **Demo independente, não é o site oficial** da Amor de Doce Ltda (`https://amordedoce.com.br`). Configurado com `noindex, nofollow` e `robots.txt` bloqueado enquanto estiver como demo.

---

## O que inclui

- **Selo de Demo Independente** no topo e no rodapé, com link direto para `amordedoce.com.br`.
- **Constante única `WHATSAPP_NUMBER`** em `script.js` (`5511995498989` → `(11) 99549-8989`), atualizando automaticamente todos os links `wa.me`, botões e textos exibidos na página sem risco de `null` ou `undefined`.
- **Hero B2B + Faixa de 3 Benefícios para o Parceiro:**
  - Proposta oficial (*Menos aditivos, mais essência. Sem emulsificantes*), logo oficial transparente em alta definição e os 3 indicadores reais (`30+`, `12 sabores`, `+35g` confirmado no infográfico oficial) visíveis inteiros em mobile (`360px`/`390px`) e desktop.
  - Faixa logo abaixo do Hero destacando: **Freezer 220V com 4 grades e banner**, **12 sabores sem emulsificantes** e **Palito premiado**.
- **Catálogo dos 12 Sabores em Cards Liquid Glass** com filtro por categoria e ampliação em lightbox.
- **7 Diferenciais Reais + Kit Parceiro Interativo** (Freezer Metalfrio NF20 `220V`, `800 × 665 × 850 mm`, `4 grades` e `banner promocional`).
- **História (2017 → 2020 → 30+ parceiros)** e **Vitrine Instagram (`@amordedoce.s2`)**.
- **Parceiros sem duplicação:** mural oficial de logotipos + grade estática responsiva (`ul.partners-static-grid`) com os 27 parceiros nomeados, sem repetição de carrossel, e `alt` descritivo em 100% das imagens.
- **Formulário de Parceria (Netlify Forms + WhatsApp):**
  - 4 campos obrigatórios (`Nome`, `Estabelecimento`, `Cidade`, `WhatsApp`) e demais opcionais (`Segmento`, `Tomada 220V`, `Observações`).
  - Honeypot (`bot-field`), máscara e validação de telefone BR (DDD + 10/11 dígitos), mensagem de sucesso clara inline e botão **"Enviar pelo WhatsApp"** gerando mensagem estruturada com os dados preenchidos.
- **Mobile UX (`360px` e `390px`):** barra fixa inferior compacta (`60px`), oculta no Hero (só aparece após rolar além do Hero via `IntersectionObserver`), `padding-bottom` equivalente no `body` para nunca cobrir o rodapé e proteção CSS contra sobreposição de badges flutuantes da Netlify.
- **Acessibilidade & Performance (Lighthouse Mobile: 98 Performance / 100 Acessibilidade / 100 Best Practices):**
  - Contraste WCAG AA em textos e botões, foco visível (`:focus-visible`), `skip-link`, fontes `.woff2` locais auto-hospedadas com `<link rel="preload">`, imagens WebP com `width`/`height` explícitos e `loading="lazy"` abaixo da dobra (`CLS: 0`).
- **SEO & Metadados:** `lang="pt-BR"`, `title`, `description`, `canonical` e `og:url` padronizados para `https://amordedoce-demo.netlify.app/`, Open Graph completo, `favicon.png` oficial e `meta name="robots" content="noindex, nofollow"`.

---

## Slug na Netlify (`amordedoce-demo`)

O `canonical`, `og:url` e `og:image` já apontam para **`https://amordedoce-demo.netlify.app/`**.
Para renomear o site no painel da Netlify (caso esteja com outro slug):
1. Acesse **Site configuration → General → Site details → Change site name**.
2. Defina **`amordedoce-demo`** e salve.
