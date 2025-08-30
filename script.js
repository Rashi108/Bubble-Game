var timer=60;
var score =0;
var ran=0;
function makeBubble(){

var clutter =" ";
for(var i=1; i<=161;i++){
    var rn = Math.floor(Math.random()*10);
    clutter +=`<div class="bubble">${rn}</div>`;
}
document.querySelector(".bpannel").innerHTML = clutter;
}

function runTimer(){
    var timerint = setInterval(function (){
        if(timer>0){
            timer--;
            document.querySelector("#interval").textContent=timer;
        }
        else{
            document.querySelector(".bpannel").innerHTML=`<h1>Game Over</h1>`;
            clearInterval(timerint);
        }
    },1000);

}

function hitNumber(){
    ran=Math.floor(Math.random()*10);

    document.querySelector("#hitval").textContent=ran;
}
function increaseScore(){
    score +=10;
    document.querySelector("#scoreid").textContent=score;
}
document.querySelector(".bpannel").addEventListener("click",function(dets){
    var aim=Number(dets.target.textContent);
    if(aim === ran){
        increaseScore();
        makeBubble();
        hitNumber();
    }
});

runTimer();
makeBubble();
hitNumber();




