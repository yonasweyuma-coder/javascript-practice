function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    return computerChoice;
}
const computerChoice = getComputerChoice();
console.log(computerChoice);

function gethumanchoice(){
     let playerchoice=prompt("Choose rock, paper, or scissors");
      return playerchoice;
}
const Humanchoices=gethumanchoice()
console.log(Humanchoices)

function playaround(Humanchoices, computerChoice) {
    if (Humanchoices ===computerChoice) {
        return "tie";
    }
    else if(Humanchoices==="rock" && computerChoice==="scissors"|| Humanchoices==="paper" && computerChoice==="rock" || Humanchoices==="scissors" &&  computerChoice==="paper" ){
      return "Human wins!";
    }else{
      return "Computer wins!"
    }
    }
const result = playaround(Humanchoices, computerChoice);
console.log(result);

const rock = document.createElement("button");
const papper = document.createElement("button");
const scissor = document.createElement("button");

rock.textContent = "rock";
papper.textContent = "papper";
scissor.textContent = "scissor";

document.body.append(rock, papper,scissor);

rock.addEventListener("click",gethumanchoice)
papper.addEventListener("click",playaround)
scissor.addEventListener("click",playaround)

const mainresult=document.querySelector('#result')

rock.addEventListener("click", function () {
    const humanChoice = "rock";
    console.log(humanChoice);
    const computerChoice=getComputerChoice();
    console.log(computerChoice)
});
papper.addEventListener("click", function () {
    const selectedMove = "papper";
    console.log(selectedMove);
});
scissor.addEventListener("click", function () {
    const Move = "scissor";
    console.log(Move);
});