const containerArray = document.getElementById("navBar")
containerArray.style.background = "black"

let links = [{
  target: "../index.html",
  text: "HOME",
  color: "red"
},
{
  target: "../calorieCounter/calorieCounter.html",
  text: "Calorie Counter",
  color: "green"
},
{
  target: "../roman/roman.html",
  text: "Roman",
  color: "pink"
},
{
  target: "../sandbox1/sandbox.html",
  text: "Sandbox #1",
  color: "gold"
},
{
  target: "../sandbox2/sandbox2.html",
  text: "Sandbox #2",
  color: "silver"
},
{
  target: "../sandbox3/sandbox3.html",
  text: "Sandbox #3",
  color: "white"
},
{
  target: "../cards/cardsIndex.html",
  text: "Cards",
  color: "green"
},
{
  target: "../Palindrome/palindrome.html",
  text: "Palindrome",
  color: "pink"
},
{
  target: "../playerCards/playerCards.html",
  text: "Player Cards",
  color: "red"
},
{
  target: "../warriorGame/warriorGame.html",
  text: "WarriorGame",
  color: "yellow"
},
{
  target: "../musicPlayer/musicPlayer.html",
  text: "Music Player",
  color: "purple"
},
{
  target: "../telephone/telephone.html",
  text: "PhoneDialer",
  color: "green"
},
{
  target: "../FIRSTTODOLIST/index.html",
  text: "First ToDo List",
  color: "red"
}
]


const navBar = document.createElement("nav")
navBar.style.display = "flex"
navBar.style.justifyContent = "space-around"
navBar.style.width = "100vw"


for (let i = 0; i < links.length; i++) {
  let link = document.createElement("a")
  link.innerHTML = `<h3>${links[i].text}</h3>`
  link.setAttribute("href", links[i].target)
  link.style.color = links[i].color

  navBar.append(link)
}

containerArray.append(navBar)

const button = document.getElementById("convert-btn")
const output = document.getElementById("output")

output.innerText = "Please enter a valid number"

button.addEventListener("click", ()=> {
  if (number.value > 0 && number.value < 4000) {
    let numVal = Number(number.value)
    output.innerText = convertToRoman(numVal)
  }

  if (number.value < 1) {
    if (number.value === "") {
      output.innerText = "Please enter a valid number"
    }
    else {
      output.innerText = "Please enter a number greater than or equal to 1"
    }
  }

  if (number.value >= 4000) {
    output.innerText = "Please enter a number less than or equal to 3999"
  }
  number.value = ""
});



// right

function convertToRoman(num) {
    let roman = "" 
    
    while (num >= 1000) {
    roman += "M"
    num -= 1000
    }
    
    if (num >= 900) {
    roman += "CM"
    num -= 900
    }
    
    if (num >= 500) {
      roman += "D"
      num -= 500
    }
    
    if (num >= 400) {
      roman += "CD"
      num -= 400
    }
    
    while (num >= 100) {
    roman += "C"
    num -= 100
    }
    
    if (num >= 90) {
    roman += "XC"
    num -= 90
    }
    
    if (num >= 50) {
      roman += "L"
      num -= 50
    }
    
    if (num >= 40) {
      roman += "XL"
      num -= 40
    }
    
     while (num >= 10) {
    roman += "X"
    num -= 10
    }
    
    if (num >= 9) {
    roman += "IX"
    num -= 9
    }
    
    if (num >= 5) {
      roman += "V"
      num -= 5
    }
    
    if (num >= 4) {
      roman += "IV"
      num -= 4
    }
    
     while (num >= 1) {
    roman += "I"
    num -= 1
    }
    
    return roman
    };
    
    convertToRoman(36);