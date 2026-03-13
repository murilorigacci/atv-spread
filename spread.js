// Exercício 1 — Copiando um Array

const numeros = [1, 2, 3]
const copiaNumeros = [...numeros]

console.log(numeros, copiaNumeros);


// Exercício 2 — Adicionando Elemento

const frutas = ["Maçã", "Banana"]
const novaLista = [...frutas, "Laranja"]

console.log(novaLista);

//Exercício 3 — Adicionando no início

const cores = ["Azul", "Verde"]
const novasCores = ["Vermelho", ...cores]

console.log(novasCores);

//Exercício 4 — Juntando Arrays

const frontend = ["HTML", "CSS"]
const backend = ["Node", "SQL"]
const cursos = [...frontend,...backend]

console.log(cursos);

//Exercício 5 — Lista de alunos

const alunos = ["Ana", "Carlos", "Marina"]
const novoAluno = [...alunos, "João"]

console.log(novoAluno);

//Exercício 6 — Atualizando lista de tarefas

const tarefas = ["Estudar", "Treinar"]
const novaTarefa = [...tarefas, "Ler livro"]

console.log(novaTarefa);

//Exercício 7 — Copiando e alterando objeto

const aluno = {
 nome: "Lucas",
 idade: 17
}
const alunoAtualizado = {...aluno,
        curso: "Desenvolvimento de Sistemas"
    }


console.log(alunoAtualizado);

//Exercício 8 — Alterando propriedade

const produto = {
 nome: "Notebook",
 preco: 3000
}

const novoPreco = {...produto,
    preco: 3500
}

console.log(novoPreco);

//Exercício 9 — Simulando lista de tarefas

const tarefas2 = []
const novasTarefas = [...tarefas2, "Estudar JS", "Fazer exercício", "Dormir cedo"]

console.log(novasTarefas);

//Exercício 10 — Lista de compras

const compras = ["Arroz", "Feijão"]
const novasCompras = [...compras, "Macarrão", "Leite", "Ovos"]

//Desafio Final (nível técnico)

let tarefas3 = ["Estudar", "Treinar"]
let novaTarefas3 = [...tarefas3, "Programar"]

novaTarefas3.push("Assistir aula")

console.log(novaTarefas3);
