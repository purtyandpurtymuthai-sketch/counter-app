const result=document.getElementsByClassName("result");
const btn=document.getElementsByTagName("button");
let num=0;
function increment(){
    num++;
    result[0].innerHTML=num;
}
function decrement(){
    num--;
    result[0].innerHTML=num;
}

function reset(){
    num=0;
    result[0].innerHTML=num;
}
btn[0].addEventListener('click',decrement);
btn[2].addEventListener('click',increment);
btn[1].addEventListener('click',reset);