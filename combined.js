
let firstwindow=document.getElementById("appearfirst");
let secondwindow=document.getElementById("appearsecond");

let first=document.getElementById("first");
let second=document.getElementById("second");
let third=document.getElementById("third");
let skull=document.getElementById("skullButton");
let yes=document.getElementById("yesbutton");
let fuck=document.getElementById("fuck");
let assertive=document.getElementById("assertive");
let buttons=document.getElementById("buttonss");
let step=1;
yes.addEventListener("click",function(){
    if(step===1){
        second.style.display="block";
        first.style.display="none";
        step++;
    }
    else if(step===2){
        third.style.display="block";
        second.style.display="none";
        step++;
    }
    else if(step==3)
    {
        firstwindow.style.display="none";
        secondwindow.style.display="block";

    }
});
skull.addEventListener("click",function(){

    fuck.style.display="block";
assertive.style.display="none";
buttons.style.display="none"});
let found=document.getElementById("foundation");
let objects=document.getElementById("objective");
let foundRedirect=document.getElementById("foundation-redirect");
let objectsRedirect=document.getElementById("objective-redirect");
found.addEventListener("click",function(){
    foundRedirect.scrollIntoView({behavior:"smooth"});
});
objects.addEventListener("click",function(){
    objectsRedirect.scrollIntoView({behavior:"smooth"});
});

