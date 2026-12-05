// Cardápio fixo de cada dia da semana (segunda a sábado).
// Para trocar um prato, edite só este arquivo.
// Domingo o restaurante fica fechado; feriado tem cardápio montado no dia (ver js/config.js).
// Dias: 1 = segunda ... 6 = sábado (mesma numeração do JavaScript, onde 0 = domingo).

var CHURRASCO = {
  nome: "Churrasco",
  detalhe: "lombo de porco, coração, alcatra de boi, linguiça, tulipa de frango, medalhão de frango e contra coxa"
};

var CARDAPIO = {
  1: {
    nome: "Segunda-feira",
    principal: ["Arroz branco", "Angu", "Almeirão refogado", "Batata frita", "Couve refogada", "Farofa", "Feijão vermelho", "Frango com palmito", "Macarrão ao molho vermelho", "Lasanha à bolonhesa", "Purê de batata"],
    carnes: ["Frango à milanesa", "À parmegiana", "Contra coxa de frango", "Frango na chapa", "Porco na chapa"],
    salada: ["Alface", "Agrião", "Alface com presunto e cenoura ralados", "Abóbora cozida", "Abacaxi", "Beterraba cozida", "Cenoura cozida", "Chuchu cozido", "Ovo cozido", "Repolho roxo com cebola", "Salpicão", "Tomate", "Tomatinho cereja com azeitona", "Couve", "Repolho", "Abobrinha"]
  },
  2: {
    nome: "Terça-feira",
    principal: ["Arroz branco", "Angu", "Couve refogada", "Almeirão, repolho ou abobrinha", "Batata frita", "Farofa", "Feijão branco", "Feijão vermelho", "Macarrão vermelho", "Lasanha à bolonhesa", "Purê de batata", "Creme de milho com frango"],
    carnes: ["Carne de porco de panela com batata", "Almôndega", "À parmegiana", "Frango à milanesa", "Contra coxa de frango", "Frango na chapa", "Porco na chapa"],
    salada: ["Alface", "Tomate", "Agrião", "Salpicão", "Abacaxi", "Beterraba cozida", "Chuchu cozido", "Cenoura cozida", "Abóbora cozida", "Tomatinho cereja com azeitona"]
  },
  3: {
    nome: "Quarta-feira",
    principal: ["Arroz branco", "Arroz temperado com linguiça", "Angu", "Couve refogada", "Almeirão, repolho ou abobrinha", "Batata frita", "Farofa", "Feijão vermelho", "Macarrão vermelho", "Lasanha à bolonhesa", "Purê de batata", "Batata gratinada", "Vaca atolada"],
    carnes: ["Peixe", "À parmegiana", "Frango à milanesa", "Contra coxa de frango", "Frango na chapa", "Porco na chapa"],
    salada: ["Alface", "Tomate", "Agrião", "Salpicão", "Abacaxi", "Salada de maçã", "Beterraba cozida", "Espinafre com pimenta biquinho", "Chuchu cozido", "Cenoura cozida", "Abóbora cozida", "Tomatinho cereja com azeitona"]
  },
  4: {
    nome: "Quinta-feira",
    principal: ["Arroz branco", "Arroz com ervilha e bacon", "Angu com carne moída", "Couve refogada", "Almeirão, repolho ou abobrinha", "Batata frita", "Farofa de milho", "Feijão vermelho", "Macarrão vermelho", "Lasanha à bolonhesa", "Purê de batata", "Panqueca de carne moída"],
    carnes: ["À parmegiana", "Frango à milanesa", "Contra coxa de frango à milanesa", "Frango na chapa", "Porco na chapa", "Lombo com molho barbecue", "Estrogonofe"],
    salada: ["Alface", "Tomate", "Agrião", "Salpicão", "Abacaxi", "Beterraba cozida", "Chuchu cozido", "Cenoura cozida", "Abóbora cozida", "Tomatinho cereja com azeitona"]
  },
  5: {
    nome: "Sexta-feira",
    principal: ["Arroz branco", "Angu", "Couve refogada", "Batata frita", "Farofa", "Feijão vermelho", "Macarrão alho e óleo", "Lasanha à bolonhesa", "Purê de batata", "Nhoque"],
    carnes: ["Frango com quiabo", "À parmegiana", "Frango à milanesa", "Contra coxa de frango", CHURRASCO, "Peixe"],
    salada: ["Alface", "Tomate", "Agrião", "Salpicão", "Abacaxi", "Vinagrete", "Beterraba cozida", "Maionese", "Chuchu cozido", "Cenoura cozida", "Abóbora cozida", "Tomatinho cereja com azeitona"]
  },
  6: {
    nome: "Sábado",
    principal: ["Arroz branco", "Batata frita", "Farofa", "Feijão vermelho", "Macarrão vermelho", "Macarrão ao molho branco", "Lasanha à bolonhesa", "Canelone", "Purê de batata", "Torta de frango", "Batata recheada com frango"],
    carnes: ["À parmegiana", "Frango à milanesa", CHURRASCO, "Feijoada", "Estrogonofe", "Cupim ao molho madeira"],
    salada: ["Alface", "Tomate", "Salada marroquina", "Salada de morango com pêssego", "Salpicão", "Abacaxi", "Vinagrete", "Beterraba cozida", "Maionese", "Chuchu cozido", "Cenoura cozida", "Abóbora cozida", "Tomatinho cereja com azeitona"]
  }
};

if (typeof module !== "undefined") module.exports = { CARDAPIO: CARDAPIO };
