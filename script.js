// First access all the buttons in which changes will be made
let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg")
// Now track the turn of players
let turnO = true;//playerX, playerO
let count = 0;
// Store the winning patterns in a 2D array
const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const resetGame = () =>{
    turnO = true;
    count =0;
    enableBoxes();
    msgContainer.classList.add("hide");
}

//Event listner for EACH BOX
boxes.forEach ((box) => {
    box.addEventListener("click" ,() => {
        if(turnO){//playerO
            box.innerText ="O";
            turnO = false;
        }
        else{//playerX
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true; //this particular box is disabled can't be clicked again
        count++;
        let isWinner = checkWinner();
        if(count == 9 && !isWinner){
           gameDraw();
            // msg.innerText ="Game is draw";
            // msgContainer.classList.remove("hide");
        }
    });
});

const gameDraw = () => {
  msg.innerText = `Game was a Draw.`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const checkWinner = () => {
    for(let pattern of winPatterns){
        // for FIRST iteration we have pattern =[0,1,2]
        // for pattern : pattern[0] is 0 and1: 1 and 2: 2

        // for SECOND iteration we have pattern =[0,3,6]
        //for pattern : pattern[0] is 0 , pattern[1] is 3 and pattern[2] is 6
        
        //pattern[0] = is the first value of any winPattern
        //boxes[pattern[0]] means eg: boxes[7] this means 7th box
        //it will check the inner Text of 7th box and also the 
        //pattern[1] and pattern[2] 's boxes , if all three are same
        // then WINNNN!

        let pos1Val = boxes[pattern[0]].innerText; //postion 1
        let pos2Val = boxes[pattern[1]].innerText; //postion 2
        let pos3Val = boxes[pattern[2]].innerText; //postion 3

        //Check if all full and equal

        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
            if(pos1Val == pos2Val && pos2Val == pos3Val){
                showWinner(pos1Val);
                return true;
            }
        }
    }
}

const disableBoxes = () =>{
    for(let box of boxes){
        box.disabled = true;
    }
}
const enableBoxes = () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}
const showWinner = (winner) =>{
    msg.innerText =`Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}

newGameBtn.addEventListener("click" , resetGame);
resetBtn.addEventListener("click" , resetGame);