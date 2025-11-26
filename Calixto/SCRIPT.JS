// ENTRADAS DE DADOS
var nome = prompt ("Digite seu nome")
var idade = paeseInt(prompt("digite sua idade: "));

// PROCESSAMENTO E DECISÃO
if(idade< 0){
    alert("idade invalida" + nome + "!")
} else if ( idade < 18 ){
    alert(nome + "Idade è menor de idade")
}e