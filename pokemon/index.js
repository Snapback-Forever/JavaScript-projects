const container = document.getElementById("mainContainer")
container.setAttribute("id", "container")
container.style.width = "100%"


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

// pokemon code

const input = document.getElementById("search-input")
input.addEventListener("input", (e) => handleInput(e))
const button1 = document.getElementById("search-button");
const pokemonStats = document.getElementById("pokemonStats")

let state = {
  input: "",
  result: {}
}

const setState = (newState) => Object.assign(state, newState)

const handleInput = (e) => {
  let { name, value } = e.target
  setState({
    ...state,
    [name]: value
  })
}

const getPokemon = () => {
  if (parseInt(state.input)) {
    let pokemonToFind = pokemon.filter(pkmn => pkmn.id === parseInt(state.input))
    if (pokemonToFind.length > 0) {
      async function getPokemonByNumber() {

        const url = pokemonToFind[0].url;
        try {
          const response = await fetch(url);
          if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
          }

          const json = await response.json();
          // console.log(json);
          setState({
            ...state,
            input: "",
            result: json
          })
          render()
        } catch (error) {
          console.error(error.message);

        }
      }
      getPokemonByNumber()

    } else {
      alert("No pokemon found")
    }
  } else if (!parseInt(state.input)) {
    let pokemonToFind = pokemon.filter(pkmn => pkmn.name === state.input.toLowerCase())
    if (pokemonToFind.length > 0) {
      async function getPokemonByName() {

        const url = "https://example.org/products.json";
        try {
          const response = await fetch(url);
          if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
          }

          const json = await response.json();
          console.log(json);
          setState({
            ...state,
            input: "",
            result: json
          })
          render()
        } catch (error) {
          console.error(error.message);
        }
      }
      getPokemonByName()

    } else {
      alert("No pokemon found")
    }
  }
}

button1.addEventListener('click', () => getPokemon())

const render = () => {


  let card = document.createElement("div")
  card.classList.add("pokemon-card")

  let name = document.createElement("h2")
  name.classList.add("pokemon-name")
  name.innerHTML = state.result.name
  name.style.color = "purple"
  name.style.fontSize = "3rem"
  card.append(name)

  let br1 = document.createElement("br")
  card.append(br1)

  const imgP = document.createElement("img")
  imgP.setAttribute("id", "imgP")

  // grabbing a picture from the object
  imgP.setAttribute("src", pokemon.filter(card => card.id === state.result.id)[0].src)
  imgP.style.width = "10rem"
  imgP.style.height = "10rem"
  card.append(imgP)

  let idP = document.createElement("p")
  idP.classList.add("pokemon-id")
  idP.innerHTML = `<span id="stat">ID#:</span> ${state.result.id}`
  card.append(idP)

  pokemonStats.append(card)

  let weightP = document.createElement("p")
  weightP.classList.add("weight")
  weightP.innerHTML = `<span id="stat">Weight:</span> ${state.result.weight}`
  card.append(weightP)

  let heightP = document.createElement("p")
  heightP.classList.add("height")
  heightP.innerHTML = `<span id="stat">Height:</span> ${state.result.height}`
  card.append(heightP)

  pokemonStats.append(card)

  let hpP = document.createElement("p")
  hpP.classList.add("hp")
  hpP.innerHTML = `<span id="stat">Hp:</span> ${state.result.stats[0].base_stat}`
  card.append(hpP)

  pokemonStats.append(card)

  let defenseP = document.createElement("p")
  defenseP.classList.add("defense")
  defenseP.innerHTML = `<span id="stat">Defense:</span> ${state.result.stats[2].base_stat}`
  card.append(defenseP)

  pokemonStats.append(card)

  let specialDefenseP = document.createElement("p")
  specialDefenseP.classList.add("specialDefense")
  specialDefenseP.innerHTML = `<span id="stat">Special Defense:</span> ${state.result.stats[4].base_stat}`
  card.append(specialDefenseP)

  let attackP = document.createElement("p")
  attackP.classList.add("attack")
  attackP.innerHTML = `<span id="stat">Attack:</span> ${state.result.stats[1].base_stat}`
  card.append(attackP)

  pokemonStats.append(card)

  let specialAttackP = document.createElement("p")
  specialAttackP.classList.add("specialAttack")
  specialAttackP.innerHTML = `<span id="stat">Special Attack:</span> ${state.result.stats[3].base_stat}`
  card.append(specialAttackP)

  pokemonStats.append(card)

  pokemonStats.append(card)

  let speedP = document.createElement("p")
  speedP.classList.add("speed")
  speedP.innerHTML = `<span id="stat">Speed:</span> ${state.result.stats[5].base_stat}`
  card.append(speedP)

  pokemonStats.append(card)

  const typeHeader = document.createElement("p")
  typeHeader.innerHTML = `<span id="stat"><u>Elemental Attributes:</u></span>`
  card.append(typeHeader)

  let typeUL = document.createElement("ul")
  typeUL.classList.add("type")
  state.result.types.forEach(type => {
    let li = document.createElement("li")
    li.innerText = type.type.name
    typeUL.append(li)
  })

  card.append(typeUL)

  pokemonStats.append(card)

}




