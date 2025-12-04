function getById(id) {
    return document.getElementById(id)
}

function mudarTema() {
    const tema = getById("tema").value;
    const root = document.documentElement;

    const temas = {
        claro: { "--bg": "#ffffff", "--text": "#000000", "--card-bg": "#f1f1f1" },
        escuro: { "--bg": "#1f1f1f", "--text": "#ffffff", "--card-bg": "#333333" },
        azul: { "--bg": "#e8f1ff", "--text": "#0a2342", "--card-bg": "#c9ddff" }
    };

    Object.entries(temas[tema]).forEach(([variavel, valor]) => {
        root.style.setProperty(variavel, valor);
    });
}

// Inicia com tema claro
mudarTema();

function addProduto() {
    let nome = getById("nome").value;
    let preco = getById("preco").value;
    let categoria = getById("categoria").value;

    if (!nome || !preco || !categoria) {
        alert("Preencha todos os campos!");
        return;
    }

    let tabela = getById("listaProdutos");
    let linha = document.createElement("tr");

    linha.innerHTML = `
        <td>${nome}</td>
        <td>${preco}</td>
        <td>${categoria}</td>
        <td><button class="btn-excluir" onclick="excluir(this)">Excluir</button></td>
    `;

    tabela.appendChild(linha);

    // Limpar formulário
    getById("nome").value = "";
    getById("preco").value = "";
    getById("categoria").value = "";
}

function excluir(botao) {
    let linha = botao.parentNode.parentNode;
    linha.remove();
}