let input1 = document.querySelector(".character");
let input2 = document.querySelector(".color");
let button = document.querySelector("button");
let h4 = document.querySelector("h4");
let img = document.querySelector(".kaisen");
let body = document.querySelector("body");


button.addEventListener("click", function(){
  


  let answer1 = input1.value;

  let answer2 = input2.value;
  
  
  if(answer1==="Villains" && answer2==="red" || answer2==="orange"|| answer2==="yellow" || answer2==="pink"){
h4.innerHTML="YOU ARE RYOMEN SUKUNA"
  img.src = "photos/Jujutsu-Kaisen-Sukuna-smile.jpg";
 body.style.backgroundColor="#8b132dff";
  console.log("color");
}
 
else if(answer1==="Heroes" && answer2==="red" || answer2==="orange" ||answer2==="yellow" || answer2==="pink"){
h4.innerHTML="YOU ARE MEGEMI"
  img.src = "photos/megemi.jpg";
 body.style.backgroundColor="#53B1E6";
  console.log("color2");
}
  else if(answer1==="Villains" && answer2==="blue" || answer2==="green" ||answer2==="purple" || answer2==="black" || answer2 ==="grey"){
h4.innerHTML="YOU ARE HANAMI"
  img.src = "https://us.oricon-group.com/upimg/detail/3000/3224/img660/Hanami-jjk-EP19%20(8).jpg";
 body.style.backgroundColor="#955b93ff";
  console.log("color3");
  }
  
  else if(answer1==="Heroes" && answer2==="blue" || answer2==="green" ||answer2==="purple" || answer2==="black" || answer2 ==="grey"){
h4.innerHTML="YOU ARE TOGE INUMAKI"
  img.src = "https://us.oricon-group.com/upimg/detail/2000/2942/img660/Toge-Inumaki-jjk-EP18%20(10).jpg";
 body.style.backgroundColor="#166fbbff";
  console.log("color4"); 
  }
  
}) ;
  

