const pokemon = [
    {
        id: 1,
        name: "bulbasaur",
        src: "./pictures/bulbasaur.jpg",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1/"

    },
    {
        id: 2,
        name: "ivysaur",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/2/"

    },
    {
        id: 3,
        name: "venusaur",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/3/"

    },
    {
        id: 4,
        name: "charmander",
        src: "./pictures/charmander.jpg",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/4/"

    },
    {
        id: 5,
        name: "charmeleon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/5/"

    },
    {
        id: 6,
        name: "charizard",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/6/"

    },
    {
        id: 7,
        name: "squirtle",
        src: "./pictures/squirtle.jpg",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/7/"

    },
    {
        id: 8,
        name: "wartortle",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/8/"

    },
    {
        id: 9,
        name: "blastoise",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/9/"

    },
    {
        id: 10,
        name: "caterpie",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10/"

    },
    {
        id: 11,
        name: "metapod",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/11/"

    },
    {
        id: 12,
        name: "butterfree",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/12/"

    },
    {
        id: 13,
        name: "weedle",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/13/"

    },
    {
        id: 14,
        name: "kakuna",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/14/"

    },
    {
        id: 15,
        name: "beedrill",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/15/"

    },
    {
        id: 16,
        name: "pidgey",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/16/"

    },
    {
        id: 17,
        name: "pidgeotto",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/17/"

    },
    {
        id: 18,
        name: "pidgeot",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/18/"

    },
    {
        id: 19,
        name: "rattata",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/19/"

    },
    {
        id: 20,
        name: "raticate",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/20/"

    },
    {
        id: 21,
        name: "spearow",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/21/"

    },
    {
        id: 22,
        name: "fearow",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/22/"

    },
    {
        id: 23,
        name: "ekans",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/23/"

    },
    {
        id: 24,
        name: "arbok",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/24/"

    },
    {
        id: 25,
        name: "pikachu",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/25/"

    },
    {
        id: 26,
        name: "raichu",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/26/"

    },
    {
        id: 27,
        name: "sandshrew",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/27/"

    },
    {
        id: 28,
        name: "sandslash",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/28/"

    },
    {
        id: 29,
        name: "nidoran-f",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/29/"

    },
    {
        id: 30,
        name: "nidorina",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/30/"

    },
    {
        id: 31,
        name: "nidoqueen",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/31/"

    },
    {
        id: 32,
        name: "nidoran-m",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/32/"

    },
    {
        id: 33,
        name: "nidorino",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/33/"

    },
    {
        id: 34,
        name: "nidoking",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/34/"

    },
    {
        id: 35,
        name: "clefairy",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/35/"

    },
    {
        id: 36,
        name: "clefable",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/36/"

    },
    {
        id: 37,
        name: "vulpix",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/37/"

    },
    {
        id: 38,
        name: "ninetales",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/38/"

    },
    {
        id: 39,
        name: "jigglypuff",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/39/"

    },
    {
        id: 40,
        name: "wigglytuff",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/40/"

    },
    {
        id: 41,
        name: "zubat",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/41/"

    },
    {
        id: 42,
        name: "golbat",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/42/"

    },
    {
        id: 43,
        name: "oddish",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/43/"

    },
    {
        id: 44,
        name: "gloom",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/44/"

    },
    {
        id: 45,
        name: "vileplume",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/45/"

    },
    {
        id: 46,
        name: "paras",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/46/"

    },
    {
        id: 47,
        name: "parasect",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/47/"

    },
    {
        id: 48,
        name: "venonat",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/48/"

    },
    {
        id: 49,
        name: "venomoth",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/49/"

    },
    {
        id: 50,
        name: "diglett",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/50/"

    },
    {
        id: 51,
        name: "dugtrio",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/51/"

    },
    {
        id: 52,
        name: "meowth",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/52/"

    },
    {
        id: 53,
        name: "persian",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/53/"

    },
    {
        id: 54,
        name: "psyduck",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/54/"

    },
    {
        id: 55,
        name: "golduck",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/55/"

    },
    {
        id: 56,
        name: "mankey",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/56/"

    },
    {
        id: 57,
        name: "primeape",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/57/"

    },
    {
        id: 58,
        name: "growlithe",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/58/"

    },
    {
        id: 59,
        name: "arcanine",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/59/"

    },
    {
        id: 60,
        name: "poliwag",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/60/"

    },
    {
        id: 61,
        name: "poliwhirl",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/61/"

    },
    {
        id: 62,
        name: "poliwrath",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/62/"

    },
    {
        id: 63,
        name: "abra",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/63/"

    },
    {
        id: 64,
        name: "kadabra",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/64/"

    },
    {
        id: 65,
        name: "alakazam",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/65/"

    },
    {
        id: 66,
        name: "machop",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/66/"

    },
    {
        id: 67,
        name: "machoke",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/67/"

    },
    {
        id: 68,
        name: "machamp",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/68/"

    },
    {
        id: 69,
        name: "bellsprout",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/69/"

    },
    {
        id: 70,
        name: "weepinbell",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/70/"

    },
    {
        id: 71,
        name: "victreebel",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/71/"

    },
    {
        id: 72,
        name: "tentacool",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/72/"

    },
    {
        id: 73,
        name: "tentacruel",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/73/"

    },
    {
        id: 74,
        name: "geodude",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/74/"

    },
    {
        id: 75,
        name: "graveler",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/75/"

    },
    {
        id: 76,
        name: "golem",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/76/"

    },
    {
        id: 77,
        name: "ponyta",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/77/"

    },
    {
        id: 78,
        name: "rapidash",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/78/"

    },
    {
        id: 79,
        name: "slowpoke",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/79/"

    },
    {
        id: 80,
        name: "slowbro",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/80/"

    },
    {
        id: 81,
        name: "magnemite",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/81/"

    },
    {
        id: 82,
        name: "magneton",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/82/"

    },
    {
        id: 83,
        name: "farfetchd",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/83/"

    },
    {
        id: 84,
        name: "doduo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/84/"

    },
    {
        id: 85,
        name: "dodrio",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/85/"

    },
    {
        id: 86,
        name: "seel",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/86/"

    },
    {
        id: 87,
        name: "dewgong",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/87/"

    },
    {
        id: 88,
        name: "grimer",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/88/"

    },
    {
        id: 89,
        name: "muk",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/89/"

    },
    {
        id: 90,
        name: "shellder",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/90/"

    },
    {
        id: 91,
        name: "cloyster",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/91/"

    },
    {
        id: 92,
        name: "gastly",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/92/"

    },
    {
        id: 93,
        name: "haunter",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/93/"

    },
    {
        id: 94,
        name: "gengar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/94/"

    },
    {
        id: 95,
        name: "onix",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/95/"

    },
    {
        id: 96,
        name: "drowzee",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/96/"

    },
    {
        id: 97,
        name: "hypno",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/97/"

    },
    {
        id: 98,
        name: "krabby",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/98/"

    },
    {
        id: 99,
        name: "kingler",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/99/"

    },
    {
        id: 100,
        name: "voltorb",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/100/"

    },
    {
        id: 101,
        name: "electrode",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/101/"

    },
    {
        id: 102,
        name: "exeggcute",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/102/"

    },
    {
        id: 103,
        name: "exeggutor",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/103/"

    },
    {
        id: 104,
        name: "cubone",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/104/"

    },
    {
        id: 105,
        name: "marowak",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/105/"

    },
    {
        id: 106,
        name: "hitmonlee",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/106/"

    },
    {
        id: 107,
        name: "hitmonchan",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/107/"

    },
    {
        id: 108,
        name: "lickitung",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/108/"

    },
    {
        id: 109,
        name: "koffing",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/109/"

    },
    {
        id: 110,
        name: "weezing",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/110/"

    },
    {
        id: 111,
        name: "rhyhorn",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/111/"

    },
    {
        id: 112,
        name: "rhydon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/112/"

    },
    {
        id: 113,
        name: "chansey",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/113/"

    },
    {
        id: 114,
        name: "tangela",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/114/"

    },
    {
        id: 115,
        name: "kangaskhan",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/115/"

    },
    {
        id: 116,
        name: "horsea",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/116/"

    },
    {
        id: 117,
        name: "seadra",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/117/"

    },
    {
        id: 118,
        name: "goldeen",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/118/"

    },
    {
        id: 119,
        name: "seaking",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/119/"

    },
    {
        id: 120,
        name: "staryu",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/120/"

    },
    {
        id: 121,
        name: "starmie",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/121/"

    },
    {
        id: 122,
        name: "mr-mime",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/122/"

    },
    {
        id: 123,
        name: "scyther",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/123/"

    },
    {
        id: 124,
        name: "jynx",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/124/"

    },
    {
        id: 125,
        name: "electabuzz",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/125/"

    },
    {
        id: 126,
        name: "magmar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/126/"

    },
    {
        id: 127,
        name: "pinsir",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/127/"

    },
    {
        id: 128,
        name: "tauros",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/128/"

    },
    {
        id: 129,
        name: "magikarp",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/129/"

    },
    {
        id: 130,
        name: "gyarados",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/130/"

    },
    {
        id: 131,
        name: "lapras",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/131/"

    },
    {
        id: 132,
        name: "ditto",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/132/"

    },
    {
        id: 133,
        name: "eevee",
        src: "./pictures/eevee.jpg",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/133/"

    },
    {
        id: 134,
        name: "vaporeon",
        src: "./pictures/vaporeon.jpg",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/134/"

    },
    {
        id: 135,
        name: "jolteon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/135/"

    },
    {
        id: 136,
        name: "flareon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/136/"

    },
    {
        id: 137,
        name: "porygon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/137/"

    },
    {
        id: 138,
        name: "omanyte",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/138/"

    },
    {
        id: 139,
        name: "omastar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/139/"

    },
    {
        id: 140,
        name: "kabuto",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/140/"

    },
    {
        id: 141,
        name: "kabutops",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/141/"

    },
    {
        id: 142,
        name: "aerodactyl",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/142/"

    },
    {
        id: 143,
        name: "snorlax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/143/"

    },
    {
        id: 144,
        name: "articuno",
        src: "./pictures/144.jpg",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/144/"

    },
    {
        id: 145,
        name: "zapdos",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/145/"

    },
    {
        id: 146,
        name: "moltres",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/146/"

    },
    {
        id: 147,
        name: "dratini",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/147/"

    },
    {
        id: 148,
        name: "dragonair",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/148/"

    },
    {
        id: 149,
        name: "dragonite",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/149/"

    },
    {
        id: 150,
        name: "mewtwo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/150/"

    },
    {
        id: 151,
        name: "mew",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/151/"

    },
    {
        id: 152,
        name: "chikorita",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/152/"

    },
    {
        id: 153,
        name: "bayleef",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/153/"

    },
    {
        id: 154,
        name: "meganium",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/154/"

    },
    {
        id: 155,
        name: "cyndaquil",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/155/"

    },
    {
        id: 156,
        name: "quilava",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/156/"

    },
    {
        id: 157,
        name: "typhlosion",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/157/"

    },
    {
        id: 158,
        name: "totodile",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/158/"

    },
    {
        id: 159,
        name: "croconaw",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/159/"

    },
    {
        id: 160,
        name: "feraligatr",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/160/"

    },
    {
        id: 161,
        name: "sentret",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/161/"

    },
    {
        id: 162,
        name: "furret",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/162/"

    },
    {
        id: 163,
        name: "hoothoot",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/163/"

    },
    {
        id: 164,
        name: "noctowl",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/164/"

    },
    {
        id: 165,
        name: "ledyba",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/165/"

    },
    {
        id: 166,
        name: "ledian",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/166/"

    },
    {
        id: 167,
        name: "spinarak",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/167/"

    },
    {
        id: 168,
        name: "ariados",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/168/"

    },
    {
        id: 169,
        name: "crobat",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/169/"

    },
    {
        id: 170,
        name: "chinchou",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/170/"

    },
    {
        id: 171,
        name: "lanturn",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/171/"

    },
    {
        id: 172,
        name: "pichu",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/172/"

    },
    {
        id: 173,
        name: "cleffa",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/173/"

    },
    {
        id: 174,
        name: "igglybuff",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/174/"

    },
    {
        id: 175,
        name: "togepi",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/175/"

    },
    {
        id: 176,
        name: "togetic",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/176/"

    },
    {
        id: 177,
        name: "natu",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/177/"

    },
    {
        id: 178,
        name: "xatu",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/178/"

    },
    {
        id: 179,
        name: "mareep",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/179/"

    },
    {
        id: 180,
        name: "flaaffy",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/180/"

    },
    {
        id: 181,
        name: "ampharos",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/181/"

    },
    {
        id: 182,
        name: "bellossom",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/182/"

    },
    {
        id: 183,
        name: "marill",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/183/"

    },
    {
        id: 184,
        name: "azumarill",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/184/"

    },
    {
        id: 185,
        name: "sudowoodo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/185/"

    },
    {
        id: 186,
        name: "politoed",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/186/"

    },
    {
        id: 187,
        name: "hoppip",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/187/"

    },
    {
        id: 188,
        name: "skiploom",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/188/"

    },
    {
        id: 189,
        name: "jumpluff",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/189/"

    },
    {
        id: 190,
        name: "aipom",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/190/"

    },
    {
        id: 191,
        name: "sunkern",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/191/"

    },
    {
        id: 192,
        name: "sunflora",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/192/"

    },
    {
        id: 193,
        name: "yanma",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/193/"

    },
    {
        id: 194,
        name: "wooper",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/194/"

    },
    {
        id: 195,
        name: "quagsire",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/195/"

    },
    {
        id: 196,
        name: "espeon",
        src: "./pictures/espeon.jpg",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/196/"

    },
    {
        id: 197,
        name: "umbreon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/197/"

    },
    {
        id: 198,
        name: "murkrow",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/198/"

    },
    {
        id: 199,
        name: "slowking",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/199/"

    },
    {
        id: 200,
        name: "misdreavus",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/200/"

    },
    {
        id: 201,
        name: "unown",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/201/"

    },
    {
        id: 202,
        name: "wobbuffet",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/202/"

    },
    {
        id: 203,
        name: "girafarig",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/203/"

    },
    {
        id: 204,
        name: "pineco",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/204/"

    },
    {
        id: 205,
        name: "forretress",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/205/"

    },
    {
        id: 206,
        name: "dunsparce",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/206/"

    },
    {
        id: 207,
        name: "gligar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/207/"

    },
    {
        id: 208,
        name: "steelix",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/208/"

    },
    {
        id: 209,
        name: "snubbull",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/209/"

    },
    {
        id: 210,
        name: "granbull",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/210/"

    },
    {
        id: 211,
        name: "qwilfish",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/211/"

    },
    {
        id: 212,
        name: "scizor",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/212/"

    },
    {
        id: 213,
        name: "shuckle",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/213/"

    },
    {
        id: 214,
        name: "heracross",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/214/"

    },
    {
        id: 215,
        name: "sneasel",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/215/"

    },
    {
        id: 216,
        name: "teddiursa",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/216/"

    },
    {
        id: 217,
        name: "ursaring",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/217/"

    },
    {
        id: 218,
        name: "slugma",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/218/"

    },
    {
        id: 219,
        name: "magcargo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/219/"

    },
    {
        id: 220,
        name: "swinub",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/220/"

    },
    {
        id: 221,
        name: "piloswine",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/221/"

    },
    {
        id: 222,
        name: "corsola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/222/"

    },
    {
        id: 223,
        name: "remoraid",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/223/"

    },
    {
        id: 224,
        name: "octillery",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/224/"

    },
    {
        id: 225,
        name: "delibird",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/225/"

    },
    {
        id: 226,
        name: "mantine",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/226/"

    },
    {
        id: 227,
        name: "skarmory",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/227/"

    },
    {
        id: 228,
        name: "houndour",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/228/"

    },
    {
        id: 229,
        name: "houndoom",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/229/"

    },
    {
        id: 230,
        name: "kingdra",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/230/"

    },
    {
        id: 231,
        name: "phanpy",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/231/"

    },
    {
        id: 232,
        name: "donphan",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/232/"

    },
    {
        id: 233,
        name: "porygon2",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/233/"

    },
    {
        id: 234,
        name: "stantler",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/234/"

    },
    {
        id: 235,
        name: "smeargle",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/235/"

    },
    {
        id: 236,
        name: "tyrogue",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/236/"

    },
    {
        id: 237,
        name: "hitmontop",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/237/"

    },
    {
        id: 238,
        name: "smoochum",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/238/"

    },
    {
        id: 239,
        name: "elekid",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/239/"

    },
    {
        id: 240,
        name: "magby",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/240/"

    },
    {
        id: 241,
        name: "miltank",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/241/"

    },
    {
        id: 242,
        name: "blissey",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/242/"

    },
    {
        id: 243,
        name: "raikou",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/243/"

    },
    {
        id: 244,
        name: "entei",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/244/"

    },
    {
        id: 245,
        name: "suicune",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/245/"

    },
    {
        id: 246,
        name: "larvitar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/246/"

    },
    {
        id: 247,
        name: "pupitar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/247/"

    },
    {
        id: 248,
        name: "tyranitar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/248/"

    },
    {
        id: 249,
        name: "lugia",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/249/"

    },
    {
        id: 250,
        name: "ho-oh",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/250/"

    },
    {
        id: 251,
        name: "celebi",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/251/"

    },
    {
        id: 252,
        name: "treecko",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/252/"

    },
    {
        id: 253,
        name: "grovyle",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/253/"

    },
    {
        id: 254,
        name: "sceptile",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/254/"

    },
    {
        id: 255,
        name: "torchic",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/255/"

    },
    {
        id: 256,
        name: "combusken",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/256/"

    },
    {
        id: 257,
        name: "blaziken",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/257/"

    },
    {
        id: 258,
        name: "mudkip",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/258/"

    },
    {
        id: 259,
        name: "marshtomp",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/259/"

    },
    {
        id: 260,
        name: "swampert",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/260/"

    },
    {
        id: 261,
        name: "poochyena",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/261/"

    },
    {
        id: 262,
        name: "mightyena",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/262/"

    },
    {
        id: 263,
        name: "zigzagoon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/263/"

    },
    {
        id: 264,
        name: "linoone",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/264/"

    },
    {
        id: 265,
        name: "wurmple",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/265/"

    },
    {
        id: 266,
        name: "silcoon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/266/"

    },
    {
        id: 267,
        name: "beautifly",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/267/"

    },
    {
        id: 268,
        name: "cascoon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/268/"

    },
    {
        id: 269,
        name: "dustox",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/269/"

    },
    {
        id: 270,
        name: "lotad",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/270/"

    },
    {
        id: 271,
        name: "lombre",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/271/"

    },
    {
        id: 272,
        name: "ludicolo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/272/"

    },
    {
        id: 273,
        name: "seedot",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/273/"

    },
    {
        id: 274,
        name: "nuzleaf",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/274/"

    },
    {
        id: 275,
        name: "shiftry",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/275/"

    },
    {
        id: 276,
        name: "taillow",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/276/"

    },
    {
        id: 277,
        name: "swellow",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/277/"

    },
    {
        id: 278,
        name: "wingull",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/278/"

    },
    {
        id: 279,
        name: "pelipper",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/279/"

    },
    {
        id: 280,
        name: "ralts",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/280/"

    },
    {
        id: 281,
        name: "kirlia",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/281/"

    },
    {
        id: 282,
        name: "gardevoir",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/282/"

    },
    {
        id: 283,
        name: "surskit",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/283/"

    },
    {
        id: 284,
        name: "masquerain",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/284/"

    },
    {
        id: 285,
        name: "shroomish",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/285/"

    },
    {
        id: 286,
        name: "breloom",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/286/"

    },
    {
        id: 287,
        name: "slakoth",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/287/"

    },
    {
        id: 288,
        name: "vigoroth",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/288/"

    },
    {
        id: 289,
        name: "slaking",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/289/"

    },
    {
        id: 290,
        name: "nincada",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/290/"

    },
    {
        id: 291,
        name: "ninjask",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/291/"

    },
    {
        id: 292,
        name: "shedinja",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/292/"

    },
    {
        id: 293,
        name: "whismur",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/293/"

    },
    {
        id: 294,
        name: "loudred",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/294/"

    },
    {
        id: 295,
        name: "exploud",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/295/"

    },
    {
        id: 296,
        name: "makuhita",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/296/"

    },
    {
        id: 297,
        name: "hariyama",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/297/"

    },
    {
        id: 298,
        name: "azurill",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/298/"

    },
    {
        id: 299,
        name: "nosepass",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/299/"

    },
    {
        id: 300,
        name: "skitty",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/300/"

    },
    {
        id: 301,
        name: "delcatty",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/301/"

    },
    {
        id: 302,
        name: "sableye",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/302/"

    },
    {
        id: 303,
        name: "mawile",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/303/"

    },
    {
        id: 304,
        name: "aron",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/304/"

    },
    {
        id: 305,
        name: "lairon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/305/"

    },
    {
        id: 306,
        name: "aggron",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/306/"

    },
    {
        id: 307,
        name: "meditite",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/307/"

    },
    {
        id: 308,
        name: "medicham",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/308/"

    },
    {
        id: 309,
        name: "electrike",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/309/"

    },
    {
        id: 310,
        name: "manectric",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/310/"

    },
    {
        id: 311,
        name: "plusle",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/311/"

    },
    {
        id: 312,
        name: "minun",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/312/"

    },
    {
        id: 313,
        name: "volbeat",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/313/"

    },
    {
        id: 314,
        name: "illumise",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/314/"

    },
    {
        id: 315,
        name: "roselia",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/315/"

    },
    {
        id: 316,
        name: "gulpin",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/316/"

    },
    {
        id: 317,
        name: "swalot",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/317/"

    },
    {
        id: 318,
        name: "carvanha",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/318/"

    },
    {
        id: 319,
        name: "sharpedo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/319/"

    },
    {
        id: 320,
        name: "wailmer",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/320/"

    },
    {
        id: 321,
        name: "wailord",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/321/"

    },
    {
        id: 322,
        name: "numel",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/322/"

    },
    {
        id: 323,
        name: "camerupt",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/323/"

    },
    {
        id: 324,
        name: "torkoal",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/324/"

    },
    {
        id: 325,
        name: "spoink",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/325/"

    },
    {
        id: 326,
        name: "grumpig",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/326/"

    },
    {
        id: 327,
        name: "spinda",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/327/"

    },
    {
        id: 328,
        name: "trapinch",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/328/"

    },
    {
        id: 329,
        name: "vibrava",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/329/"

    },
    {
        id: 330,
        name: "flygon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/330/"

    },
    {
        id: 331,
        name: "cacnea",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/331/"

    },
    {
        id: 332,
        name: "cacturne",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/332/"

    },
    {
        id: 333,
        name: "swablu",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/333/"

    },
    {
        id: 334,
        name: "altaria",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/334/"

    },
    {
        id: 335,
        name: "zangoose",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/335/"

    },
    {
        id: 336,
        name: "seviper",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/336/"

    },
    {
        id: 337,
        name: "lunatone",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/337/"

    },
    {
        id: 338,
        name: "solrock",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/338/"

    },
    {
        id: 339,
        name: "barboach",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/339/"

    },
    {
        id: 340,
        name: "whiscash",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/340/"

    },
    {
        id: 341,
        name: "corphish",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/341/"

    },
    {
        id: 342,
        name: "crawdaunt",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/342/"

    },
    {
        id: 343,
        name: "baltoy",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/343/"

    },
    {
        id: 344,
        name: "claydol",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/344/"

    },
    {
        id: 345,
        name: "lileep",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/345/"

    },
    {
        id: 346,
        name: "cradily",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/346/"

    },
    {
        id: 347,
        name: "anorith",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/347/"

    },
    {
        id: 348,
        name: "armaldo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/348/"

    },
    {
        id: 349,
        name: "feebas",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/349/"

    },
    {
        id: 350,
        name: "milotic",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/350/"

    },
    {
        id: 351,
        name: "castform",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/351/"

    },
    {
        id: 352,
        name: "kecleon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/352/"

    },
    {
        id: 353,
        name: "shuppet",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/353/"

    },
    {
        id: 354,
        name: "banette",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/354/"

    },
    {
        id: 355,
        name: "duskull",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/355/"

    },
    {
        id: 356,
        name: "dusclops",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/356/"

    },
    {
        id: 357,
        name: "tropius",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/357/"

    },
    {
        id: 358,
        name: "chimecho",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/358/"

    },
    {
        id: 359,
        name: "absol",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/359/"

    },
    {
        id: 360,
        name: "wynaut",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/360/"

    },
    {
        id: 361,
        name: "snorunt",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/361/"

    },
    {
        id: 362,
        name: "glalie",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/362/"

    },
    {
        id: 363,
        name: "spheal",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/363/"

    },
    {
        id: 364,
        name: "sealeo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/364/"

    },
    {
        id: 365,
        name: "walrein",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/365/"

    },
    {
        id: 366,
        name: "clamperl",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/366/"

    },
    {
        id: 367,
        name: "huntail",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/367/"

    },
    {
        id: 368,
        name: "gorebyss",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/368/"

    },
    {
        id: 369,
        name: "relicanth",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/369/"

    },
    {
        id: 370,
        name: "luvdisc",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/370/"

    },
    {
        id: 371,
        name: "bagon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/371/"

    },
    {
        id: 372,
        name: "shelgon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/372/"

    },
    {
        id: 373,
        name: "salamence",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/373/"

    },
    {
        id: 374,
        name: "beldum",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/374/"

    },
    {
        id: 375,
        name: "metang",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/375/"

    },
    {
        id: 376,
        name: "metagross",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/376/"

    },
    {
        id: 377,
        name: "regirock",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/377/"

    },
    {
        id: 378,
        name: "regice",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/378/"

    },
    {
        id: 379,
        name: "registeel",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/379/"

    },
    {
        id: 380,
        name: "latias",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/380/"

    },
    {
        id: 381,
        name: "latios",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/381/"

    },
    {
        id: 382,
        name: "kyogre",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/382/"

    },
    {
        id: 383,
        name: "groudon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/383/"

    },
    {
        id: 384,
        name: "rayquaza",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/384/"

    },
    {
        id: 385,
        name: "jirachi",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/385/"

    },
    {
        id: 386,
        name: "deoxys-normal",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/386/"

    },
    {
        id: 387,
        name: "turtwig",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/387/"

    },
    {
        id: 388,
        name: "grotle",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/388/"

    },
    {
        id: 389,
        name: "torterra",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/389/"

    },
    {
        id: 390,
        name: "chimchar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/390/"

    },
    {
        id: 391,
        name: "monferno",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/391/"

    },
    {
        id: 392,
        name: "infernape",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/392/"

    },
    {
        id: 393,
        name: "piplup",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/393/"

    },
    {
        id: 394,
        name: "prinplup",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/394/"

    },
    {
        id: 395,
        name: "empoleon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/395/"

    },
    {
        id: 396,
        name: "starly",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/396/"

    },
    {
        id: 397,
        name: "staravia",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/397/"

    },
    {
        id: 398,
        name: "staraptor",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/398/"

    },
    {
        id: 399,
        name: "bidoof",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/399/"

    },
    {
        id: 400,
        name: "bibarel",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/400/"

    },
    {
        id: 401,
        name: "kricketot",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/401/"

    },
    {
        id: 402,
        name: "kricketune",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/402/"

    },
    {
        id: 403,
        name: "shinx",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/403/"

    },
    {
        id: 404,
        name: "luxio",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/404/"

    },
    {
        id: 405,
        name: "luxray",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/405/"

    },
    {
        id: 406,
        name: "budew",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/406/"

    },
    {
        id: 407,
        name: "roserade",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/407/"

    },
    {
        id: 408,
        name: "cranidos",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/408/"

    },
    {
        id: 409,
        name: "rampardos",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/409/"

    },
    {
        id: 410,
        name: "shieldon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/410/"

    },
    {
        id: 411,
        name: "bastiodon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/411/"

    },
    {
        id: 412,
        name: "burmy",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/412/"

    },
    {
        id: 413,
        name: "wormadam-plant",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/413/"

    },
    {
        id: 414,
        name: "mothim",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/414/"

    },
    {
        id: 415,
        name: "combee",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/415/"

    },
    {
        id: 416,
        name: "vespiquen",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/416/"

    },
    {
        id: 417,
        name: "pachirisu",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/417/"

    },
    {
        id: 418,
        name: "buizel",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/418/"

    },
    {
        id: 419,
        name: "floatzel",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/419/"

    },
    {
        id: 420,
        name: "cherubi",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/420/"

    },
    {
        id: 421,
        name: "cherrim",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/421/"

    },
    {
        id: 422,
        name: "shellos",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/422/"

    },
    {
        id: 423,
        name: "gastrodon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/423/"

    },
    {
        id: 424,
        name: "ambipom",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/424/"

    },
    {
        id: 425,
        name: "drifloon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/425/"

    },
    {
        id: 426,
        name: "drifblim",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/426/"

    },
    {
        id: 427,
        name: "buneary",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/427/"

    },
    {
        id: 428,
        name: "lopunny",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/428/"

    },
    {
        id: 429,
        name: "mismagius",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/429/"

    },
    {
        id: 430,
        name: "honchkrow",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/430/"

    },
    {
        id: 431,
        name: "glameow",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/431/"

    },
    {
        id: 432,
        name: "purugly",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/432/"

    },
    {
        id: 433,
        name: "chingling",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/433/"

    },
    {
        id: 434,
        name: "stunky",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/434/"

    },
    {
        id: 435,
        name: "skuntank",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/435/"

    },
    {
        id: 436,
        name: "bronzor",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/436/"

    },
    {
        id: 437,
        name: "bronzong",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/437/"

    },
    {
        id: 438,
        name: "bonsly",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/438/"

    },
    {
        id: 439,
        name: "mime-jr",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/439/"

    },
    {
        id: 440,
        name: "happiny",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/440/"

    },
    {
        id: 441,
        name: "chatot",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/441/"

    },
    {
        id: 442,
        name: "spiritomb",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/442/"

    },
    {
        id: 443,
        name: "gible",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/443/"

    },
    {
        id: 444,
        name: "gabite",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/444/"

    },
    {
        id: 445,
        name: "garchomp",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/445/"

    },
    {
        id: 446,
        name: "munchlax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/446/"

    },
    {
        id: 447,
        name: "riolu",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/447/"

    },
    {
        id: 448,
        name: "lucario",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/448/"

    },
    {
        id: 449,
        name: "hippopotas",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/449/"

    },
    {
        id: 450,
        name: "hippowdon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/450/"

    },
    {
        id: 451,
        name: "skorupi",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/451/"

    },
    {
        id: 452,
        name: "drapion",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/452/"

    },
    {
        id: 453,
        name: "croagunk",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/453/"

    },
    {
        id: 454,
        name: "toxicroak",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/454/"

    },
    {
        id: 455,
        name: "carnivine",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/455/"

    },
    {
        id: 456,
        name: "finneon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/456/"

    },
    {
        id: 457,
        name: "lumineon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/457/"

    },
    {
        id: 458,
        name: "mantyke",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/458/"

    },
    {
        id: 459,
        name: "snover",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/459/"

    },
    {
        id: 460,
        name: "abomasnow",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/460/"

    },
    {
        id: 461,
        name: "weavile",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/461/"

    },
    {
        id: 462,
        name: "magnezone",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/462/"

    },
    {
        id: 463,
        name: "lickilicky",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/463/"

    },
    {
        id: 464,
        name: "rhyperior",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/464/"

    },
    {
        id: 465,
        name: "tangrowth",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/465/"

    },
    {
        id: 466,
        name: "electivire",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/466/"

    },
    {
        id: 467,
        name: "magmortar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/467/"

    },
    {
        id: 468,
        name: "togekiss",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/468/"

    },
    {
        id: 469,
        name: "yanmega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/469/"

    },
    {
        id: 470,
        name: "leafeon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/470/"

    },
    {
        id: 471,
        name: "glaceon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/471/"

    },
    {
        id: 472,
        name: "gliscor",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/472/"

    },
    {
        id: 473,
        name: "mamoswine",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/473/"

    },
    {
        id: 474,
        name: "porygon-z",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/474/"

    },
    {
        id: 475,
        name: "gallade",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/475/"

    },
    {
        id: 476,
        name: "probopass",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/476/"

    },
    {
        id: 477,
        name: "dusknoir",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/477/"

    },
    {
        id: 478,
        name: "froslass",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/478/"

    },
    {
        id: 479,
        name: "rotom",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/479/"

    },
    {
        id: 480,
        name: "uxie",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/480/"

    },
    {
        id: 481,
        name: "mesprit",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/481/"

    },
    {
        id: 482,
        name: "azelf",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/482/"

    },
    {
        id: 483,
        name: "dialga",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/483/"

    },
    {
        id: 484,
        name: "palkia",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/484/"

    },
    {
        id: 485,
        name: "heatran",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/485/"

    },
    {
        id: 486,
        name: "regigigas",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/486/"

    },
    {
        id: 487,
        name: "giratina-altered",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/487/"

    },
    {
        id: 488,
        name: "cresselia",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/488/"

    },
    {
        id: 489,
        name: "phione",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/489/"

    },
    {
        id: 490,
        name: "manaphy",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/490/"

    },
    {
        id: 491,
        name: "darkrai",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/491/"

    },
    {
        id: 492,
        name: "shaymin-land",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/492/"

    },
    {
        id: 493,
        name: "arceus",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/493/"

    },
    {
        id: 494,
        name: "victini",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/494/"

    },
    {
        id: 495,
        name: "snivy",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/495/"

    },
    {
        id: 496,
        name: "servine",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/496/"

    },
    {
        id: 497,
        name: "serperior",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/497/"

    },
    {
        id: 498,
        name: "tepig",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/498/"

    },
    {
        id: 499,
        name: "pignite",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/499/"

    },
    {
        id: 500,
        name: "emboar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/500/"

    },
    {
        id: 501,
        name: "oshawott",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/501/"

    },
    {
        id: 502,
        name: "dewott",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/502/"

    },
    {
        id: 503,
        name: "samurott",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/503/"

    },
    {
        id: 504,
        name: "patrat",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/504/"

    },
    {
        id: 505,
        name: "watchog",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/505/"

    },
    {
        id: 506,
        name: "lillipup",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/506/"

    },
    {
        id: 507,
        name: "herdier",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/507/"

    },
    {
        id: 508,
        name: "stoutland",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/508/"

    },
    {
        id: 509,
        name: "purrloin",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/509/"

    },
    {
        id: 510,
        name: "liepard",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/510/"

    },
    {
        id: 511,
        name: "pansage",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/511/"

    },
    {
        id: 512,
        name: "simisage",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/512/"

    },
    {
        id: 513,
        name: "pansear",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/513/"

    },
    {
        id: 514,
        name: "simisear",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/514/"

    },
    {
        id: 515,
        name: "panpour",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/515/"

    },
    {
        id: 516,
        name: "simipour",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/516/"

    },
    {
        id: 517,
        name: "munna",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/517/"

    },
    {
        id: 518,
        name: "musharna",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/518/"

    },
    {
        id: 519,
        name: "pidove",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/519/"

    },
    {
        id: 520,
        name: "tranquill",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/520/"

    },
    {
        id: 521,
        name: "unfezant",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/521/"

    },
    {
        id: 522,
        name: "blitzle",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/522/"

    },
    {
        id: 523,
        name: "zebstrika",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/523/"

    },
    {
        id: 524,
        name: "roggenrola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/524/"

    },
    {
        id: 525,
        name: "boldore",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/525/"

    },
    {
        id: 526,
        name: "gigalith",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/526/"

    },
    {
        id: 527,
        name: "woobat",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/527/"

    },
    {
        id: 528,
        name: "swoobat",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/528/"

    },
    {
        id: 529,
        name: "drilbur",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/529/"

    },
    {
        id: 530,
        name: "excadrill",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/530/"

    },
    {
        id: 531,
        name: "audino",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/531/"

    },
    {
        id: 532,
        name: "timburr",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/532/"

    },
    {
        id: 533,
        name: "gurdurr",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/533/"

    },
    {
        id: 534,
        name: "conkeldurr",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/534/"

    },
    {
        id: 535,
        name: "tympole",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/535/"

    },
    {
        id: 536,
        name: "palpitoad",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/536/"

    },
    {
        id: 537,
        name: "seismitoad",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/537/"

    },
    {
        id: 538,
        name: "throh",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/538/"

    },
    {
        id: 539,
        name: "sawk",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/539/"

    },
    {
        id: 540,
        name: "sewaddle",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/540/"

    },
    {
        id: 541,
        name: "swadloon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/541/"

    },
    {
        id: 542,
        name: "leavanny",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/542/"

    },
    {
        id: 543,
        name: "venipede",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/543/"

    },
    {
        id: 544,
        name: "whirlipede",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/544/"

    },
    {
        id: 545,
        name: "scolipede",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/545/"

    },
    {
        id: 546,
        name: "cottonee",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/546/"

    },
    {
        id: 547,
        name: "whimsicott",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/547/"

    },
    {
        id: 548,
        name: "petilil",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/548/"

    },
    {
        id: 549,
        name: "lilligant",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/549/"

    },
    {
        id: 550,
        name: "basculin-red-striped",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/550/"

    },
    {
        id: 551,
        name: "sandile",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/551/"

    },
    {
        id: 552,
        name: "krokorok",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/552/"

    },
    {
        id: 553,
        name: "krookodile",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/553/"

    },
    {
        id: 554,
        name: "darumaka",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/554/"

    },
    {
        id: 555,
        name: "darmanitan-standard",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/555/"

    },
    {
        id: 556,
        name: "maractus",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/556/"

    },
    {
        id: 557,
        name: "dwebble",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/557/"

    },
    {
        id: 558,
        name: "crustle",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/558/"

    },
    {
        id: 559,
        name: "scraggy",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/559/"

    },
    {
        id: 560,
        name: "scrafty",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/560/"

    },
    {
        id: 561,
        name: "sigilyph",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/561/"

    },
    {
        id: 562,
        name: "yamask",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/562/"

    },
    {
        id: 563,
        name: "cofagrigus",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/563/"

    },
    {
        id: 564,
        name: "tirtouga",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/564/"

    },
    {
        id: 565,
        name: "carracosta",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/565/"

    },
    {
        id: 566,
        name: "archen",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/566/"

    },
    {
        id: 567,
        name: "archeops",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/567/"

    },
    {
        id: 568,
        name: "trubbish",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/568/"

    },
    {
        id: 569,
        name: "garbodor",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/569/"

    },
    {
        id: 570,
        name: "zorua",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/570/"

    },
    {
        id: 571,
        name: "zoroark",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/571/"

    },
    {
        id: 572,
        name: "minccino",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/572/"

    },
    {
        id: 573,
        name: "cinccino",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/573/"

    },
    {
        id: 574,
        name: "gothita",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/574/"

    },
    {
        id: 575,
        name: "gothorita",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/575/"

    },
    {
        id: 576,
        name: "gothitelle",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/576/"

    },
    {
        id: 577,
        name: "solosis",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/577/"

    },
    {
        id: 578,
        name: "duosion",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/578/"

    },
    {
        id: 579,
        name: "reuniclus",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/579/"

    },
    {
        id: 580,
        name: "ducklett",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/580/"

    },
    {
        id: 581,
        name: "swanna",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/581/"

    },
    {
        id: 582,
        name: "vanillite",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/582/"

    },
    {
        id: 583,
        name: "vanillish",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/583/"

    },
    {
        id: 584,
        name: "vanilluxe",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/584/"

    },
    {
        id: 585,
        name: "deerling",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/585/"

    },
    {
        id: 586,
        name: "sawsbuck",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/586/"

    },
    {
        id: 587,
        name: "emolga",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/587/"

    },
    {
        id: 588,
        name: "karrablast",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/588/"

    },
    {
        id: 589,
        name: "escavalier",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/589/"

    },
    {
        id: 590,
        name: "foongus",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/590/"

    },
    {
        id: 591,
        name: "amoonguss",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/591/"

    },
    {
        id: 592,
        name: "frillish",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/592/"

    },
    {
        id: 593,
        name: "jellicent",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/593/"

    },
    {
        id: 594,
        name: "alomomola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/594/"

    },
    {
        id: 595,
        name: "joltik",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/595/"

    },
    {
        id: 596,
        name: "galvantula",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/596/"

    },
    {
        id: 597,
        name: "ferroseed",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/597/"

    },
    {
        id: 598,
        name: "ferrothorn",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/598/"

    },
    {
        id: 599,
        name: "klink",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/599/"

    },
    {
        id: 600,
        name: "klang",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/600/"

    },
    {
        id: 601,
        name: "klinklang",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/601/"

    },
    {
        id: 602,
        name: "tynamo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/602/"

    },
    {
        id: 603,
        name: "eelektrik",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/603/"

    },
    {
        id: 604,
        name: "eelektross",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/604/"

    },
    {
        id: 605,
        name: "elgyem",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/605/"

    },
    {
        id: 606,
        name: "beheeyem",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/606/"

    },
    {
        id: 607,
        name: "litwick",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/607/"

    },
    {
        id: 608,
        name: "lampent",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/608/"

    },
    {
        id: 609,
        name: "chandelure",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/609/"

    },
    {
        id: 610,
        name: "axew",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/610/"

    },
    {
        id: 611,
        name: "fraxure",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/611/"

    },
    {
        id: 612,
        name: "haxorus",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/612/"

    },
    {
        id: 613,
        name: "cubchoo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/613/"

    },
    {
        id: 614,
        name: "beartic",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/614/"

    },
    {
        id: 615,
        name: "cryogonal",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/615/"

    },
    {
        id: 616,
        name: "shelmet",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/616/"

    },
    {
        id: 617,
        name: "accelgor",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/617/"

    },
    {
        id: 618,
        name: "stunfisk",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/618/"

    },
    {
        id: 619,
        name: "mienfoo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/619/"

    },
    {
        id: 620,
        name: "mienshao",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/620/"

    },
    {
        id: 621,
        name: "druddigon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/621/"

    },
    {
        id: 622,
        name: "golett",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/622/"

    },
    {
        id: 623,
        name: "golurk",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/623/"

    },
    {
        id: 624,
        name: "pawniard",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/624/"

    },
    {
        id: 625,
        name: "bisharp",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/625/"

    },
    {
        id: 626,
        name: "bouffalant",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/626/"

    },
    {
        id: 627,
        name: "rufflet",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/627/"

    },
    {
        id: 628,
        name: "braviary",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/628/"

    },
    {
        id: 629,
        name: "vullaby",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/629/"

    },
    {
        id: 630,
        name: "mandibuzz",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/630/"

    },
    {
        id: 631,
        name: "heatmor",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/631/"

    },
    {
        id: 632,
        name: "durant",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/632/"

    },
    {
        id: 633,
        name: "deino",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/633/"

    },
    {
        id: 634,
        name: "zweilous",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/634/"

    },
    {
        id: 635,
        name: "hydreigon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/635/"

    },
    {
        id: 636,
        name: "larvesta",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/636/"

    },
    {
        id: 637,
        name: "volcarona",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/637/"

    },
    {
        id: 638,
        name: "cobalion",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/638/"

    },
    {
        id: 639,
        name: "terrakion",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/639/"

    },
    {
        id: 640,
        name: "virizion",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/640/"

    },
    {
        id: 641,
        name: "tornadus-incarnate",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/641/"

    },
    {
        id: 642,
        name: "thundurus-incarnate",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/642/"

    },
    {
        id: 643,
        name: "reshiram",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/643/"

    },
    {
        id: 644,
        name: "zekrom",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/644/"

    },
    {
        id: 645,
        name: "landorus-incarnate",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/645/"

    },
    {
        id: 646,
        name: "kyurem",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/646/"

    },
    {
        id: 647,
        name: "keldeo-ordinary",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/647/"

    },
    {
        id: 648,
        name: "meloetta-aria",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/648/"

    },
    {
        id: 649,
        name: "genesect",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/649/"

    },
    {
        id: 650,
        name: "chespin",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/650/"

    },
    {
        id: 651,
        name: "quilladin",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/651/"

    },
    {
        id: 652,
        name: "chesnaught",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/652/"

    },
    {
        id: 653,
        name: "fennekin",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/653/"

    },
    {
        id: 654,
        name: "braixen",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/654/"

    },
    {
        id: 655,
        name: "delphox",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/655/"

    },
    {
        id: 656,
        name: "froakie",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/656/"

    },
    {
        id: 657,
        name: "frogadier",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/657/"

    },
    {
        id: 658,
        name: "greninja",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/658/"

    },
    {
        id: 659,
        name: "bunnelby",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/659/"

    },
    {
        id: 660,
        name: "diggersby",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/660/"

    },
    {
        id: 661,
        name: "fletchling",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/661/"

    },
    {
        id: 662,
        name: "fletchinder",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/662/"

    },
    {
        id: 663,
        name: "talonflame",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/663/"

    },
    {
        id: 664,
        name: "scatterbug",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/664/"

    },
    {
        id: 665,
        name: "spewpa",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/665/"

    },
    {
        id: 666,
        name: "vivillon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/666/"

    },
    {
        id: 667,
        name: "litleo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/667/"

    },
    {
        id: 668,
        name: "pyroar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/668/"

    },
    {
        id: 669,
        name: "flabebe",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/669/"

    },
    {
        id: 670,
        name: "floette",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/670/"

    },
    {
        id: 671,
        name: "florges",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/671/"

    },
    {
        id: 672,
        name: "skiddo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/672/"

    },
    {
        id: 673,
        name: "gogoat",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/673/"

    },
    {
        id: 674,
        name: "pancham",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/674/"

    },
    {
        id: 675,
        name: "pangoro",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/675/"

    },
    {
        id: 676,
        name: "furfrou",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/676/"

    },
    {
        id: 677,
        name: "espurr",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/677/"

    },
    {
        id: 678,
        name: "meowstic-male",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/678/"

    },
    {
        id: 679,
        name: "honedge",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/679/"

    },
    {
        id: 680,
        name: "doublade",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/680/"

    },
    {
        id: 681,
        name: "aegislash-shield",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/681/"

    },
    {
        id: 682,
        name: "spritzee",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/682/"

    },
    {
        id: 683,
        name: "aromatisse",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/683/"

    },
    {
        id: 684,
        name: "swirlix",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/684/"

    },
    {
        id: 685,
        name: "slurpuff",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/685/"

    },
    {
        id: 686,
        name: "inkay",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/686/"

    },
    {
        id: 687,
        name: "malamar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/687/"

    },
    {
        id: 688,
        name: "binacle",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/688/"

    },
    {
        id: 689,
        name: "barbaracle",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/689/"

    },
    {
        id: 690,
        name: "skrelp",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/690/"

    },
    {
        id: 691,
        name: "dragalge",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/691/"

    },
    {
        id: 692,
        name: "clauncher",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/692/"

    },
    {
        id: 693,
        name: "clawitzer",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/693/"

    },
    {
        id: 694,
        name: "helioptile",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/694/"

    },
    {
        id: 695,
        name: "heliolisk",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/695/"

    },
    {
        id: 696,
        name: "tyrunt",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/696/"

    },
    {
        id: 697,
        name: "tyrantrum",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/697/"

    },
    {
        id: 698,
        name: "amaura",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/698/"

    },
    {
        id: 699,
        name: "aurorus",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/699/"

    },
    {
        id: 700,
        name: "sylveon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/700/"

    },
    {
        id: 701,
        name: "hawlucha",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/701/"

    },
    {
        id: 702,
        name: "dedenne",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/702/"

    },
    {
        id: 703,
        name: "carbink",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/703/"

    },
    {
        id: 704,
        name: "goomy",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/704/"

    },
    {
        id: 705,
        name: "sliggoo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/705/"

    },
    {
        id: 706,
        name: "goodra",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/706/"

    },
    {
        id: 707,
        name: "klefki",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/707/"

    },
    {
        id: 708,
        name: "phantump",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/708/"

    },
    {
        id: 709,
        name: "trevenant",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/709/"

    },
    {
        id: 710,
        name: "pumpkaboo-average",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/710/"

    },
    {
        id: 711,
        name: "gourgeist-average",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/711/"

    },
    {
        id: 712,
        name: "bergmite",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/712/"

    },
    {
        id: 713,
        name: "avalugg",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/713/"

    },
    {
        id: 714,
        name: "noibat",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/714/"

    },
    {
        id: 715,
        name: "noivern",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/715/"

    },
    {
        id: 716,
        name: "xerneas",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/716/"

    },
    {
        id: 717,
        name: "yveltal",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/717/"

    },
    {
        id: 718,
        name: "zygarde-50",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/718/"

    },
    {
        id: 719,
        name: "diancie",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/719/"

    },
    {
        id: 720,
        name: "hoopa",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/720/"

    },
    {
        id: 721,
        name: "volcanion",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/721/"

    },
    {
        id: 722,
        name: "rowlet",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/722/"

    },
    {
        id: 723,
        name: "dartrix",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/723/"

    },
    {
        id: 724,
        name: "decidueye",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/724/"

    },
    {
        id: 725,
        name: "litten",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/725/"

    },
    {
        id: 726,
        name: "torracat",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/726/"

    },
    {
        id: 727,
        name: "incineroar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/727/"

    },
    {
        id: 728,
        name: "popplio",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/728/"

    },
    {
        id: 729,
        name: "brionne",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/729/"

    },
    {
        id: 730,
        name: "primarina",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/730/"

    },
    {
        id: 731,
        name: "pikipek",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/731/"

    },
    {
        id: 732,
        name: "trumbeak",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/732/"

    },
    {
        id: 733,
        name: "toucannon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/733/"

    },
    {
        id: 734,
        name: "yungoos",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/734/"

    },
    {
        id: 735,
        name: "gumshoos",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/735/"

    },
    {
        id: 736,
        name: "grubbin",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/736/"

    },
    {
        id: 737,
        name: "charjabug",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/737/"

    },
    {
        id: 738,
        name: "vikavolt",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/738/"

    },
    {
        id: 739,
        name: "crabrawler",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/739/"

    },
    {
        id: 740,
        name: "crabominable",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/740/"

    },
    {
        id: 741,
        name: "oricorio-baile",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/741/"

    },
    {
        id: 742,
        name: "cutiefly",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/742/"

    },
    {
        id: 743,
        name: "ribombee",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/743/"

    },
    {
        id: 744,
        name: "rockruff",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/744/"

    },
    {
        id: 745,
        name: "lycanroc-midday",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/745/"

    },
    {
        id: 746,
        name: "wishiwashi-solo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/746/"

    },
    {
        id: 747,
        name: "mareanie",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/747/"

    },
    {
        id: 748,
        name: "toxapex",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/748/"

    },
    {
        id: 749,
        name: "mudbray",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/749/"

    },
    {
        id: 750,
        name: "mudsdale",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/750/"

    },
    {
        id: 751,
        name: "dewpider",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/751/"

    },
    {
        id: 752,
        name: "araquanid",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/752/"

    },
    {
        id: 753,
        name: "fomantis",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/753/"

    },
    {
        id: 754,
        name: "lurantis",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/754/"

    },
    {
        id: 755,
        name: "morelull",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/755/"

    },
    {
        id: 756,
        name: "shiinotic",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/756/"

    },
    {
        id: 757,
        name: "salandit",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/757/"

    },
    {
        id: 758,
        name: "salazzle",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/758/"

    },
    {
        id: 759,
        name: "stufful",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/759/"

    },
    {
        id: 760,
        name: "bewear",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/760/"

    },
    {
        id: 761,
        name: "bounsweet",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/761/"

    },
    {
        id: 762,
        name: "steenee",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/762/"

    },
    {
        id: 763,
        name: "tsareena",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/763/"

    },
    {
        id: 764,
        name: "comfey",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/764/"

    },
    {
        id: 765,
        name: "oranguru",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/765/"

    },
    {
        id: 766,
        name: "passimian",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/766/"

    },
    {
        id: 767,
        name: "wimpod",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/767/"

    },
    {
        id: 768,
        name: "golisopod",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/768/"

    },
    {
        id: 769,
        name: "sandygast",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/769/"

    },
    {
        id: 770,
        name: "palossand",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/770/"

    },
    {
        id: 771,
        name: "pyukumuku",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/771/"

    },
    {
        id: 772,
        name: "type-null",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/772/"

    },
    {
        id: 773,
        name: "silvally",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/773/"

    },
    {
        id: 774,
        name: "minior-red-meteor",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/774/"

    },
    {
        id: 775,
        name: "komala",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/775/"

    },
    {
        id: 776,
        name: "turtonator",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/776/"

    },
    {
        id: 777,
        name: "togedemaru",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/777/"

    },
    {
        id: 778,
        name: "mimikyu-disguised",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/778/"

    },
    {
        id: 779,
        name: "bruxish",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/779/"

    },
    {
        id: 780,
        name: "drampa",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/780/"

    },
    {
        id: 781,
        name: "dhelmise",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/781/"

    },
    {
        id: 782,
        name: "jangmo-o",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/782/"

    },
    {
        id: 783,
        name: "hakamo-o",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/783/"

    },
    {
        id: 784,
        name: "kommo-o",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/784/"

    },
    {
        id: 785,
        name: "tapu-koko",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/785/"

    },
    {
        id: 786,
        name: "tapu-lele",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/786/"

    },
    {
        id: 787,
        name: "tapu-bulu",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/787/"

    },
    {
        id: 788,
        name: "tapu-fini",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/788/"

    },
    {
        id: 789,
        name: "cosmog",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/789/"

    },
    {
        id: 790,
        name: "cosmoem",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/790/"

    },
    {
        id: 791,
        name: "solgaleo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/791/"

    },
    {
        id: 792,
        name: "lunala",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/792/"

    },
    {
        id: 793,
        name: "nihilego",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/793/"

    },
    {
        id: 794,
        name: "buzzwole",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/794/"

    },
    {
        id: 795,
        name: "pheromosa",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/795/"

    },
    {
        id: 796,
        name: "xurkitree",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/796/"

    },
    {
        id: 797,
        name: "celesteela",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/797/"

    },
    {
        id: 798,
        name: "kartana",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/798/"

    },
    {
        id: 799,
        name: "guzzlord",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/799/"

    },
    {
        id: 800,
        name: "necrozma",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/800/"

    },
    {
        id: 801,
        name: "magearna",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/801/"

    },
    {
        id: 802,
        name: "marshadow",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/802/"

    },
    {
        id: 803,
        name: "poipole",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/803/"

    },
    {
        id: 804,
        name: "naganadel",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/804/"

    },
    {
        id: 805,
        name: "stakataka",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/805/"

    },
    {
        id: 806,
        name: "blacephalon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/806/"

    },
    {
        id: 807,
        name: "zeraora",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/807/"

    },
    {
        id: 808,
        name: "meltan",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/808/"

    },
    {
        id: 809,
        name: "melmetal",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/809/"

    },
    {
        id: 810,
        name: "grookey",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/810/"

    },
    {
        id: 811,
        name: "thwackey",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/811/"

    },
    {
        id: 812,
        name: "rillaboom",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/812/"

    },
    {
        id: 813,
        name: "scorbunny",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/813/"

    },
    {
        id: 814,
        name: "raboot",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/814/"

    },
    {
        id: 815,
        name: "cinderace",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/815/"

    },
    {
        id: 816,
        name: "sobble",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/816/"

    },
    {
        id: 817,
        name: "drizzile",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/817/"

    },
    {
        id: 818,
        name: "inteleon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/818/"

    },
    {
        id: 819,
        name: "skwovet",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/819/"

    },
    {
        id: 820,
        name: "greedent",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/820/"

    },
    {
        id: 821,
        name: "rookidee",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/821/"

    },
    {
        id: 822,
        name: "corvisquire",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/822/"

    },
    {
        id: 823,
        name: "corviknight",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/823/"

    },
    {
        id: 824,
        name: "blipbug",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/824/"

    },
    {
        id: 825,
        name: "dottler",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/825/"

    },
    {
        id: 826,
        name: "orbeetle",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/826/"

    },
    {
        id: 827,
        name: "nickit",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/827/"

    },
    {
        id: 828,
        name: "thievul",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/828/"

    },
    {
        id: 829,
        name: "gossifleur",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/829/"

    },
    {
        id: 830,
        name: "eldegoss",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/830/"

    },
    {
        id: 831,
        name: "wooloo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/831/"

    },
    {
        id: 832,
        name: "dubwool",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/832/"

    },
    {
        id: 833,
        name: "chewtle",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/833/"

    },
    {
        id: 834,
        name: "drednaw",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/834/"

    },
    {
        id: 835,
        name: "yamper",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/835/"

    },
    {
        id: 836,
        name: "boltund",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/836/"

    },
    {
        id: 837,
        name: "rolycoly",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/837/"

    },
    {
        id: 838,
        name: "carkol",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/838/"

    },
    {
        id: 839,
        name: "coalossal",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/839/"

    },
    {
        id: 840,
        name: "applin",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/840/"

    },
    {
        id: 841,
        name: "flapple",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/841/"

    },
    {
        id: 842,
        name: "appletun",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/842/"

    },
    {
        id: 843,
        name: "silicobra",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/843/"

    },
    {
        id: 844,
        name: "sandaconda",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/844/"

    },
    {
        id: 845,
        name: "cramorant",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/845/"

    },
    {
        id: 846,
        name: "arrokuda",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/846/"

    },
    {
        id: 847,
        name: "barraskewda",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/847/"

    },
    {
        id: 848,
        name: "toxel",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/848/"

    },
    {
        id: 849,
        name: "toxtricity-amped",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/849/"

    },
    {
        id: 850,
        name: "sizzlipede",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/850/"

    },
    {
        id: 851,
        name: "centiskorch",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/851/"

    },
    {
        id: 852,
        name: "clobbopus",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/852/"

    },
    {
        id: 853,
        name: "grapploct",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/853/"

    },
    {
        id: 854,
        name: "sinistea",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/854/"

    },
    {
        id: 855,
        name: "polteageist",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/855/"

    },
    {
        id: 856,
        name: "hatenna",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/856/"

    },
    {
        id: 857,
        name: "hattrem",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/857/"

    },
    {
        id: 858,
        name: "hatterene",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/858/"

    },
    {
        id: 859,
        name: "impidimp",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/859/"

    },
    {
        id: 860,
        name: "morgrem",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/860/"

    },
    {
        id: 861,
        name: "grimmsnarl",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/861/"

    },
    {
        id: 862,
        name: "obstagoon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/862/"

    },
    {
        id: 863,
        name: "perrserker",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/863/"

    },
    {
        id: 864,
        name: "cursola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/864/"

    },
    {
        id: 865,
        name: "sirfetchd",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/865/"

    },
    {
        id: 866,
        name: "mr-rime",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/866/"

    },
    {
        id: 867,
        name: "runerigus",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/867/"

    },
    {
        id: 868,
        name: "milcery",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/868/"

    },
    {
        id: 869,
        name: "alcremie",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/869/"

    },
    {
        id: 870,
        name: "falinks",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/870/"

    },
    {
        id: 871,
        name: "pincurchin",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/871/"

    },
    {
        id: 872,
        name: "snom",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/872/"

    },
    {
        id: 873,
        name: "frosmoth",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/873/"

    },
    {
        id: 874,
        name: "stonjourner",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/874/"

    },
    {
        id: 875,
        name: "eiscue-ice",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/875/"

    },
    {
        id: 876,
        name: "indeedee-male",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/876/"

    },
    {
        id: 877,
        name: "morpeko-full-belly",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/877/"

    },
    {
        id: 878,
        name: "cufant",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/878/"

    },
    {
        id: 879,
        name: "copperajah",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/879/"

    },
    {
        id: 880,
        name: "dracozolt",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/880/"

    },
    {
        id: 881,
        name: "arctozolt",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/881/"

    },
    {
        id: 882,
        name: "dracovish",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/882/"

    },
    {
        id: 883,
        name: "arctovish",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/883/"

    },
    {
        id: 884,
        name: "duraludon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/884/"

    },
    {
        id: 885,
        name: "dreepy",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/885/"

    },
    {
        id: 886,
        name: "drakloak",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/886/"

    },
    {
        id: 887,
        name: "dragapult",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/887/"

    },
    {
        id: 888,
        name: "zacian",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/888/"

    },
    {
        id: 889,
        name: "zamazenta",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/889/"

    },
    {
        id: 890,
        name: "eternatus",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/890/"

    },
    {
        id: 891,
        name: "kubfu",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/891/"

    },
    {
        id: 892,
        name: "urshifu-single-strike",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/892/"

    },
    {
        id: 893,
        name: "zarude",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/893/"

    },
    {
        id: 894,
        name: "regieleki",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/894/"

    },
    {
        id: 895,
        name: "regidrago",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/895/"

    },
    {
        id: 896,
        name: "glastrier",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/896/"

    },
    {
        id: 897,
        name: "spectrier",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/897/"

    },
    {
        id: 898,
        name: "calyrex",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/898/"

    },
    {
        id: 899,
        name: "wyrdeer",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/899/"

    },
    {
        id: 900,
        name: "kleavor",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/900/"

    },
    {
        id: 901,
        name: "ursaluna",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/901/"

    },
    {
        id: 902,
        name: "basculegion-male",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/902/"

    },
    {
        id: 903,
        name: "sneasler",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/903/"

    },
    {
        id: 904,
        name: "overqwil",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/904/"

    },
    {
        id: 905,
        name: "enamorus-incarnate",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/905/"

    },
    {
        id: 906,
        name: "sprigatito",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/906/"

    },
    {
        id: 907,
        name: "floragato",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/907/"

    },
    {
        id: 908,
        name: "meowscarada",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/908/"

    },
    {
        id: 909,
        name: "fuecoco",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/909/"

    },
    {
        id: 910,
        name: "crocalor",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/910/"

    },
    {
        id: 911,
        name: "skeledirge",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/911/"

    },
    {
        id: 912,
        name: "quaxly",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/912/"

    },
    {
        id: 913,
        name: "quaxwell",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/913/"

    },
    {
        id: 914,
        name: "quaquaval",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/914/"

    },
    {
        id: 915,
        name: "lechonk",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/915/"

    },
    {
        id: 916,
        name: "oinkologne-male",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/916/"

    },
    {
        id: 917,
        name: "tarountula",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/917/"

    },
    {
        id: 918,
        name: "spidops",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/918/"

    },
    {
        id: 919,
        name: "nymble",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/919/"

    },
    {
        id: 920,
        name: "lokix",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/920/"

    },
    {
        id: 921,
        name: "pawmi",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/921/"

    },
    {
        id: 922,
        name: "pawmo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/922/"

    },
    {
        id: 923,
        name: "pawmot",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/923/"

    },
    {
        id: 924,
        name: "tandemaus",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/924/"

    },
    {
        id: 925,
        name: "maushold-family-of-four",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/925/"

    },
    {
        id: 926,
        name: "fidough",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/926/"

    },
    {
        id: 927,
        name: "dachsbun",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/927/"

    },
    {
        id: 928,
        name: "smoliv",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/928/"

    },
    {
        id: 929,
        name: "dolliv",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/929/"

    },
    {
        id: 930,
        name: "arboliva",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/930/"

    },
    {
        id: 931,
        name: "squawkabilly-green-plumage",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/931/"

    },
    {
        id: 932,
        name: "nacli",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/932/"

    },
    {
        id: 933,
        name: "naclstack",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/933/"

    },
    {
        id: 934,
        name: "garganacl",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/934/"

    },
    {
        id: 935,
        name: "charcadet",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/935/"

    },
    {
        id: 936,
        name: "armarouge",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/936/"

    },
    {
        id: 937,
        name: "ceruledge",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/937/"

    },
    {
        id: 938,
        name: "tadbulb",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/938/"

    },
    {
        id: 939,
        name: "bellibolt",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/939/"

    },
    {
        id: 940,
        name: "wattrel",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/940/"

    },
    {
        id: 941,
        name: "kilowattrel",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/941/"

    },
    {
        id: 942,
        name: "maschiff",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/942/"

    },
    {
        id: 943,
        name: "mabosstiff",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/943/"

    },
    {
        id: 944,
        name: "shroodle",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/944/"

    },
    {
        id: 945,
        name: "grafaiai",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/945/"

    },
    {
        id: 946,
        name: "bramblin",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/946/"

    },
    {
        id: 947,
        name: "brambleghast",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/947/"

    },
    {
        id: 948,
        name: "toedscool",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/948/"

    },
    {
        id: 949,
        name: "toedscruel",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/949/"

    },
    {
        id: 950,
        name: "klawf",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/950/"

    },
    {
        id: 951,
        name: "capsakid",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/951/"

    },
    {
        id: 952,
        name: "scovillain",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/952/"

    },
    {
        id: 953,
        name: "rellor",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/953/"

    },
    {
        id: 954,
        name: "rabsca",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/954/"

    },
    {
        id: 955,
        name: "flittle",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/955/"

    },
    {
        id: 956,
        name: "espathra",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/956/"

    },
    {
        id: 957,
        name: "tinkatink",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/957/"

    },
    {
        id: 958,
        name: "tinkatuff",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/958/"

    },
    {
        id: 959,
        name: "tinkaton",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/959/"

    },
    {
        id: 960,
        name: "wiglett",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/960/"

    },
    {
        id: 961,
        name: "wugtrio",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/961/"

    },
    {
        id: 962,
        name: "bombirdier",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/962/"

    },
    {
        id: 963,
        name: "finizen",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/963/"

    },
    {
        id: 964,
        name: "palafin-zero",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/964/"

    },
    {
        id: 965,
        name: "varoom",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/965/"

    },
    {
        id: 966,
        name: "revavroom",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/966/"

    },
    {
        id: 967,
        name: "cyclizar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/967/"

    },
    {
        id: 968,
        name: "orthworm",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/968/"

    },
    {
        id: 969,
        name: "glimmet",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/969/"

    },
    {
        id: 970,
        name: "glimmora",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/970/"

    },
    {
        id: 971,
        name: "greavard",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/971/"

    },
    {
        id: 972,
        name: "houndstone",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/972/"

    },
    {
        id: 973,
        name: "flamigo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/973/"

    },
    {
        id: 974,
        name: "cetoddle",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/974/"

    },
    {
        id: 975,
        name: "cetitan",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/975/"

    },
    {
        id: 976,
        name: "veluza",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/976/"

    },
    {
        id: 977,
        name: "dondozo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/977/"

    },
    {
        id: 978,
        name: "tatsugiri-curly",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/978/"

    },
    {
        id: 979,
        name: "annihilape",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/979/"

    },
    {
        id: 980,
        name: "clodsire",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/980/"

    },
    {
        id: 981,
        name: "farigiraf",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/981/"

    },
    {
        id: 982,
        name: "dudunsparce-two-segment",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/982/"

    },
    {
        id: 983,
        name: "kingambit",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/983/"

    },
    {
        id: 984,
        name: "great-tusk",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/984/"

    },
    {
        id: 985,
        name: "scream-tail",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/985/"

    },
    {
        id: 986,
        name: "brute-bonnet",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/986/"

    },
    {
        id: 987,
        name: "flutter-mane",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/987/"

    },
    {
        id: 988,
        name: "slither-wing",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/988/"

    },
    {
        id: 989,
        name: "sandy-shocks",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/989/"

    },
    {
        id: 990,
        name: "iron-treads",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/990/"

    },
    {
        id: 991,
        name: "iron-bundle",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/991/"

    },
    {
        id: 992,
        name: "iron-hands",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/992/"

    },
    {
        id: 993,
        name: "iron-jugulis",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/993/"

    },
    {
        id: 994,
        name: "iron-moth",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/994/"

    },
    {
        id: 995,
        name: "iron-thorns",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/995/"

    },
    {
        id: 996,
        name: "frigibax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/996/"

    },
    {
        id: 997,
        name: "arctibax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/997/"

    },
    {
        id: 998,
        name: "baxcalibur",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/998/"

    },
    {
        id: 999,
        name: "gimmighoul",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/999/"

    },
    {
        id: 1000,
        name: "gholdengo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1000/"

    },
    {
        id: 1001,
        name: "wo-chien",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1001/"

    },
    {
        id: 1002,
        name: "chien-pao",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1002/"

    },
    {
        id: 1003,
        name: "ting-lu",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1003/"

    },
    {
        id: 1004,
        name: "chi-yu",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1004/"

    },
    {
        id: 1005,
        name: "roaring-moon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1005/"

    },
    {
        id: 1006,
        name: "iron-valiant",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1006/"

    },
    {
        id: 1007,
        name: "koraidon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1007/"

    },
    {
        id: 1008,
        name: "miraidon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1008/"

    },
    {
        id: 1009,
        name: "walking-wake",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1009/"

    },
    {
        id: 1010,
        name: "iron-leaves",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1010/"

    },
    {
        id: 1011,
        name: "dipplin",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1011/"

    },
    {
        id: 1012,
        name: "poltchageist",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1012/"

    },
    {
        id: 1013,
        name: "sinistcha",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1013/"

    },
    {
        id: 1014,
        name: "okidogi",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1014/"

    },
    {
        id: 1015,
        name: "munkidori",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1015/"

    },
    {
        id: 1016,
        name: "fezandipiti",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1016/"

    },
    {
        id: 1017,
        name: "ogerpon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1017/"

    },
    {
        id: 1018,
        name: "archaludon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1018/"

    },
    {
        id: 1019,
        name: "hydrapple",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1019/"

    },
    {
        id: 1020,
        name: "gouging-fire",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1020/"

    },
    {
        id: 1021,
        name: "raging-bolt",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1021/"

    },
    {
        id: 1022,
        name: "iron-boulder",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1022/"

    },
    {
        id: 1023,
        name: "iron-crown",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1023/"

    },
    {
        id: 1024,
        name: "terapagos",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1024/"

    },
    {
        id: 1025,
        name: "pecharunt",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/1025/"

    },
    {
        id: 10001,
        name: "deoxys-attack",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10001/"

    },
    {
        id: 10002,
        name: "deoxys-defense",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10002/"

    },
    {
        id: 10003,
        name: "deoxys-speed",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10003/"

    },
    {
        id: 10004,
        name: "wormadam-sandy",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10004/"

    },
    {
        id: 10005,
        name: "wormadam-trash",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10005/"

    },
    {
        id: 10006,
        name: "shaymin-sky",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10006/"

    },
    {
        id: 10007,
        name: "giratina-origin",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10007/"

    },
    {
        id: 10008,
        name: "rotom-heat",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10008/"

    },
    {
        id: 10009,
        name: "rotom-wash",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10009/"

    },
    {
        id: 10010,
        name: "rotom-frost",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10010/"

    },
    {
        id: 10011,
        name: "rotom-fan",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10011/"

    },
    {
        id: 10012,
        name: "rotom-mow",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10012/"

    },
    {
        id: 10013,
        name: "castform-sunny",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10013/"

    },
    {
        id: 10014,
        name: "castform-rainy",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10014/"

    },
    {
        id: 10015,
        name: "castform-snowy",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10015/"

    },
    {
        id: 10016,
        name: "basculin-blue-striped",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10016/"

    },
    {
        id: 10017,
        name: "darmanitan-zen",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10017/"

    },
    {
        id: 10018,
        name: "meloetta-pirouette",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10018/"

    },
    {
        id: 10019,
        name: "tornadus-therian",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10019/"

    },
    {
        id: 10020,
        name: "thundurus-therian",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10020/"

    },
    {
        id: 10021,
        name: "landorus-therian",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10021/"

    },
    {
        id: 10022,
        name: "kyurem-black",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10022/"

    },
    {
        id: 10023,
        name: "kyurem-white",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10023/"

    },
    {
        id: 10024,
        name: "keldeo-resolute",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10024/"

    },
    {
        id: 10025,
        name: "meowstic-female",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10025/"

    },
    {
        id: 10026,
        name: "aegislash-blade",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10026/"

    },
    {
        id: 10027,
        name: "pumpkaboo-small",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10027/"

    },
    {
        id: 10028,
        name: "pumpkaboo-large",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10028/"

    },
    {
        id: 10029,
        name: "pumpkaboo-super",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10029/"

    },
    {
        id: 10030,
        name: "gourgeist-small",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10030/"

    },
    {
        id: 10031,
        name: "gourgeist-large",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10031/"

    },
    {
        id: 10032,
        name: "gourgeist-super",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10032/"

    },
    {
        id: 10033,
        name: "venusaur-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10033/"

    },
    {
        id: 10034,
        name: "charizard-mega-x",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10034/"

    },
    {
        id: 10035,
        name: "charizard-mega-y",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10035/"

    },
    {
        id: 10036,
        name: "blastoise-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10036/"

    },
    {
        id: 10037,
        name: "alakazam-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10037/"

    },
    {
        id: 10038,
        name: "gengar-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10038/"

    },
    {
        id: 10039,
        name: "kangaskhan-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10039/"

    },
    {
        id: 10040,
        name: "pinsir-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10040/"

    },
    {
        id: 10041,
        name: "gyarados-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10041/"

    },
    {
        id: 10042,
        name: "aerodactyl-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10042/"

    },
    {
        id: 10043,
        name: "mewtwo-mega-x",
        src: "./pictures/mewtwo.jpg",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10043/"

    },
    {
        id: 10044,
        name: "mewtwo-mega-y",
        src: "./pictures/mewtwo.jpg",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10044/"

    },
    {
        id: 10045,
        name: "ampharos-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10045/"

    },
    {
        id: 10046,
        name: "scizor-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10046/"

    },
    {
        id: 10047,
        name: "heracross-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10047/"

    },
    {
        id: 10048,
        name: "houndoom-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10048/"

    },
    {
        id: 10049,
        name: "tyranitar-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10049/"

    },
    {
        id: 10050,
        name: "blaziken-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10050/"

    },
    {
        id: 10051,
        name: "gardevoir-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10051/"

    },
    {
        id: 10052,
        name: "mawile-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10052/"

    },
    {
        id: 10053,
        name: "aggron-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10053/"

    },
    {
        id: 10054,
        name: "medicham-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10054/"

    },
    {
        id: 10055,
        name: "manectric-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10055/"

    },
    {
        id: 10056,
        name: "banette-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10056/"

    },
    {
        id: 10057,
        name: "absol-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10057/"

    },
    {
        id: 10058,
        name: "garchomp-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10058/"

    },
    {
        id: 10059,
        name: "lucario-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10059/"

    },
    {
        id: 10060,
        name: "abomasnow-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10060/"

    },
    {
        id: 10061,
        name: "floette-eternal",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10061/"

    },
    {
        id: 10062,
        name: "latias-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10062/"

    },
    {
        id: 10063,
        name: "latios-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10063/"

    },
    {
        id: 10064,
        name: "swampert-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10064/"

    },
    {
        id: 10065,
        name: "sceptile-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10065/"

    },
    {
        id: 10066,
        name: "sableye-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10066/"

    },
    {
        id: 10067,
        name: "altaria-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10067/"

    },
    {
        id: 10068,
        name: "gallade-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10068/"

    },
    {
        id: 10069,
        name: "audino-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10069/"

    },
    {
        id: 10070,
        name: "sharpedo-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10070/"

    },
    {
        id: 10071,
        name: "slowbro-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10071/"

    },
    {
        id: 10072,
        name: "steelix-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10072/"

    },
    {
        id: 10073,
        name: "pidgeot-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10073/"

    },
    {
        id: 10074,
        name: "glalie-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10074/"

    },
    {
        id: 10075,
        name: "diancie-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10075/"

    },
    {
        id: 10076,
        name: "metagross-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10076/"

    },
    {
        id: 10077,
        name: "kyogre-primal",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10077/"

    },
    {
        id: 10078,
        name: "groudon-primal",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10078/"

    },
    {
        id: 10079,
        name: "rayquaza-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10079/"

    },
    {
        id: 10080,
        name: "pikachu-rock-star",
        src: "./pictures/pikachu.jpg",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10080/"

    },
    {
        id: 10081,
        name: "pikachu-belle",
        src: "./pictures/pikachu.jpg",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10081/"

    },
    {
        id: 10082,
        name: "pikachu-pop-star",
        src: "./pictures/pikachu.jpg",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10082/"

    },
    {
        id: 10083,
        name: "pikachu-phd",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10083/"

    },
    {
        id: 10084,
        name: "pikachu-libre",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10084/"

    },
    {
        id: 10085,
        name: "pikachu-cosplay",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10085/"

    },
    {
        id: 10086,
        name: "hoopa-unbound",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10086/"

    },
    {
        id: 10087,
        name: "camerupt-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10087/"

    },
    {
        id: 10088,
        name: "lopunny-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10088/"

    },
    {
        id: 10089,
        name: "salamence-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10089/"

    },
    {
        id: 10090,
        name: "beedrill-mega",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10090/"

    },
    {
        id: 10091,
        name: "rattata-alola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10091/"

    },
    {
        id: 10092,
        name: "raticate-alola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10092/"

    },
    {
        id: 10093,
        name: "raticate-totem-alola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10093/"

    },
    {
        id: 10094,
        name: "pikachu-original-cap",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10094/"

    },
    {
        id: 10095,
        name: "pikachu-hoenn-cap",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10095/"

    },
    {
        id: 10096,
        name: "pikachu-sinnoh-cap",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10096/"

    },
    {
        id: 10097,
        name: "pikachu-unova-cap",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10097/"

    },
    {
        id: 10098,
        name: "pikachu-kalos-cap",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10098/"

    },
    {
        id: 10099,
        name: "pikachu-alola-cap",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10099/"

    },
    {
        id: 10100,
        name: "raichu-alola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10100/"

    },
    {
        id: 10101,
        name: "sandshrew-alola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10101/"

    },
    {
        id: 10102,
        name: "sandslash-alola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10102/"

    },
    {
        id: 10103,
        name: "vulpix-alola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10103/"

    },
    {
        id: 10104,
        name: "ninetales-alola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10104/"

    },
    {
        id: 10105,
        name: "diglett-alola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10105/"

    },
    {
        id: 10106,
        name: "dugtrio-alola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10106/"

    },
    {
        id: 10107,
        name: "meowth-alola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10107/"

    },
    {
        id: 10108,
        name: "persian-alola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10108/"

    },
    {
        id: 10109,
        name: "geodude-alola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10109/"

    },
    {
        id: 10110,
        name: "graveler-alola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10110/"

    },
    {
        id: 10111,
        name: "golem-alola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10111/"

    },
    {
        id: 10112,
        name: "grimer-alola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10112/"

    },
    {
        id: 10113,
        name: "muk-alola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10113/"

    },
    {
        id: 10114,
        name: "exeggutor-alola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10114/"

    },
    {
        id: 10115,
        name: "marowak-alola",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10115/"

    },
    {
        id: 10116,
        name: "greninja-battle-bond",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10116/"

    },
    {
        id: 10117,
        name: "greninja-ash",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10117/"

    },
    {
        id: 10118,
        name: "zygarde-10-power-construct",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10118/"

    },
    {
        id: 10119,
        name: "zygarde-50-power-construct",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10119/"

    },
    {
        id: 10120,
        name: "zygarde-complete",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10120/"

    },
    {
        id: 10121,
        name: "gumshoos-totem",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10121/"

    },
    {
        id: 10122,
        name: "vikavolt-totem",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10122/"

    },
    {
        id: 10123,
        name: "oricorio-pom-pom",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10123/"

    },
    {
        id: 10124,
        name: "oricorio-pau",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10124/"

    },
    {
        id: 10125,
        name: "oricorio-sensu",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10125/"

    },
    {
        id: 10126,
        name: "lycanroc-midnight",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10126/"

    },
    {
        id: 10127,
        name: "wishiwashi-school",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10127/"

    },
    {
        id: 10128,
        name: "lurantis-totem",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10128/"

    },
    {
        id: 10129,
        name: "salazzle-totem",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10129/"

    },
    {
        id: 10130,
        name: "minior-orange-meteor",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10130/"

    },
    {
        id: 10131,
        name: "minior-yellow-meteor",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10131/"

    },
    {
        id: 10132,
        name: "minior-green-meteor",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10132/"

    },
    {
        id: 10133,
        name: "minior-blue-meteor",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10133/"

    },
    {
        id: 10134,
        name: "minior-indigo-meteor",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10134/"

    },
    {
        id: 10135,
        name: "minior-violet-meteor",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10135/"

    },
    {
        id: 10136,
        name: "minior-red",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10136/"

    },
    {
        id: 10137,
        name: "minior-orange",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10137/"

    },
    {
        id: 10138,
        name: "minior-yellow",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10138/"

    },
    {
        id: 10139,
        name: "minior-green",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10139/"

    },
    {
        id: 10140,
        name: "minior-blue",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10140/"

    },
    {
        id: 10141,
        name: "minior-indigo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10141/"

    },
    {
        id: 10142,
        name: "minior-violet",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10142/"

    },
    {
        id: 10143,
        name: "mimikyu-busted",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10143/"

    },
    {
        id: 10144,
        name: "mimikyu-totem-disguised",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10144/"

    },
    {
        id: 10145,
        name: "mimikyu-totem-busted",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10145/"

    },
    {
        id: 10146,
        name: "kommo-o-totem",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10146/"

    },
    {
        id: 10147,
        name: "magearna-original",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10147/"

    },
    {
        id: 10148,
        name: "pikachu-partner-cap",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10148/"

    },
    {
        id: 10149,
        name: "marowak-totem",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10149/"

    },
    {
        id: 10150,
        name: "ribombee-totem",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10150/"

    },
    {
        id: 10151,
        name: "rockruff-own-tempo",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10151/"

    },
    {
        id: 10152,
        name: "lycanroc-dusk",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10152/"

    },
    {
        id: 10153,
        name: "araquanid-totem",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10153/"

    },
    {
        id: 10154,
        name: "togedemaru-totem",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10154/"

    },
    {
        id: 10155,
        name: "necrozma-dusk",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10155/"

    },
    {
        id: 10156,
        name: "necrozma-dawn",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10156/"

    },
    {
        id: 10157,
        name: "necrozma-ultra",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10157/"

    },
    {
        id: 10158,
        name: "pikachu-starter",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10158/"

    },
    {
        id: 10159,
        name: "eevee-starter",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10159/"

    },
    {
        id: 10160,
        name: "pikachu-world-cap",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10160/"

    },
    {
        id: 10161,
        name: "meowth-galar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10161/"

    },
    {
        id: 10162,
        name: "ponyta-galar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10162/"

    },
    {
        id: 10163,
        name: "rapidash-galar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10163/"

    },
    {
        id: 10164,
        name: "slowpoke-galar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10164/"

    },
    {
        id: 10165,
        name: "slowbro-galar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10165/"

    },
    {
        id: 10166,
        name: "farfetchd-galar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10166/"

    },
    {
        id: 10167,
        name: "weezing-galar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10167/"

    },
    {
        id: 10168,
        name: "mr-mime-galar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10168/"

    },
    {
        id: 10169,
        name: "articuno-galar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10169/"

    },
    {
        id: 10170,
        name: "zapdos-galar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10170/"

    },
    {
        id: 10171,
        name: "moltres-galar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10171/"

    },
    {
        id: 10172,
        name: "slowking-galar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10172/"

    },
    {
        id: 10173,
        name: "corsola-galar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10173/"

    },
    {
        id: 10174,
        name: "zigzagoon-galar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10174/"

    },
    {
        id: 10175,
        name: "linoone-galar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10175/"

    },
    {
        id: 10176,
        name: "darumaka-galar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10176/"

    },
    {
        id: 10177,
        name: "darmanitan-galar-standard",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10177/"

    },
    {
        id: 10178,
        name: "darmanitan-galar-zen",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10178/"

    },
    {
        id: 10179,
        name: "yamask-galar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10179/"

    },
    {
        id: 10180,
        name: "stunfisk-galar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10180/"

    },
    {
        id: 10181,
        name: "zygarde-10",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10181/"

    },
    {
        id: 10182,
        name: "cramorant-gulping",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10182/"

    },
    {
        id: 10183,
        name: "cramorant-gorging",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10183/"

    },
    {
        id: 10184,
        name: "toxtricity-low-key",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10184/"

    },
    {
        id: 10185,
        name: "eiscue-noice",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10185/"

    },
    {
        id: 10186,
        name: "indeedee-female",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10186/"

    },
    {
        id: 10187,
        name: "morpeko-hangry",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10187/"

    },
    {
        id: 10188,
        name: "zacian-crowned",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10188/"

    },
    {
        id: 10189,
        name: "zamazenta-crowned",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10189/"

    },
    {
        id: 10190,
        name: "eternatus-eternamax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10190/"

    },
    {
        id: 10191,
        name: "urshifu-rapid-strike",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10191/"

    },
    {
        id: 10192,
        name: "zarude-dada",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10192/"

    },
    {
        id: 10193,
        name: "calyrex-ice",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10193/"

    },
    {
        id: 10194,
        name: "calyrex-shadow",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10194/"

    },
    {
        id: 10195,
        name: "venusaur-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10195/"

    },
    {
        id: 10196,
        name: "charizard-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10196/"

    },
    {
        id: 10197,
        name: "blastoise-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10197/"

    },
    {
        id: 10198,
        name: "butterfree-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10198/"

    },
    {
        id: 10199,
        name: "pikachu-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10199/"

    },
    {
        id: 10200,
        name: "meowth-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10200/"

    },
    {
        id: 10201,
        name: "machamp-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10201/"

    },
    {
        id: 10202,
        name: "gengar-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10202/"

    },
    {
        id: 10203,
        name: "kingler-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10203/"

    },
    {
        id: 10204,
        name: "lapras-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10204/"

    },
    {
        id: 10205,
        name: "eevee-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10205/"

    },
    {
        id: 10206,
        name: "snorlax-gmax",
        src: "./pictures/snorlax.jpg",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10206/"

    },
    {
        id: 10207,
        name: "garbodor-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10207/"

    },
    {
        id: 10208,
        name: "melmetal-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10208/"

    },
    {
        id: 10209,
        name: "rillaboom-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10209/"

    },
    {
        id: 10210,
        name: "cinderace-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10210/"

    },
    {
        id: 10211,
        name: "inteleon-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10211/"

    },
    {
        id: 10212,
        name: "corviknight-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10212/"

    },
    {
        id: 10213,
        name: "orbeetle-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10213/"

    },
    {
        id: 10214,
        name: "drednaw-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10214/"

    },
    {
        id: 10215,
        name: "coalossal-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10215/"

    },
    {
        id: 10216,
        name: "flapple-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10216/"

    },
    {
        id: 10217,
        name: "appletun-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10217/"

    },
    {
        id: 10218,
        name: "sandaconda-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10218/"

    },
    {
        id: 10219,
        name: "toxtricity-amped-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10219/"

    },
    {
        id: 10220,
        name: "centiskorch-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10220/"

    },
    {
        id: 10221,
        name: "hatterene-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10221/"

    },
    {
        id: 10222,
        name: "grimmsnarl-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10222/"

    },
    {
        id: 10223,
        name: "alcremie-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10223/"

    },
    {
        id: 10224,
        name: "copperajah-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10224/"

    },
    {
        id: 10225,
        name: "duraludon-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10225/"

    },
    {
        id: 10226,
        name: "urshifu-single-strike-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10226/"

    },
    {
        id: 10227,
        name: "urshifu-rapid-strike-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10227/"

    },
    {
        id: 10228,
        name: "toxtricity-low-key-gmax",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10228/"

    },
    {
        id: 10229,
        name: "growlithe-hisui",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10229/"

    },
    {
        id: 10230,
        name: "arcanine-hisui",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10230/"

    },
    {
        id: 10231,
        name: "voltorb-hisui",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10231/"

    },
    {
        id: 10232,
        name: "electrode-hisui",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10232/"

    },
    {
        id: 10233,
        name: "typhlosion-hisui",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10233/"

    },
    {
        id: 10234,
        name: "qwilfish-hisui",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10234/"

    },
    {
        id: 10235,
        name: "sneasel-hisui",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10235/"

    },
    {
        id: 10236,
        name: "samurott-hisui",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10236/"

    },
    {
        id: 10237,
        name: "lilligant-hisui",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10237/"

    },
    {
        id: 10238,
        name: "zorua-hisui",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10238/"

    },
    {
        id: 10239,
        name: "zoroark-hisui",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10239/"

    },
    {
        id: 10240,
        name: "braviary-hisui",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10240/"

    },
    {
        id: 10241,
        name: "sliggoo-hisui",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10241/"

    },
    {
        id: 10242,
        name: "goodra-hisui",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10242/"

    },
    {
        id: 10243,
        name: "avalugg-hisui",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10243/"

    },
    {
        id: 10244,
        name: "decidueye-hisui",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10244/"

    },
    {
        id: 10245,
        name: "dialga-origin",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10245/"

    },
    {
        id: 10246,
        name: "palkia-origin",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10246/"

    },
    {
        id: 10247,
        name: "basculin-white-striped",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10247/"

    },
    {
        id: 10248,
        name: "basculegion-female",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10248/"

    },
    {
        id: 10249,
        name: "enamorus-therian",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10249/"

    },
    {
        id: 10250,
        name: "tauros-paldea-combat-breed",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10250/"

    },
    {
        id: 10251,
        name: "tauros-paldea-blaze-breed",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10251/"

    },
    {
        id: 10252,
        name: "tauros-paldea-aqua-breed",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10252/"

    },
    {
        id: 10253,
        name: "wooper-paldea",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10253/"

    },
    {
        id: 10254,
        name: "oinkologne-female",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10254/"

    },
    {
        id: 10255,
        name: "dudunsparce-three-segment",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10255/"

    },
    {
        id: 10256,
        name: "palafin-hero",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10256/"

    },
    {
        id: 10257,
        name: "maushold-family-of-three",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10257/"

    },
    {
        id: 10258,
        name: "tatsugiri-droopy",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10258/"

    },
    {
        id: 10259,
        name: "tatsugiri-stretchy",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10259/"

    },
    {
        id: 10260,
        name: "squawkabilly-blue-plumage",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10260/"

    },
    {
        id: 10261,
        name: "squawkabilly-yellow-plumage",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10261/"

    },
    {
        id: 10262,
        name: "squawkabilly-white-plumage",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10262/"

    },
    {
        id: 10263,
        name: "gimmighoul-roaming",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10263/"

    },
    {
        id: 10264,
        name: "koraidon-limited-build",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10264/"

    },
    {
        id: 10265,
        name: "koraidon-sprinting-build",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10265/"

    },
    {
        id: 10266,
        name: "koraidon-swimming-build",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10266/"

    },
    {
        id: 10267,
        name: "koraidon-gliding-build",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10267/"

    },
    {
        id: 10268,
        name: "miraidon-low-power-mode",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10268/"

    },
    {
        id: 10269,
        name: "miraidon-drive-mode",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10269/"

    },
    {
        id: 10270,
        name: "miraidon-aquatic-mode",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10270/"

    },
    {
        id: 10271,
        name: "miraidon-glide-mode",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10271/"

    },
    {
        id: 10272,
        name: "ursaluna-bloodmoon",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10272/"

    },
    {
        id: 10273,
        name: "ogerpon-wellspring-mask",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10273/"

    },
    {
        id: 10274,
        name: "ogerpon-hearthflame-mask",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10274/"

    },
    {
        id: 10275,
        name: "ogerpon-cornerstone-mask",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10275/"

    },
    {
        id: 10276,
        name: "terapagos-terastal",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10276/"

    },
    {
        id: 10277,
        name: "terapagos-stellar",
        src: "./pictures/sorryNoImage.png",
        url: "https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/10277/"
    }
]

