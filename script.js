// 1° PROCESSAR TEXTO
let texto = "Ana-15, Carlos-22, Mariana-18, João-12";

// Quebrar a string
let pessoasTexto = texto.split(",");

// Filtrar idades
let idades = pessoasTexto.map(item => {
  return parseInt(item.split("-")[1]);
});

console.log("Idades:", idades);

// Array principal
let pessoas = [];

// Função para adicionar pessoa
function adicionarPessoa() {

  let nomeInput = document.getElementById("nome").value;
  let idadeInput = document.getElementById("idade").value;

  if(nomeInput === "" || idadeInput === "") {
    alert("Preencha todos os campos!");
    return;
  }

  // Converter nome para MAIÚSCULO
  let nome = nomeInput.toUpperCase();

  let idade = Number(idadeInput);

  pessoas.push({ nome, idade });

  atualizarInterface();

  document.getElementById("nome").value = "";
  document.getElementById("idade").value = "";
}

// Atualizar tela
function atualizarInterface() {

  let lista = document.getElementById("lista");
  lista.innerHTML = "";

  // 4° ORDENAR POR NOME
  let ordenadoNome = [...pessoas].sort((a, b) =>
    a.nome.localeCompare(b.nome)
  );

  ordenadoNome.forEach(pessoa => {
    let li = document.createElement("li");
    li.textContent = `${pessoa.nome} - ${pessoa.idade} anos`;
    lista.appendChild(li);
  });

  // 2° MAIS NOVO E MAIS VELHO
  let maisNovo = pessoas.reduce((menor, atual) =>
    atual.idade < menor.idade ? atual : menor
  );

  let maisVelho = pessoas.reduce((maior, atual) =>
    atual.idade > maior.idade ? atual : maior
  );

  document.getElementById("maisNovo").textContent =
    `Mais novo: ${maisNovo.nome} (${maisNovo.idade} anos)`;

  document.getElementById("maisVelho").textContent =
    `Mais velho: ${maisVelho.nome} (${maisVelho.idade} anos)`;

  // 3° NOMES COM MAIS DE 7 LETRAS
  let nomesLongos = pessoas.filter(pessoa =>
    pessoa.nome.length > 7
  );

  let listaLongos = document.getElementById("nomesLongos");
  listaLongos.innerHTML = "";

  nomesLongos.forEach(pessoa => {
    let li = document.createElement("li");
    li.textContent = pessoa.nome;
    listaLongos.appendChild(li);
  });

  // 5° ORDENAR POR IDADE
  let ordenadoIdade = [...pessoas].sort((a, b) =>
    a.idade - b.idade
  );

  console.log("Ordenado por idade:", ordenadoIdade);

  // 6° CONTAR MAIORES DE IDADE
  let maiores = pessoas.filter(pessoa =>
    pessoa.idade >= 18
  );

  document.getElementById("maiores").textContent =
    `Quantidade de maiores de idade: ${maiores.length}`;
}