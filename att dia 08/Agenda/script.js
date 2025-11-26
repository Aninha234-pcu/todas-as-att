function agendar(){
const nome = document.getElementById("nome").value; 
const data = document.getElementById("data").value;
const hora = document.getElementById("hora").value;
//onde será exibida a confirmação da div
const confirmacao = document.getElementById("confimacao");
confirmacao.innerHTML=`
<h2>Agendamento confirmado</h2>
<p><strong>nome</strong>${nome}</p>
<p><strong>data:</strong>${data}

` 

}