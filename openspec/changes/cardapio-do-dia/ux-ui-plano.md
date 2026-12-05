# Plano visual (ux-ui) — SR1 cardápio do dia

Data: 2026-12-04. Base: stories do restaurante (fundo de tábuas claras, dia em cursiva vermelha, grupos em sans preta itálica).

## Estado
- Plano pronto. **Falta o Hugo escolher as 4 decisões de gosto** (abaixo). Perguntas feitas em 2026-12-04, sem resposta (foi dormir).
- Depois: escrever specs, design.md e tasks.md; validar e publicar a change; construir.

## Decisões de gosto (pendentes)
1. **Topo:** (A, recomendada) fundo creme com nome em cursiva vermelha · (B) faixa vermelha com nome branco.
2. **Ordem dos grupos:** (A, recomendada) Carnes, Principal, Salada · (B) Principal, Carnes, Salada (igual ao story).
3. **Nome de exemplo:** (A, recomendada) "Tempero da Vó Lurdes" · (B) "Cantinho Caseiro" · (C) "Panela de Barro".
4. **Listas:** (A, recomendada) 2 colunas dentro de cartão · (B) etiquetas (chips).

## Layout
- **390 px:** margem 16. Cabeçalho (rola junto) → abas Seg..Sáb fixas no topo (`position: sticky`, 52 px de altura, "hoje" escrito sob a aba) → título do dia (cursiva 40 px) + data + faixa "Pode faltar alguma opção no dia." → 3 cartões empilhados, listas em `column-count: 2` (1 coluna abaixo de 340 px) → rodapé "Site de demonstração...".
- **768–1023 px:** 2 colunas (Carnes e Principal à esquerda, Salada à direita).
- **≥ 1024 px:** container 1120 px, 3 cartões lado a lado (grid, `align-items: start`), itens em 1 coluna.
- Churrasco (sex/sáb): sub-bloco dentro de Carnes, h4 "Churrasco", 7 cortes como `li` em 2 colunas.
- Reserva SR3: classe `.tem-barra` no body dá `padding-bottom: 96px` (barra fixa de 64 px + safe-area); no computador, grid 8/4 com painel "Sua quentinha".

## Tokens
| token | valor |
|---|---|
| --cor-fundo | #FBF5EC (listras `repeating-linear-gradient` 64 px com --cor-madeira, só no fundo) |
| --cor-madeira | #F3E9DA |
| --cor-cartao | #FFFFFF |
| --cor-texto | #1F1A17 |
| --cor-texto-suave | #5E544B |
| --cor-marca | #C1272D |
| --cor-marca-forte | #A3201F |
| --cor-borda | #8A7A66 |
| --cor-aviso-fundo / -texto | #FFF3CD / #7A5A00 |
| --cor-whats | #1A7F44, texto branco |

- Fontes: Dancing Script 700 (só nome e dia, ≥ 28 px; fallback "Brush Script MT", cursive); Montserrat 400/400i/700/800 (fallback system-ui). Google Fonts com `display=swap`.
- Escala celular: nome 32, dia 40, grupo 20, item 17 (lh 1,45), aviso 15, rodapé 14. ≥ 1024: 44 / 56 / 22 / 18. Em rem.
- Espaço base 4 (4, 8, 12, 16, 24, 32, 48). Raio: cartão 12, aba 10, aviso 8, botão 12. Sombra só no cartão: `0 1px 2px rgba(31,26,23,.08)`.

## Estados
- Aba: inativa (borda 1 px --cor-borda), ativa (fundo --cor-marca, texto branco, `aria-selected`), hover (--cor-madeira), foco (contorno 3 px --cor-texto, offset 2). Rótulo "Seg" no celular, "Segunda" ≥ 768.
- Domingo: aviso amarelo "Hoje é domingo e estamos fechados. Abrimos amanhã: veja o cardápio de segunda."; aba Seg ativa com "amanhã".
- Feriado (lista no config.js): aviso "Hoje é feriado (<nome>). Abrimos, mas o cardápio é montado no dia. Consulte pelo WhatsApp." + botão verde 48 px; cartões não aparecem; outras abas normais.
- Grupo vazio: "Sem opções cadastradas para este dia." Dia sem cadastro: "O cardápio deste dia ainda não foi cadastrado." `noscript`: "Ative o JavaScript para ver o cardápio do dia."
- Transição de cor 150 ms nas abas, desligada com `prefers-reduced-motion`.

## Acessibilidade
- `lang="pt-BR"`; header/main/footer; h1 nome, h2 dia ("Cardápio de" oculto), h3 grupos, h4 Churrasco.
- Padrão ARIA Tabs: tablist com `aria-label="Dia da semana"`, tabindex móvel, setas/Home/End ativam na hora, painel com `tabindex="0"`.
- Ordem do DOM = ordem visual (sem `order` no CSS). Alvos ≥ 44x44. Nada só por cor.

## Critérios de aceite
1. Sem rolagem lateral em 320, 360, 390, 768, 1024, 1280 px.
2. Cada dia seg–sáb abre na aba certa (fuso America/Sao_Paulo), com "hoje" e h2 correto.
3. Domingo: aviso de fechado, aba Seg ativa com "amanhã", lista de segunda.
4. Feriado: aviso + botão WhatsApp ≥ 48 px; sem cartões; outras abas normais.
5. Churrasco só sex/sáb, 7 `li`.
6. 390 px: listas em 2 colunas; 1280 px: 3 cartões no mesmo topo (±2 px).
7. Abas ≥ 44x44 em 320, 390, 1280.
8. Abas continuam no topo ao rolar até a Salada (390 px).
9. Teclado: Tab, setas, Home/End, foco visível.
10. Contraste AA; Lighthouse acessibilidade ≥ 90.
11. Linha ≤ ~75 caracteres; títulos sem px fixo.
12. Aviso "pode faltar" em todo dia aberto; rodapé em todas as larguras.
13. Trocar prato no cardapio.js muda o site; abre por file://; sem internet, fontes caem no fallback.
14. Um h1 só, títulos sem pular nível.
