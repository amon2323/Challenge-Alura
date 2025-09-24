//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
// Array para armazenar os amigos
let listaDeAmigos = [];

// Função para adicionar amigo à lista
function adicionarAmigo() {
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    // Condicional: verifica se o nome é válido e não está vazio
    if (nome === "") {
        alert("Digite um nome válido.");
        return;
    }

    // Condicional: verifica se o nome já está na lista
    if (listaDeAmigos.includes(nome)) {
        alert("Esse nome já foi adicionado.");
        return;
    }

    // Adiciona o nome ao array
    listaDeAmigos.push(nome);

    // Atualiza a lista na tela
    atualizarLista();

    // Limpa o campo de entrada
    input.value = "";
}

// Função para atualizar a exibição da lista de amigos na página
function atualizarLista() {
    const ul = document.getElementById("listaAmigos");
    ul.innerHTML = ""; // Limpa a lista antes de recriar

    listaDeAmigos.forEach((amigo) => {
        const li = document.createElement("li");
        li.textContent = amigo;
        ul.appendChild(li);
    });
}

// Função para sortear os pares do amigo secreto
function sortearAmigo() {
    // Condicional: é necessário pelo menos 3 participantes
    if (listaDeAmigos.length < 3) {
        alert("Adicione pelo menos 3 amigos para sortear.");
        return;
    }

    // Cria uma cópia embaralhada da lista
    let sorteio = embaralhar([...listaDeAmigos]);

    // Verifica se alguém tirou a si mesmo
    for (let i = 0; i < listaDeAmigos.length; i++) {
        if (listaDeAmigos[i] === sorteio[i]) {
            // Refaz o sorteio se houver repetição
            return sortearAmigo();
        }
    }

    // Exibe o resultado na tela
    mostrarResultado(sorteio);
}

// Função para embaralhar o array
function embaralhar(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        // Troca os elementos
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Função para mostrar o resultado do sorteio
function mostrarResultado(sorteio) {
    const ulResultado = document.getElementById("resultado");
    ulResultado.innerHTML = ""; // Limpa o resultado anterior

    for (let i = 0; i < listaDeAmigos.length; i++) {
        const li = document.createElement("li");
        li.textContent = `${listaDeAmigos[i]} tirou ${sorteio[i]}`;
        ulResultado.appendChild(li);
    }
}
