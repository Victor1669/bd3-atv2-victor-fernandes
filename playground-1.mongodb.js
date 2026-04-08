const collection = "bd3-nosql-atv7";
const database = "BD3-NoSQL-Produtos";

use(database);

/* CRIAR BANCO DE DADOS */
db.createCollection(collection);

/* INSERÇÃO DE DADOS */
const dados = [
  {
    cod_produto: 1,
    nome_produto: "Teclado Mecânico RGB",
    desc_produto: "Teclado gamer com iluminação RGB e switches azuis.",
    valor: 349.9,
  },
  {
    cod_produto: 2,
    nome_produto: "Mouse Sem Fio Ergonômico",
    desc_produto: "Mouse com design ergonômico e conexão via Bluetooth.",
    valor: 129.99,
  },
  {
    cod_produto: 3,
    nome_produto: "Monitor 24 Polegadas Full HD",
    desc_produto: "Monitor LED com resolução Full HD e entrada HDMI.",
    valor: 899.0,
  },
  {
    cod_produto: 4,
    nome_produto: "Headset Gamer Surround",
    desc_produto: "Fone de ouvido com som surround 7.1 e microfone.",
    valor: 259.5,
  },
  {
    cod_produto: 5,
    nome_produto: "Cadeira Gamer Reclinável",
    desc_produto: "Cadeira confortável com ajuste de altura e inclinação.",
    valor: 999.9,
  },
  {
    cod_produto: 6,
    nome_produto: "SSD 1TB NVMe",
    desc_produto: "Armazenamento de alta velocidade para computadores.",
    valor: 579.0,
  },
  {
    cod_produto: 7,
    nome_produto: "Smartwatch Fitness",
    desc_produto:
      "Relógio inteligente com monitoramento de atividades físicas.",
    valor: 199.99,
  },
  {
    cod_produto: 8,
    nome_produto: "Caixa de Som Bluetooth",
    desc_produto: "Caixa portátil com som potente e bateria de longa duração.",
    valor: 149.9,
  },
  {
    cod_produto: 9,
    nome_produto: "Webcam Full HD",
    desc_produto: "Câmera para streaming e videoconferência em alta definição.",
    valor: 219.0,
  },
  {
    cod_produto: 10,
    nome_produto: "Notebook Intermediário",
    desc_produto: "Notebook com bom desempenho para trabalho e estudos.",
    valor: 899.99,
  },
];

//db[collection].insertMany(dados);

/* MAIOR QUE 700 REAIS */
db[collection].find({ valor: { $gt: 700 } });

/* MENOR QUE 450 REAIS */
db[collection].find({ valor: { $lt: 450 } });

/* FAIXA: 500 - 950 REAIS */
db[collection].find({
  $and: [{ valor: { $lte: 950 } }, { valor: { $gte: 500 } }],
});
