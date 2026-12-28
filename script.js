const GamerName =  prompt("Enter your name:");
const luckyNum = [3,9,7,18,11,5];
const playNum = Math.floor(Math.random()*10);
console.log("Player name:",GamerName);
console.log("Your name:",playNum);

if(playNum === luckyNum[0]){
    console.log("You win a macbook😍");
}
else if(playNum === luckyNum[1]){
    console.log("You won rupees 100!😂");
}
else if(playNum ===luckyNum[2]){
    console.log("Better luck for next time!!😁");
}
else if(playNum === luckyNum[3]){
    console.log("congratulations you won a car!😱");
}
else {
    console.log("Sorry you didn't win anything!😔");  
}