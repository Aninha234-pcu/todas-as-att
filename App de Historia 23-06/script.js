function proximaparte(parte){const historia = document.getElementById("historia");
const imagem = document.getElementById("imagem");
const botoes = document.getElementsByTagName("button");

if(parte === 1){

    historia.innerText="Além da produção de conteúdo, Virginia Fonseca é proprietária da Wepink, empresa do segmento de beleza que alcançou faturamento de R$ 750 milhões no ano passado.";
   imagem.src ="Virginia-prefume.jpg";
   
   botoes[0].classList.add("oculto");
   botoes[1].classList.remove("oculto");



}else if(parte === 2){
  historia.innerTexto = "Virginia transforma popularidade em lucro, destacando-se no mercado com suas estratégias de marketing e transmissões ao vivo lucrativas.";
  historia.style.color = "darKblue";
  document.body.style.backgroundColor = "#FF1493";
  imagem.src="Virginia-prefume.jpg";

  botoes[1].classList.add("oculto");
  botoes[2].classList.remove("oculto");



} else if(parte === 3) {
 historia.innerText = "Hoje, a influenciadora digital mais famosa do Brasil é Virginia Fonseca de 26 anos. Produzindo conteúdo para redes como Instagram e YouTube ela reúne mais de 53 milhões de seguidores, e uma fortuna bilionária que incluí publicidade e uma marca pessoal.";

imagem.src="Virginia.jpg";

historia.style.color = "green";
document.body.style.backgroundColor = "#FF00FF";
botoes[2].classList.add("oculto");
botoes[3].classList.remove("oculto");



}
else if(parte === 4) {
 historia.innerText = "O relacionamento de Virginia Fonseca e Zé Felipe, iniciado em 2020, foi marcado por intensidade e compartilhamento nas redes sociais.";

imagem.src="virginaeZe.jpg";

historia.style.color = "green";
document.body.style.backgroundColor = "#A020F0";
botoes[3].classList.add("oculto");
botoes[4].classList.remove("oculto");
}



 
 else if(parte === 5) {

historia.innerText = "Em 26 de março de 2021, eles se casaram em uma cerimônia íntima em casa.";
imagem.src="se casando.jpg";

historia.style.color = "green";
document.body.style.backgroundColor = "#DCDCDC";
botoes[4].classList.add("oculto");
botoes[5].classList.remove("oculto");

  }


   else if(parte === 6) {

historia.innerText = " 2 meses de namoro.";
imagem.src="Virginia e filha.jpg";

historia.style.color = "green";
document.body.style.backgroundColor = "#DCDCDC";
botoes[5].classList.add("oculto");
botoes[6].classList.remove("oculto");

  }

   else if(parte === 7) {

historia.innerText = "influenciadora revelou que estava grávida do segundo filho: Maria Alice foi promovida à irmã mais velha!!";
imagem.src="segundo.jpg";

historia.style.color = "green";
document.body.style.backgroundColor = "#EE82EE";
botoes[6].classList.add("oculto");
botoes[7].classList.remove("oculto");

  }


   else if (parte === 8){
historia.innerText = "Nasce José Leonardo";
imagem.src="terceiro.jpg";

historia.style.color = "green";
document.body.style.backgroundColor = "#00FFFF";
botoes[7].classList.add("oculto");
botoes[8].classList.remove("oculto");




    
  } 


else if (parte === 9){
historia.innerText = "No início de 2024, Virginia e Zé anunciaram que seriam papais pela terceira vez! A influenciadora fez o anúncio no Instagram e celebrou: Agora somos 5";
imagem.src="joseleonardo.jpg";

historia.style.color = "green";
document.body.style.backgroundColor = "#FFB6C1";
botoes[8].classList.add("oculto");
botoes[9].classList.remove("oculto");




    
  }



  else  if (parte === 10){
historia.innerText = " tres filhos";
imagem.src="ostresfilhos.jpg";

historia.style.color = "green";
document.body.style.backgroundColor = "#E6E6FA";
botoes[9].classList.add("oculto");
botoes[10].classList.remove("oculto");




    
  }
 else if (parte === 11){
historia.innerText = " O casal passou por um desentendimento no início do ano, quando Zé Felipe, bêbado, mandou Virginia calar a boca em uma festa na Fazenda Talismã. Apesar de tentativas de reconciliação, o término foi oficializado.";
imagem.src="ostresfilhos.jpg";

historia.style.color = "green";
document.body.style.backgroundColor = "#E6E6FA";
botoes[10].classList.add("oculto");
botoes[11].classList.remove("oculto");




}



 else if (parte === 12){
historia.innerText = " Desde 2024, Virgínia expandiu sua presença além das redes sociais e apresenta o programa “Sabadou com Virginia” no SBT";
imagem.src="sbt.jpg";

historia.style.color = "green";
document.body.style.backgroundColor = "#6959CD";
botoes[11].classList.add("oculto");
botoes[12].classList.remove("oculto");






}


}
  