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

