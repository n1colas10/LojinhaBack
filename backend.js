import express from 'express'

const app = express()

app.use(express.json())

const produtos = [
  {
    "id": 1,
    "nome": "Fusca rosa",
    "valor": 10,
    "categoria": "Automóvel",
    "estoque": 12,
    "imagem": "./img/fusca-rosa.png"
  },
  {
    "id": 2,
    "nome": "Cavalo de pau",
    "valor": 20,
    "categoria": "Animal",
    "estoque": 35,
    "imagem": "./img/cavalo-de-pau.png"
  },
  {
    "id": 3,
    "nome": "Dinossauro",
    "valor": 59,
    "categoria": "Animal",
    "estoque": 5,
    "imagem": "./img/dinossauro.png"
  },
  {
    "id": 4,
    "nome": "Soldadinhos de chumbo",
    "valor": 34.5,
    "categoria": "Bonecos",
    "estoque": 17,
    "imagem": "./img/soldadinhos.png"
  },
  {
    "id": 5,
    "nome": "Trator de brinquedo",
    "valor": 67,
    "categoria": "Automóveis",
    "estoque": 34,
    "imagem": "./img/tratorzinho.png"
  },
  {
    "id": 6,
    "nome": "Balanço de bonecas",
    "valor": 100,
    "categoria": "Bonecos",
    "estoque": 0,
    "imagem": "./img/balanco-de-boneca.png"
  },
  {
    "id": 7,
    "nome": "Kit de Construção",
    "valor": 49.9,
    "categoria": "Equipamentos",
    "estoque": 3,
    "imagem": "./img/kit-construcao.png"
  },
  {
    "id": 8,
    "nome": "Velocípede",
    "valor": 119.99,
    "categoria": "Automóvel",
    "estoque": 23,
    "imagem": "./img/velocipede.png"
  },
  {
    "id": 9,
    "nome": "Pinóquio",
    "valor": 17,
    "categoria": "Bonecos",
    "estoque": 88,
    "imagem": "./img/pinoquio.png"
  },
  {
    "id": 10,
    "nome": "Carrossel",
    "valor": 70,
    "categoria": "Miniatura",
    "estoque": 5,
    "imagem": "./img/carrossel.png"
  }
]

const carrinho = [
  {
    "nome": "Cavalo de pau",
    "valor": 20,
    "categoria": "Animal",
    "estoque": 35,
    "imagem": "./img/cavalo-de-pau.png",
    "id": "1",
    "quantidade": 3
  },
  {
    "nome": "Velocípede",
    "valor": 119.99,
    "categoria": "Automóvel",
    "estoque": 23,
    "imagem": "./img/velocipede.png",
    "id": "2",
    "quantidade": 3
  },
  {
    "nome": "Pinóquio",
    "valor": 17,
    "categoria": "Bonecos",
    "estoque": 88,
    "imagem": "./img/pinoquio.png",
    "id": "3",
    "quantidade": 2
  }
]

app.get("/", (req, res) => {
  return (`<h1>Olá Bom dia</h1>`)
})

app.get("/produtos", (req, res) => {
    return res.json(produtos)
})

app.get("/carrinho", (req, res) => {
    return carrinho
})

app.post("/carrinho", (req, res) => {
    const dados = req.body; 
    carrinho.push(dados);
    return res.json({message: "Produto adicionado"})
})

app.delete("/carrinho/:id", (req, res) => {
    const {id} = req.params;
    const index = carrinho.findIndex(item => item.id === id);
    carrinho.splice(index, 1);
    return res.json({message: "Produto removido"})
})

app.put("/carrinho/:id", (req, res) => {
    const {id} = req.params;
    const dados = req.body
    const produto = carrinho.find(item => item.id === id);
    produto = dados
    return res.json({message: "Produto alterado"})
})

app.listen(3000, () => {
    console.log("servidor iniciado")
})