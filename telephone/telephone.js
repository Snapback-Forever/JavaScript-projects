
const container = document.getElementById("mainContainer")
container.setAttribute("id", "container")
container.style.width = "100vw"
container.style.height = "125vh"
container.style.backgroundSize = "cover"

// object for navBar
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
  target: "../game file/gameIndex.html",
  text: "Game",
  color: "purple"
},
{
  target: "../sandbox1/sandbox.html",
  text: "Sandbox #1",
  color: "gold"
},
{
  target: "../sandbox2/sandbox2.html",
  text: "Sandbox #2",
  color: "white"
},
{
  target: "../sandbox3/sandbox3.html",
  text: "Sandbox #3",
  color: "lightblue"
},
{
  target: "../roman/roman.html",
  text: "Roman",
  color: "pink"
},
{
  target: "../cards/cardsIndex.html",
  text: "Cards",
  color: "silver"
},
{
  target: "../playerCards/playerCards.html",
  text: "Player Cards",
  color: "red"
},
{
  target: "../musicPlayer/musicPlayer.html",
  text: "Music Player",
  color: "purple"
},
{
  target: "../FIRSTTODOLIST/index.html",
  text: "First ToDo List",
  color: "red"
},
{
  target: "../warriorGame/warriorGame.html",
  text: "WarriorGame",
  color: "white"
}
]

//navBar  

const navBar = document.createElement("nav")
navBar.style.display = "flex"
navBar.style.justifyContent = "space-around"
navBar.style.backgroundColor = "rgba(0, 0, 0, 0.700)"
navBar.style.wordBreak = "break-all"


for (let i = 0; i < links.length; i++) {
  let link = document.createElement("a")
  link.innerHTML = `<h3>${links[i].text}</h3>`
  link.setAttribute("href", links[i].target)
  link.style.color = links[i].color

  navBar.append(link)
}

container.append(navBar)




// function telephoneCheck(str) {
//     let regex = /^[1]\s[0-9]{3}\s[0-9]{3}\s[0-9]{4}$|^[0-9]{3}-[0-9]{3}-[0-9]{4}$|^[(][0-9]{3}[)][0-9]{3}-[0-9]{4}$|^[0-9]{3}-[0-9]{3}-[0-9]{4}$|^[(][0-9]{3}[)]\s[0-9]{3}-[0-9]{4}$|^[0-9]{3}\s[0-9]{3}\s[0-9]{4}$|^[0-9]{10}$|^[1]\s[0-9]{3}-[0-9]{3}-[0-9]{4}$|^[1]\s[(][0-9]{3}[)]\s[0-9]{3}-[0-9]{4}$|^[1][(][0-9]{3}[)][0-9]{3}-[0-9]{4}$/
//     let result = regex.test(str)
//     return result;
//   }

//   telephoneCheck("555-555-5555");


// function telephoneCheck(str) {
//     let regex =  /^1?(\s?)?(\(\d{3}\)|\d{3})[\s\-]?(\d{3})[\s\-]?(\d{4})$/
//     let result = regex.test(str)
//     return result;
//   }

//   telephoneCheck("555-555-5555");

const phoneContainer = document.createElement("section")

phoneContainer.style.width = "100vw"
phoneContainer.style.height = "115vh"
phoneContainer.style.backgroundImage = "url(../telephone/pictures/phone.png)"
phoneContainer.style.backgroundRepeat = "no-repeat"
phoneContainer.style.backgroundSize = "contain"
phoneContainer.style.backgroundPosition = "center"
// phoneContainer.style.backgroundColor = "green"
phoneContainer.style.display = "flex"
phoneContainer.style.flexDirection = "column"
phoneContainer.style.justifyContent = "center"
phoneContainer.style.alignItems = "center"


// header
const headerContainer = document.createElement("section")
headerContainer.style.height = "100vw"


const header = document.createElement("h1")
header.innerText = "PHONE CHECKER"
header.style.height = "5rem"
header.style.marginTop = "7rem"
header.style.color = "goldenrod"
header.style.display = "flex"
header.style.justifyContent = "center"
header.style.alignItems = " center"
header.style.fontSize = "2rem"
header.style.fontFamily = "fantasy"
header.style.backgroundColor = "rgba(0, 0, 0, 0.700)"


headerContainer.append(header)
phoneContainer.append(headerContainer)
container.append(phoneContainer)


const formContainer = document.createElement("section")
formContainer.style.height = "30vw"

const input = document.createElement("input")
input.setAttribute("name", "input")
input.setAttribute("placeHolder", "Valid U.S. # Only")
input.style.border = ".2rem solid yellow"
formContainer.append(input)

const checkButton = document.createElement("button")
checkButton.setAttribute("id", "check-btn")
checkButton.innerText = "Check #"
checkButton.style.background = "goldenRod"
checkButton.style.border = ".2rem solid yellow"
formContainer.append(checkButton)

const clearBtn = document.createElement("button")
clearBtn.setAttribute("id", "clear-btn")
clearBtn.innerText = "Clear"
clearBtn.style.background = "goldenRod"
clearBtn.style.border = ".2rem solid yellow"
formContainer.append(clearBtn)

const resultContainer = document.createElement("section")


const resultDiv = document.createElement("div")
resultDiv.setAttribute("id", "results-div")
resultDiv.style.fontSize = ".8rem"
resultDiv.style.color = "red"
resultDiv.style.backgroundColor = "rgba(0, 0, 0, 0.700)"
resultContainer.append(resultDiv)


phoneContainer.append(resultContainer)
phoneContainer.append(formContainer)

let state = {
  input: "",
  result: ""
};

input.value = state.input

const setState = (newState) => Object.assign(state, newState);

const handleInput = (e) => {
  let { name, value } = e.target
console.log(e.target.value)
  setState({
    ...state,
    [name]: value,
  })

}

const handleSubmit = () => {

  const isValidPhoneNumber = /^[1]\s[0-9]{3}\s[0-9]{3}\s[0-9]{4}$|^[1]-[0-9]{3}-[0-9]{3}-[0-9]{4}$|^[0-9]{3}-[0-9]{3}-[0-9]{4}$|^[(][0-9]{3}[)][0-9]{3}-[0-9]{4}$|^[0-9]{3}-[0-9]{3}-[0-9]{4}$|^[(][0-9]{3}[)]\s[0-9]{3}-[0-9]{4}$|^[0-9]{3}\s[0-9]{3}\s[0-9]{4}$|^[0-9]{10}$|^[1]\s[0-9]{3}-[0-9]{3}-[0-9]{4}$|^[1]\s[(][0-9]{3}[)]\s[0-9]{3}-[0-9]{4}$|^[1][(][0-9]{3}[)][0-9]{3}-[0-9]{4}$/.test(state.input);

  if (state.input === "") {
    alert("Please provide a phone number")
    setState({
      ...state,
      input: "",
      result: ""
    })
  } else if (state.input !== "" && isValidPhoneNumber) {
    setState({
      ...state,
      input: "",
      result: "This is a Valid US number: " + state.input
    })
  }else {
    setState({
      ...state,
      input: "",
      result: "This is not a Valid US number: " + state.input
    })
  }

  render()
}


const clear = () => {

  setState({
    ...state,
    input: "",
    result: ""
  })

  render()
}


input.addEventListener("input", (e) => handleInput(e))

checkButton.addEventListener("click", () => handleSubmit())

clearBtn.addEventListener("click", clear);

const render = () => {
  input.value = state.input
  resultDiv.innerText = state.result
}


