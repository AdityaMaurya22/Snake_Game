let board = document.querySelector(".board")
let boxHeight = 30
let boxWidth = 30

let col = Math.floor(board.clientWidth / boxWidth);
let row = Math.floor(board.clientHeight / boxHeight);
let score = document.querySelector(".score");
let highScore = document.querySelector(".high_score");
let startGame = document.querySelector(".start-game");
let startBtn = document.querySelector(".btn-start");
let modal = document.querySelector(".modal");
let restartGame = document.querySelector(".game-over");
let restartBtn = document.querySelector(".btn-restart");
let time = document.querySelector(".time");

let food = { x: Math.floor(Math.random() * row), y: Math.floor(Math.random() * col) }
let boxes = []

let snake = [{
    x: Math.floor(row/2),
    y: Math.floor(col/2)
}]

let direction = ""

for (let i = 0; i < row; i++) {
    for (let j = 0; j < col; j++) {
        let box = document.createElement('div');
        box.classList.add("box");
        board.appendChild(box);
        boxes[`${i}-${j}`] = box;
    }
}

let highScoreVal = localStorage.getItem("HighScore") || 0
let count = 0
score.innerHTML = `Score: ${count}`;
highScore.innerHTML  = `High Score: ${highScoreVal}`

function render() {
    let head = null
    boxes[`${food.x}-${food.y}`].classList.add("food")
    head = { x: snake[0].x, y: snake[0].y }

    if (direction === "left") {
        head = { x: snake[0].x, y: snake[0].y - 1 }
    } else if (direction === "right") {
        head = { x: snake[0].x, y: snake[0].y + 1 }
    } else if (direction === "down") {
        head = { x: snake[0].x + 1, y: snake[0].y }
    } else if (direction === "up") {
        head = { x: snake[0].x - 1, y: snake[0].y }
    }

    if (head.x < 0 || head.x >= row || head.y < 0 || head.y >= col) {
        clearInterval(intervalId)
        modal.style.display = "flex";
        startGame.style.display = "none";
        restartGame.style.display = "flex";
        return;
    }

    if (head.x == food.x && head.y == food.y) {
        boxes[`${food.x}-${food.y}`].classList.remove("food")
        food = { x: Math.floor(Math.random() * row), y: Math.floor(Math.random() * col) }
        boxes[`${food.x}-${food.y}`].classList.add("food")
        snake.unshift(head)
        count++
        score.innerHTML = `Score: ${count}`;
        if(count>highScoreVal){
            highScoreVal = count
            highScore.innerHTML  = `High Score: ${highScoreVal}`
            localStorage.setItem("HighScore", highScoreVal)
        }
    }

    snake.forEach((elem) => {
        boxes[`${elem.x}-${elem.y}`].classList.remove("fill")
    })

    snake.unshift(head)
    snake.pop()

    snake.forEach((elem) => {
        boxes[`${elem.x}-${elem.y}`].classList.add("fill")
    })
}

let intervalId
let timeInterval
let min = 0
let sec = 0
time.innerHTML = `Time ${min}:${sec}`

startBtn.addEventListener("click", () => {
    modal.style.display = "none";
    intervalId = setInterval(() => {
        render()
    }, 150)

    min = 0
    sec = 0

    timeInterval = setInterval(()=>{
        sec++
        if(sec == 60){
            min++
            sec = 0
        }

        console.log(min,sec)

        time.innerHTML = `Time ${min}:${sec}`

    },1000)
})

restartBtn.addEventListener("click", () => {
    modal.style.display = "none";
    boxes[`${food.x}-${food.y}`].classList.remove("food")
    snake.forEach((elem) => {
        boxes[`${elem.x}-${elem.y}`].classList.remove("fill")
    })
    snake = [{ x: 2, y: 3 }];
    food = { x: Math.floor(Math.random() * row), y: Math.floor(Math.random() * col) }
    direction = ""
    count = 0
    score.innerHTML = `Score: ${count}`;
    min = 0
    sec = 0
    time.innerHTML = `Time ${min}:${sec}`
    intervalId = setInterval(() => {
        render()
    }, 150)
})


addEventListener("keydown", (event) => {
    if (event.key == "ArrowUp") {
        direction = "up"
        
    } else if (event.key == "ArrowDown") {
        direction = "down"
    } else if (event.key == "ArrowRight") {
        direction = "right"
    } else if (event.key == "ArrowLeft") {
        direction = "left"
    }
})










