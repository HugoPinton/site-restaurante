# Plano da versão 1 — site do restaurante

Data: 2026-11-26 · Quadro: [.claude/quadro.md](../.claude/quadro.md) (cartões SR1 a SR6)

## Resumo
Site de uma página só para um restaurante pequeno de comida caseira (nome de exemplo por enquanto), numa cidade de ~30 mil habitantes. Almoço caseiro durante a semana e churrasco na sexta e no sábado. A pessoa abre o site no celular, vê o cardápio, o horário e o endereço, e faz o pedido pelo WhatsApp. Publicado de graça no GitHub Pages.

## Decisões da pessoa (Hugo)
- Objetivo: aprender. Cliente imaginado: restaurante pequeno da cidade (depois, uma barbearia com a mesma base).
- Comida: caseira (prato feito, marmitex) + churrasco na sexta e no sábado.
- Visual: acolhedor (cores quentes: laranja, vermelho, creme).
- Endereço: gratuito (`hugopinton.github.io/site-restaurante`). Domínio próprio fica para depois.
- Repositório: público no GitHub (conta HugoPinton).

## Informações do restaurante (Hugo, 2026-12-03)
- Self-service no local e entrega de quentinhas prontas.
- Não abre no domingo.
- **A confirmar com o dono:** churrasco na sexta e no sábado (o Hugo acha que sim), cardápio fixo ou variável, pratos, preços (por quilo ou por pessoa; tamanhos da quentinha), taxa, área e horário de entrega, horário de abertura, endereço, WhatsApp e permissão para usar nome e fotos.
- Onde este plano fala em prato feito, marmitex ou churrasco na sexta e no sábado, vale o que está aqui.

## Decisões técnicas (e por quê)
- **HTML + CSS + JavaScript puro, sem framework e sem instalação.** É o jeito mais simples de aprender e o GitHub Pages publica direto.
- **Cardápio num arquivo de dados (`js/cardapio.js`)**, separado do HTML, para trocar pratos e preços sem mexer no layout. Arquivo `.js` (não `.json`) para abrir o site com dois cliques, sem servidor.
- **Celular primeiro:** desenhado para 390 px e ampliado até 1280 px.
- **WhatsApp por link `https://wa.me/<número>?text=<mensagem>`**, sem sistema de pedidos. Número de exemplo até ter um real.
- **Mapa do Google incorporado (iframe)**, sem chave de API.

## Pacotes (um cartão cada, nesta ordem)
| Cartão | O que entrega | Pronto quando |
|---|---|---|
| SR1 Página base | `index.html`, `css/estilo.css`, cabeçalho com nome e chamada, rodapé, cores do tema | abre no navegador, sem rolagem lateral em 390 e 1280 px, contraste AA |
| SR2 Cardápio | seção "Cardápio" com pratos do dia e "Churrasco (sex e sáb)", lida de `js/cardapio.js` | trocar um preço no arquivo muda o site; dias do churrasco aparecem claros |
| SR3 Pedir pelo WhatsApp | botão fixo que abre o WhatsApp com mensagem pronta | clique abre `wa.me` com o texto certo no celular e no computador |
| SR4 Horário e endereço | dias e horários, endereço, mapa | mapa carrega; horário de fim de semana com churrasco destacado |
| SR5 Fotos | galeria simples, imagens leves (WebP, < 200 KB cada) | página inteira < 1 MB; fotos com texto alternativo |
| SR6 Publicar | GitHub Pages ligado no repositório | site abre no endereço público |

SR2, SR3 e SR4 mexem em seções diferentes, mas no mesmo `index.html`: vão um de cada vez. Para aprender, a ordem acima é boa.

## Riscos
- **Privacidade:** nenhum dado pessoal é guardado; o pedido vai direto para o WhatsApp do restaurante.
- **Fotos de terceiros:** usar só fotos próprias ou de bancos gratuitos com licença livre (Unsplash, Pexels).
- **Número de WhatsApp real:** só entra quando o restaurante concordar.

## Testes
Site estático: a conferência é no navegador (prints em 390 e 1280 px), validação do HTML (validator.w3.org) e Lighthouse (acessibilidade e desempenho ≥ 90).

## Fora da v1
Pedido online com pagamento, painel para o dono editar o cardápio, domínio próprio, site da barbearia.
