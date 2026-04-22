let greenElem=document.getElementById("green");
let orangeElem=document.getElementById("orange");
let redElem=document.getElementById("red");

function green(){
    greenElem.style.backgroundColor="green";
     orangeElem.style.backgroundColor="";
       redElem.style.backgroundColor="";
}
function orange(){
      orangeElem.style.backgroundColor="orange";
        greenElem.style.backgroundColor="";
          redElem.style.backgroundColor="";
}
function red(){
      redElem.style.backgroundColor="red";
      orangeElem.style.backgroundColor="";
        greenElem.style.backgroundColor="";
}
function reset(){
      greenElem.style.backgroundColor="";
        orangeElem.style.backgroundColor="";
          redElem.style.backgroundColor="";
}