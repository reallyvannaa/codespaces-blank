let input1 = document.querySelector(".character");
let input2 = document.querySelector(".color");
let button = document.querySelector("button");
let h2 = document.querySelector("h2");
let img = document.querySelector(".kaisen");
let body = document.querySelector("body");
let mason = document.querySelector(".mason");

button.addEventListener("click", function(){
  


  let answer1 = input1.value;

  let answer2 = input2.value;
  
  
  if(answer1==="Villains" && answer2==="red"){

   h2.innerHTML="YOU ARE RYOMEN SUKUNA"
  img.src = "photos/Jujutsu-Kaisen-Sukuna-smile.jpg";
 body.style.backgroundColor="#8b132dff";
 mason.style.display="none";
  console.log("color");
}
 
else if(answer1==="Heroes" && answer2==="red"){
 h2.innerHTML="YOU ARE MEGEMI"
 img.src = "photos/megemi.jpg";
body.style.backgroundColor="#53B1E6";
mason.style.display="none";
 console.log("color2");
 }
else if(answer1==="Villains" && answer2==="blue"){
h2.innerHTML="YOU ARE JOGO"
img.src = "photos/jogo.jpg";
 body.style.backgroundColor="#955b93ff";
  mason.style.display="none";
 console.log("color3");

 }
                      
 else if(answer1==="Heroes" && answer2==="blue"){
  h2.innerHTML="YOU ARE SAKURU GOJO" 
img.src = "photos/gojo.jpg";
body.style.backgroundColor="#166fbbff";
 mason.style.display="none";
 console.log("color4"); 
 }
 }) ;

  

