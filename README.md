# Amor de Doce — Proposta de Redesign B2B (Demo Independente)

Proposta comercial independente de landing page B2B para captação de parceiros revendedores da fábrica de picolés artesanais **Amor de Doce** (Piracaia, SP).

> **Aviso importante:** Este projeto é uma **demonstração independente para apresentação comercial** e **não é o site oficial** da Amor de Doce Ltda (`https://amordedoce.com.br`). Enquanto estiver como demo, `robots.txt` e `<meta name="robots" content="noindex, nofollow">` impedem a indexação no Google para não concorrer com o site oficial.

---

## O que foi melhorado em relação ao site atual

1. **Posicionamento B2B imediato no Hero:** proposta de valor objetiva logo na primeira dobra (picolé artesanal sem emulsificantes, desde Piracaia, +30 parceiros, 12 sabores e +35g em média) com CTAs diretos para **Quero ser parceiro** e **WhatsApp**.
2. **Os 12 sabores visíveis em cards com filtro:** no site atual os sabores ficam escondidos em carrossel; aqui os 12 sabores reais aparecem em grid responsivo com foto oficial, composição verbatim e zoom em lightbox.
3. **7 diferenciais comerciais em destaque:** todos os argumentos reais do infográfico da fábrica (palito premiado, sem injeção de ar, sem emulsificante, embalagem transparente, chocolate nobre, +35g de peso médio e margem para o parceiro) em texto legível e indexável.
4. **Kit Parceiro interativo:** visualizações separadas do **Freezer Metalfrio NF20 220V**, **4 grades internas** e **banner promocional**, com dimensões técnicas claras (`800 × 665 × 850 mm · 220V`).
5. **Vitrine Instagram (`@amordedoce.s2`):** destaque dedicado para as fotos oficiais no formato Instagram (`4:5`), link direto para o perfil e demonstração de como o `@amordedoce.s2` impresso no freezer e no banner fortalece o ponto de venda.
6. **Prova social clara dos 30+ parceiros:** faixa contínua com nomes reais exibidos no mural oficial + imagem completa do mural de logotipos com ampliação.
7. **Captação sem fricção (web e mobile):** formulário curto pronto para **Netlify Forms** + botão que monta a mensagem pronta no **WhatsApp oficial `(11) 99549-8989`**, além de barra fixa no mobile.

---

## Integridade dos dados (Real vs. Placeholder)

### Dados 100% reais extraídos de `amordedoce.com.br`
- Marca e origem: **Amor de Doce Ltda**, **Piracaia, SP** (`Piracaia e região`).
- História: início em **2017** com **pães de mel artesanais**; expansão em **2020** com **picolés artesanais**; **mais de 30 parceiros comerciais**.
- Todos os **12 sabores** e suas descrições reais (Caramelo, Choconilha, Chocolove, FerreroLove, Chocomaltine, NinhoNut, Chocomenta, Café, Coco Trufado, Pistache, Morango Trufado, CookieLove).
- **7 diferenciais** reais do produto e palito premiado (*"Parabéns, você ganhou outro picolé s2"*).
- **Kit Parceiro:** Freezer Metalfrio NF20 **220V**, **800 mm × 665 mm × 850 mm**, **4 grades internas** e **banner promocional**.
- Canais oficiais: WhatsApp **(11) 99549-8989** (`wa.me/5511995498989`), Instagram **`@amordedoce.s2`** e Facebook **`/amordedoce.s2`**.
- Todas as fotos em `assets/img/` são imagens reais otimizadas em WebP diretamente do site oficial.

### Placeholders sinalizados para confirmar na venda do projeto
Nenhum preço, condição comercial, e-mail, endereço ou depoimento foi inventado. Antes de publicar como site oficial, basta preencher os pontos marcados entre colchetes no `index.html`:
- Regras de comodato do freezer, pedido mínimo, frequência de reposição e tabela de atacado/margem sugerida.
- Cidades ou raio em km atendidos além de Piracaia.
- Número atualizado de seguidores e integração opcional de feed/Reels dinâmico do `@amordedoce.s2`.
- 2 a 3 depoimentos reais autorizados por parceiros.
- E-mail comercial, endereço completo da fábrica e horário de atendimento.

---

## Como subir para GitHub + Netlify

Projeto 100% estático (HTML + CSS + JS puro, zero dependências de build):

```bash
cd sites-comerciais/amor-de-doce
git init
git add .
git commit -m "feat: demo landing page B2B Amor de Doce"
# Conecte ao seu repositório no GitHub e faça push:
# git remote add origin https://github.com/SEU-USUARIO/amor-de-doce-demo.git
# git push -u origin main
```

### Deploy na Netlify
1. No painel da Netlify, clique em **Add new site → Import an existing project** e selecione o repositório.
2. **Build command:** deixe em branco.
3. **Publish directory:** `.` (já configurado em `netlify.toml`).
4. O formulário `#partner-form` (`name="interesse-parceiro"`) será detectado automaticamente pelo **Netlify Forms** com redirecionamento para `/obrigado`.

### Checklist ao virar o site oficial da Amor de Doce
- Remover a barra superior `.demo-bar` e o aviso de demonstração no rodapé.
- Substituir os placeholders entre colchetes pelos dados comerciais aprovados.
- Trocar `<meta name="robots" content="noindex, nofollow">` por `index, follow` e liberar o `robots.txt`.
- Configurar o domínio `amordedoce.com.br` na Netlify.
