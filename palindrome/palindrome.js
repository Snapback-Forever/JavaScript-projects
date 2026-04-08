// main container
const container = document.getElementById("mainContainer")
container.style.width = "100vw"
container.style.height = "100vh"
container.style.background = "black"

// header

const header = document.createElement("h1")
header.innerText = "Palindrome Checker"
header.style.width = "100vw"
header.style.height = "5rem"
header.style.marginTop = "2rem"
header.style.marginBottom = "2rem"
header.style.color = "red"
header.style.fontSize = "5rem"
header.style.display = "flex"
header.style.justifyContent = "center"
header.style.alignItems = " center"

container.append(header)

// Palindrome

let palindromeContainer = document.createElement("section")
palindromeContainer.setAttribute("id", "palindromeContainer")
palindromeContainer.style.width = "100vw"
palindromeContainer.style.height = "40rem"
palindromeContainer.style.display = "flex"
palindromeContainer.style.flexDirection = "column"
palindromeContainer.style.justifyContent = "center"
palindromeContainer.style.alignItems = "center"

let form = document.createElement("form")

let input = document.createElement("input")
input.setAttribute("id", "input")
input.setAttribute("name", "input")
input.setAttribute("placeHolder", "Enter a word to check if it is a Palindrome")
input.style.height = "4rem"
input.style.width = "20rem"
input.style.border = ".5rem solid goldenRod"

form.append(input)

let submitBtn = document.createElement("button")
submitBtn.setAttribute("type", "submit")
submitBtn.innerText = "Click"
submitBtn.style.background = "goldenrod"
submitBtn.style.width = "10rem"
submitBtn.style.height = "4rem"


form.append(submitBtn)

palindromeContainer.append(form)

let resultDiv = document.createElement("div")
resultDiv.setAttribute("id", "result")
resultDiv.style.fontSize = "2rem"
resultDiv.style.backgroundColor = "white"
resultDiv.style.height = "5rem"
resultDiv.style.width = "30rem"
resultDiv.style.display = "flex"
resultDiv.style.justifyContent = "center"
resultDiv.style.alignItems = "center"
resultDiv.innerHTML = "Enter a valid word"
palindromeContainer.append(resultDiv)

// const button = document.getElementById("check-btn")

let state = {
  input: "",
  result: ""
};

input.value = state.input

const setState = (newState) => Object.assign(state, newState);

const handleInput = (e) => {
  let { name, value } = e.target

  setState({
    ...state,
    [name]: value,
  })

  render()
}

const checkPalindrome = (e) => {
  e.preventDefault()
  let result = ""

  const alphaNumericOnly = state.input.toLowerCase().match(/[a-z0-9]/ig);
  if (state.input === "") {
    alert("Please input a value")
  }
  else {
    if (alphaNumericOnly.join("") === alphaNumericOnly.reverse().join("")) {
      result = `${state.input} is a palindrome`
    }
    else {
      result = `${state.input} is not a palindrome`
    }
  }

  setState({
    ...state,
    input: "",
    result,
  });

  render()
}

const render = () => {
  input.value = state.input
  resultDiv.innerText = state.result
}
input.addEventListener("input", (input) => handleInput(input));

form.addEventListener("submit", checkPalindrome)

container.append(palindromeContainer)