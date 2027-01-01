let userchoices=0;
let computerchoices=0;
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userscoreparah = document.querySelector("#user-score");
const computerscoreparah = document.querySelector("#comp-score");
const drawgame = () => {
    console.log("It's a draw!");
    msg.innerText = "It's a draw! Try again.";
    msg.style.backgroundColor = "yellow";
    msg.style.color = "black";
}
const showwinner = (userwins, userchoice, computerchoice) => {
    if (userwins) {
        userchoices++;
        userscoreparah.innerText = userchoices;
        console.log("You won!");
        msg.innerText =`You won! your ${userchoice} beats ${computerchoice}`;
        msg.style.backgroundColor = "green";
        msg.style.color = "white";
    } else {
        computerchoices++;
        computerscoreparah.innerText = computerchoices;
        console.log("Computer won!");
        msg.innerText = `You lost! ${computerchoice} beats your ${userchoice}`;

        msg.style.backgroundColor = "red";
        msg.style.color = "white";
    }
};
const getcompchoices = () => {
    const options = ["rock", "paper", "scissors"];
   const index= Math.floor(Math.random() * options.length);
   return options[index];
};
const playagame = (userchoice) => {
    console.log("User choice: ", userchoice);
    const computerchoice = getcompchoices();
    console.log("Computer choice: ", computerchoice);
    if (userchoice === computerchoice) {
        drawgame();
    }else {
        let userwins = true;
        if (userchoice === "rock"){
            userwins=computerchoice === "paper" ? false : true; 
        } else if (userchoice === "paper"){
            userwins=computerchoice === "scissors" ? false : true;
        }else {
            userwins=computerchoice === "rock" ? false : true;
        }
        showwinner(userwins, userchoice, computerchoice);
    }
};
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playagame(userchoice);
    });
});