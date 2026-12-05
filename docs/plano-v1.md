# Plano da versão 1 — site do restaurante

Data: 2026-11-26 · Revisto em 2026-12-04 · Quadro: [.claude/quadro.md](../.claude/quadro.md)

## Resumo
Site de demonstração para um restaurante real de comida caseira (self-service e quentinhas), numa cidade de ~30 mil habitantes. Por enquanto usa **nome, logo e telefone de exemplo**, nas cores do restaurante. Se o dono gostar, trocamos pelos dados reais.

O cliente abre um link, vê o **cardápio de hoje**, monta a quentinha (ou pede "a da casa") e envia o pedido pronto pelo WhatsApp, com o total calculado. Na etapa 2, o dono ganha um painel para marcar o que acabou no dia.

## Decisões da pessoa (Hugo)
- Objetivo: aprender, fazendo algo real para o restaurante de um amigo.
- Visual: acolhedor, **no mesmo tom de cor do restaurante** (vermelho, branco, preto, fundo claro de madeira). Nome e logo próprios até o dono aprovar.
- Nada que identifique o restaurante no repositório (é público): sem nome, logo, fotos, telefone ou endereço reais.
- Endereço do site: gratuito (GitHub Pages). Repositório público na conta HugoPinton.
- Sem Python: HTML, CSS e JavaScript.

## Informações do restaurante (confirmadas, 2026-12-04)
- **Cardápio fixo por dia da semana**, de segunda a sábado, em três grupos: Principal, Carnes e Salada. Aviso: "pode faltar alguma opção no dia". Os pratos estão em `js/cardapio.js` (a criar).
- **Churrasco na sexta e no sábado** (lombo de porco, coração, alcatra, linguiça, tulipa, medalhão de frango, contra coxa).
- **Domingo fechado. Feriado abre**, com cardápio montado no dia.
- Horário: abre às 7h e fecha às 15h; almoço das 9h30 às 14h30; **pedido de entrega até as 14h**.
- **Quentinha** (um tamanho, de alumínio): R$ 21; **R$ 26 se a carne for de boi**. O cliente escolhe os itens; a salada vai junto. Vem 1 carne; **cada carne a mais custa R$ 6**.
- Entrega: **R$ 5** para qualquer bairro da cidade. Também dá para retirar.
- Pagamento: cartão, dinheiro e Pix. Tem refrigerante.
- **Self-service:** de segunda a quarta, R$ 22 o prato com 1 carne; de quinta a sábado e em feriados, **R$ 56,90 o quilo**.

### A confirmar (perguntas enviadas em 2026-12-04)
1. Quais carnes contam como "de boi" (decide R$ 21 ou R$ 26).
2. Carne extra de boi também custa R$ 6?
3. Refrigerantes e preços.
4. Número do endereço.
5. Permissão para usar nome, logo e fotos, e se o dono usaria um painel (só depois que eles virem a demonstração).

## Decisões técnicas (e por quê)
- **HTML + CSS + JavaScript puro, sem framework e sem instalação.** É o jeito mais simples de aprender, e o GitHub Pages publica direto.
- **Tudo que é do restaurante fica num lugar só:** `js/cardapio.js` (pratos por dia, carnes de boi) e `js/config.js` (nome, telefone, preços, horários, feriados). Trocar o exemplo pelo real é mexer só nesses arquivos. Arquivos `.js` (não `.json`) para abrir o site com dois cliques, sem servidor.
- **O dia de hoje vem do relógio do aparelho**, no fuso de Brasília. Feriados nacionais numa lista em `config.js`.
- **Celular primeiro:** desenhado para 390 px e ampliado até 1280 px.
- **Pedido por link `https://wa.me/<número>?text=<mensagem>`**, sem sistema de pedidos e sem guardar dados do cliente. Número de exemplo até a aprovação.
- **Painel do dono (etapa 2):** precisa de login e banco de dados; a ideia é um serviço pronto com plano gratuito (Firebase). Decide-se depois que o dono vir a demonstração.

## Cartões (nesta ordem)
| Cartão | O que entrega | Pronto quando |
|---|---|---|
| SR1 Página com o cardápio do dia | página base (nome de exemplo, cores, rodapé) e cardápio de hoje, com abas para os outros dias; domingo fechado; feriado com aviso | abre no cardápio do dia certo; trocar um prato em `cardapio.js` muda o site; sem rolagem lateral em 390 e 1280 px; contraste AA |
| SR3 Montar quentinha e pedir pelo WhatsApp | escolher itens ou "a da casa", quantidade, entrega ou retirada, pagamento (troco), total; mensagem pronta no WhatsApp; entrega encerra às 14h | total certo em todos os casos de preço; mensagem legível; depois das 14h só retirada |
| SR4 Horário, preços e endereço | horários, preço do self-service do dia, endereço e mapa | preço muda conforme o dia; mapa carrega |
| SR5 Fotos | fotos leves dos pratos (bancos gratuitos até ter as do restaurante) | página inteira < 1 MB; fotos com texto alternativo |
| SR6 Publicar | GitHub Pages ligado | site abre no endereço público |
| SR7 Painel do dono (etapa 2) | dono entra com senha e marca o que acabou; volta sozinho no dia seguinte | só depois que o dono aprovar a ideia |

Todos mexem na mesma página: vão um de cada vez.

## Riscos
- **Privacidade:** o site não guarda dados do cliente; nome e endereço vão só na mensagem do WhatsApp.
- **Pedido de teste chegando ao restaurante:** número de exemplo até a aprovação.
- **Marca de terceiros:** sem nome, logo ou fotos do restaurante até a autorização.
- **Pedido não é confirmação:** o site avisa que o pedido vale quando o restaurante responder.

## Testes
Lógica (dia de hoje, preço, mensagem) com testes automáticos em Node (`node --test`), sem instalar nada. Visual conferido no navegador (prints em 390 e 1280 px) e Lighthouse (acessibilidade e desempenho ≥ 90).

## Fora da v1
Pagamento online, cadastro de clientes, domínio próprio, site da barbearia.
