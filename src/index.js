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

async function getWord(word) {
    try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
        const data = await response.json()
        if(data.length > 0) {
            displayMeaning(data)
            console.log(data[0]);
        }
    } catch(error) {
        console.error("Cannot find the word you're looking for", error)
    }

}

searchBtn.addEventListener('click', (e) => {
    e.preventDefault()
    const word = input.value.trim()
    getWord(word)

    input.value = ""
})

const displayMeaning = (data) => {
    const userWord = document.createElement("h1")
    const meanings = document.createElement("div")
    const pronounce = document.createElement("div")
    // const example = document.createElement("p")

    userWord.textContent = data[0].word
    data[0].meanings.forEach(meaning => {
        const mean = document.createElement('div')
        meaning.definitions.forEach(def => {
            // console.log()
            const defiItem = document.createElement("li")
            defiItem.textContent = def.definition
            mean.appendChild(defiItem)
        })
        // console.log(mean)
        meanings.appendChild(mean)
    });

    data[0].phonetics.forEach(phonetic => {
        const audio = document.createElement("audio")
        if (phonetic.audio !== '') {
            audio.src = phonetic.audio
            audio.controls = true
        }

        pronounce.append(audio)
    })

    display.append(userWord, meanings, pronounce)
}
