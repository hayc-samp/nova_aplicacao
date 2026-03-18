// Importa módulos necessários
const express = require("express"); 
const morgan = require("morgan");   
const app = express();              
const porta = 3000;            
app.use(morgan("dev"));

// Configurações de views
app.set("views", "./views");
app.set("view engine", "ejs");

// Configuração de arquivos estáticos 
app.use(express.static("./public"));

// ------------------- DADOS DO ESTOQUE -------------------
// Exemplo simples de estoque de produtos
const estoque = [
  { id: 1, nome: "sandalia melissa", quantidade: 10, preco: 29.99 },
  { id: 2, nome: "tenis vans", quantidade: 5, preco: 99.99 },
  { id: 3, nome: "new balance", quantidade: 3, preco: 199.99 },
];

// ------------------- ROTAS -------------------
// Rota raiz 
app.get("/", (req, res) => {
  res.send("Bem-vindo à loja virtual! Use/estoque para ver os produtos.");
});

// Rota para listar o estoque completo
app.get("/estoque", (req, res) => {
  res.json(estoque); // retorna o estoque em formato JSON
});

// Rota para ver um produto específico pelo ID
app.get("/estoque/:id", (req, res) => {
  const id = parseInt(req.params.id); // pega o ID da URL
  const produto = estoque.find((p) => p.id === id); // procura no estoque

  if (produto) {
    res.json(produto);
  } else {
    res.status(404).send("Produto não encontrado!");
  }
});

// Rota de contato (exemplo)
app.get("/contato", (req, res) => {
  res.send("Entre em contato conosco pelo email: contato@loja.com");
});

// Rota sobre a loja
app.get("/sobre", (req, res) => {
  res.send("Somos uma loja de roupas e acessórios com atendimento online.");
});

// Middleware para páginas não encontradas (404)
app.use((req, res) => {
  res.status(404).send("Página não encontrada!");
});

// ------------------- INICIAR SERVIDOR -------------------
app.listen(porta, () => {
  console.log("Servidor rodando");
  console.log("Endereço: http://localhost:" + porta);
});