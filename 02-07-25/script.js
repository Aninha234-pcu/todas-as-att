

function geraApresentacao(){
    const nome = document.getElementById('nome').value;
    const frase = document.getElementById('frase').value;
    const cor = document.getElementById('cor').value;
    const imagem = document.getElementById('imagem').value;
    const resultado = document.getElementById('resultado');

    resultado.innerHTML = `
    <h2>${nome}</h2>
    <p>${frase}</p>
    <img src="${imagem}" alt="Minha imagem style= width: 200px; border-radius: 10px;">`;

    resultado.style.backgroundColor = cor;
}