let player = {
  name:"Suman",
  credit:147
}

let cards = []
sum = 0;

let hasBlackjack = false;
let isAlive = false;
let message = "";

let messageTxt = document.getElementById("message-data");
//let sumTxt = document.getElementById("sum-data")
let sumTxt = document.querySelector("#sum-data");
// console.log(messageTxt)
let cardsTxt = document.getElementById("cards-data");



let playerData = document.getElementById("player-data")
console.log(playerData)
playerData.textContent = player.name + ": $"+ player.credit


function getRandomcard(){
let randomNumber = Math.floor(Math.random()*13) + 1
if (randomNumber > 10){
  return 10
}
else if(randomNumber===1){
  return 11
}
else{
  return randomNumber
}
}

function startGame() {
 isAlive = true
 let firstCard = getRandomcard()
 let secondCard = getRandomcard()
 cards = [firstCard , secondCard]
 sum = firstCard + secondCard
  renderGame();
}

function renderGame() {
  if (sum <= 20) {
    message = "Do you want to draw a new card?";
  } else if (sum === 21) {
    message = "You've got Blackjack!";
    hasBlackjack = true;
  } else {
    message = "You're out of the game!";
    isAlive = false;
  }

  messageTxt.textContent = message;
  sumTxt.textContent = "Sum: " + sum;

  

  cardsTxt.textContent = "Cards: " 
for (let i = 0; i<cards.length; i++){
  cardsTxt.textContent += cards[i]+" "
}
}

function newCard() {
  if(isAlive === true && hasBlackjack === false){
    let newCard = getRandomcard();
  sum += newCard;
  cards.push(newCard)
  console.log(cards)
  renderGame();
}
  }
  

// console.log(hasBlackjack)
// console.log(isAlive)
