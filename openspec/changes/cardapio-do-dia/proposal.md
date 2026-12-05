Issue: https://github.com/HugoPinton/site-restaurante/issues/1

## Why
Hoje o cardápio do restaurante só existe em stories do Instagram, um por dia, e o cliente precisa passar vários para achar o de hoje. A primeira página do site mostra direto o cardápio do dia, no celular, e é a base onde o pedido de quentinha (SR3) vai entrar.

## What Changes
- Página única (`index.html`) com cabeçalho de nome de exemplo, cores no tom do restaurante e rodapé com aviso de demonstração.
- Cardápio do dia em três grupos (Principal, Carnes, Salada), escolhido pelo dia da semana no fuso de Brasília.
- Abas para ver o cardápio dos outros dias (segunda a sábado).
- Domingo: aviso de fechado e o cardápio de segunda. Feriado: aviso de cardápio montado no dia.
- Aviso "pode faltar alguma opção no dia".
- Dados do restaurante (pratos, nome, feriados) em arquivos separados, fáceis de trocar pelos reais.

## Capabilities

### New Capabilities
- `cardapio-do-dia`: mostrar ao cliente o cardápio certo para o dia de hoje e permitir ver os outros dias.

### Modified Capabilities
(nenhuma)

## Impact
- Arquivos novos: `index.html`, `css/`, `js/` (dados e lógica), `tests/` (testes em `node --test`).
- Sem dependências instaladas e sem servidor. Nenhum dado real do restaurante no repositório.
- Fora desta change: pedido de quentinha (SR3), horários, preços e mapa (SR4), fotos (SR5), publicação (SR6).
