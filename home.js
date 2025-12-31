let yourScore = 0
let computerScore = 0
let choises = document.querySelectorAll(".choise")
let msg = document.querySelector('#select-text')
let hidden = document.querySelector('#hidden-txt')

let comChoice = () => {
    let options = ["rock", "paper", "scissors"]
    let idx = Math.floor(Math.random() * 3)
    return options[idx]
}

choises.forEach((choise) => {
    choise.addEventListener('click', () => {
        let urScore = document.querySelector('#your-score')
        let compScore = document.querySelector('#computer-score')
        let userChoice = choise.querySelector("img").getAttribute("id")
        let computerChoice = comChoice()
        console.log(`your choise = ${userChoice} \n com choise = ${computerChoice}`)
        if (userChoice === computerChoice) {
            console.log("the match was a draw")
            msg.textContent = `the match was a draw`
            msg.style.backgroundColor = "#9c6938ff"
            hidden.style.display = 'block'
            hidden.innerHTML = `your - ${userChoice} || computer - ${computerChoice}`
        }
        else if (userChoice === 'rock' && computerChoice === 'paper' || userChoice === 'paper' && computerChoice === 'scissors' || userChoice === 'scissors' && computerChoice === 'rock') {
            computerScore++;
            compScore.innerHTML = computerScore;
            msg.textContent = `computer wins`
            msg.style.backgroundColor = "#603808"
            hidden.style.display = 'block'
            hidden.innerHTML = `your - ${userChoice} || computer - ${computerChoice}`
        } else {
            yourScore++;
            urScore.innerHTML = yourScore;
            msg.textContent = `you win`
            msg.style.backgroundColor = "#6F4518"
            hidden.style.display = 'block'
            hidden.innerHTML = `your - ${userChoice} || computer - ${computerChoice}`
        }
    }
    )
})
