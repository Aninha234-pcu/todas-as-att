function mostrarSecao(id){
    document.querySelectorAll('.secao').forEach((secao) => (secao.style.display = 'none'));
    document.getElementById(id).style.display = "block";
}

const checkinForm = document.getElementById("checkinForm");

checkinForm.addEventListener("submit", function(e){    
    
   e.preventDefault();


const person = { 
    nome: document.getElementById("nome").value,
    endereco: document.getElementById("endereco").value,
    cidade: document.getElementById("cidade").value,
    estado: document.getElementById("estado").value,
    telefone: document.getElementById("telefone").value
};

const resumo = `
<h3>Resumo do Check-in</h3>
<p><strong>Nome:</strong>${person.nome}</p>
<p><strong>Endereço:</strong>${person.endereco}</p>
<p><strong>Cidade:</strong>${person.cidade}</p>
<p><strong>Estado:</strong>${person.estado}</p>
<p><strong>Telefone:</strong>${person.telefone}</p>
<p>Check-in confirmado! Aqui está a chave do seu quarto.</p>  
`;
 

   document.getElementById("checkinResumo"). innerHTML = resumo;
   checkinForm.reset();

});


function execultarServico(){
 const servico = Number(document.getElementById("servicoSelect").value);
 const resultado = document.getElementById("resultadoServico");
 


if(servico ===1){
 resultado.textContent = "Frigobar reabastecido...";

 setTimeout(
     () =>(resultado.textContent = "frigobar abastecido! ótima hospedagem"),
    2000
 );


}else  if(servico ===2){
resultado.textContent = "Organizando o quarto...";
setTimeout(
     () => (resultado.textContent = "O quarto está pronto! Bom aproveito"),
 2000
);


}else if(servico ===3){
    resultado.textContent = "Itens de higiene sendo entregues...";
    setTimeout(
   () =>(resultado.textContent = "Aqui está o que você pediu. Boa hospedagem!"),
    2000
    );


}else {
  resultado.textContent = "Opção inválida";


}

  }

function fazerPedido(){
  const pedido = Number (document.getElementById("cardapioSelect").value);
  const resultado = document.getElementById("resultadoPedido");

  const mensagens = [
  "Aqui está sua pizza!",
  "Aqui está seu hambúrguer!",
  "Aqui está sua salada!",
  "Aqui está seu macarrão!",
  "Aqui está a sua sobremessa que você pediu!",

  ];

  if(pedido >= 1 && pedido <=5){
    resultado.textContent = mensagens[pedido -1];

  }else{
   resultado.textContent = "Opção inválida";

  }

}


