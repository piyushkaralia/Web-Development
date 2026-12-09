let userScore=0;
let compScore=0;

const msg=document.querySelector("#msg");
const choices=document.querySelectorAll(".choice");


const userScorepara=document.querySelector("#user-score");
const compScorepara=document.querySelector("#comp-score");



//the start
choices.forEach((ch)=>{
    ch.addEventListener("click",()=>{
        const userChoice=ch.getAttribute("id");
        playGame(userChoice);
    })
    
}); 


const genCompChoice=()=>{
    const options=["rock","paper","scissors"];
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx]; 
}
const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        userScore++;
        userScorepara.innerText=userScore;
        msg.innerText=`You Win | ${userChoice} Beats ${compChoice}`;
        msg.style.backgroundColor="#006400";
    }
    else{
        compScore++;
        compScorepara.innerText=compScore;
        msg.innerText=`You Lose | ${compChoice} Beats ${userChoice}`;;
        msg.style.backgroundColor="#800000";
    }
}
const drawGame=()=>{
    msg.innerText="Its a Draw Bitch";
    msg.style.backgroundColor="#081b31";
}
const playGame=(userChoice)=>{
    console.log("user choice -> ",userChoice);
    const compChoice=genCompChoice();
    console.log("computer choice -> ",compChoice);
    if(userChoice===compChoice){
        drawGame();
    }
    else{
        let userWin=true;
        if(userChoice==="rock"){
            userWin=compChoice==="paper"?false:true;
        }
        else if(userChoice==="paper"){
            userWin=compChoice==="rock"?true:false;
        }
        else{
            userWin=compChoice==="paper"?true:false;
        }
        showWinner(userWin,userChoice,compChoice);
    }
     
};
