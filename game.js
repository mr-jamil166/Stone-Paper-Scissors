let userScore=0;
let computerScore=0;
const msg=document.querySelector("#msg");
 const userscr=document.querySelector("#userscr");
 const compscr=document.querySelector("#compscr");
const choice=document.querySelectorAll(".choice");
const getChoice=()=>{
    let options=["rock","paper","scissor"];
   const randomIdx= Math.floor(Math.random() * 3);
   return options[randomIdx];
}
const showwinner=(userwin,compchoice,userChoice)=>{
if(userwin){
    console.log("YOu are the winner!");
    msg.innerText=`You win!Your ${userChoice} beats ${compchoice}`;
    msg.style.backgroundColor="green";
    userScore++;
userscr.innerText=userScore;
}
else{
    console.log("The winner is computer!");
    msg.innerText=`You lose!${compchoice} beats your ${userChoice}`;
    msg.style.backgroundColor="red";
    computerScore++;
    compscr.innerText=computerScore;
}
}

const draw=()=>{
console.log("Choice was draw");
msg.innerText="The game was draw! Play again.";
msg.style.backgroundColor="skyblue";
}
const playgame=(userChoice)=>{
 console.log("User choice is",userChoice);
 const compchoice=getChoice();
console.log("Computer choice is",compchoice);
if(compchoice===userChoice){
    draw();
}
    else{
        let userwin=true;
        if(userChoice==="paper"){
           userwin=compchoice==="scissor"?false:true; 
        }
        else if(userChoice==="rock"){
            userwin=compchoice==="paper"?false:true;
        }
        else{
            userwin=compchoice==="paper"?true:false;
        }
        showwinner(userwin,compchoice,userChoice);
    }

}
choice.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id");
        playgame(userChoice);
    });
});