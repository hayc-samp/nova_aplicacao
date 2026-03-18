const db = require("../db/estoquebd");

class Estoque {
  //Read
  static async readAllProdutos() {
    console.log("tarefas.model.js", "readAllTarefas()");
    const query = "select DATE_FORMAT(data, '%d-%m-%Y') as data, hora,descricao from tarefas";
    // var dados = await db.executarQuery(query);
    return db.executarQuery(query);
  }
}

// Tarefa.readAllTarefas().then((dados) => {
//   console.log(dados);
// });

module.exports = Tarefa;
