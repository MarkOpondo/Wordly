// This application needs input from the user
// The input is then cross checked against a dictionary 
// API. The the definition example use and pronounsiation
// of the word given by the user is fetched from the dictionary
// API and displayed to the user
// 
// 
// 
// const DICT_API = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`

const input = document.getElementById("input") 
const searchBtn = document.getElementById("search-btn")
const display = document.getElementById("display-meaning")
const displaySavedWord = document.getElementById("display-saved")

window.onload = function () {
    const words = JSON.parse(localStorage.getItem("words")) || []
    
    words.forEach(savedWord => displaySaved(savedWord))
    // console.log(words)
    // localStorage.clear()
}


async function getWord(word) {
    try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
        const data = await response.json()

        if(!Array.isArray(data)) {
            display.textContent = "Word not found"
            return
        }

        console.log(data);
        displayMeaning(data)

    } catch(error) {

        console.error("Cannot find the word you're looking for", error)
    
    }

}

searchBtn.addEventListener('click', (e) => {
    e.preventDefault()

    // Make sure the display is empty before
    // displaying the current searched word details
    display.replaceChildren()

    const word = input.value.trim()
    getWord(word)
    // localStorage.clear()

    // Empty the search bar after searching for the word
    input.value = ""
})


// Display the details of the searched word
// to the DOM
const displayMeaning = (data) => {
    // Object data to save to local storage when the
    // user decides to save the word and its details
    const savedWord = {
        searchedWord : data[0].word,
        defini : [],
        phonetics : []
    }

    const userWord = document.createElement("h1")
    const meanings = document.createElement("div")
    const pronounce = document.createElement("div")
    const saveWord = document.createElement("button")
    // const example = document.createElement("p")

    saveWord.textContent = "Save Word"

    // Save the word button event listener
    saveWord.addEventListener('click', (e) => {
        e.preventDefault()

        saveTheWord(savedWord)
        // displaySaved(savedWord)
    })

    // Display hte searched word
    userWord.textContent = data[0].word

    // Add the dave word button to the word element
    userWord.append(saveWord)

    // Get the definitions of the word
    data[0].meanings.forEach(meaning => {
        // Container for the different meanings
        const mean = document.createElement('ul')

        meaning.definitions.forEach(def => {
            savedWord.defini.push(def.definition)

            const defiItem = document.createElement("li")

            defiItem.textContent = def.definition

            mean.appendChild(defiItem)
        })

        meanings.appendChild(mean)
    });


    // Get the audio data
    const phonetic = data[0].phonetics.find(p => p.audio)

    if(phonetic) {
        savedWord.phonetics.push(phonetic.audio)
        const audio = document.createElement("audio")
        audio.src = phonetic.audio
        audio.controls = true
        pronounce.append(audio)
    }

    display.append(userWord, meanings, pronounce)
}

// 
// 
// Function to display saved words
const displaySaved = (savedWord) => {
    const li = document.createElement('li')
    const head = document.createElement('h1')
    const audio = document.createElement('audio')
    // const p = document.createElement('p')
    audio.src = savedWord.phonetics
    audio.controls = true

    head.textContent = savedWord.searchedWord
    // head.append(audio)
    li.append(head, audio)

    // p.textContent = savedWord.defini.map(def => def)
    savedWord.defini.forEach(def => {
        const pa = document.createElement("p")
        pa.textContent = def
        li.appendChild(pa)
    })

    displaySavedWord.appendChild(li)
}

// 
// 
// Function to save the searched word to local storage
const saveTheWord = (savedWord) => {
    const words = JSON.parse(localStorage.getItem("words")) || []
    const exists = words.some(w => w.searchedWord === savedWord.searchedWord)

    if (!exists) {
        words.push(savedWord)
        localStorage.setItem("words", JSON.stringify(words))
        displaySaved(savedWord)
    } else {
        console.log("word already exists");
    }
    

    console.log(words);
} 
