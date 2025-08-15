const gameArea = document.getElementById("game-area");
const message = document.getElementById("message");

function createObstacle(quantity){
    for(let i = 0; i < quantity; i++){
        const obstacle = document.createElement("div");
        obstacle.classList.add("obstacle");

        const x = Math.random() * (gameArea.clientWidth - 30);
        const y = Math.random() * (gameArea.clientHeight - 30);

        obstacle.style.left = `${x}px`;
        obstacle.style.top = `${y}px`;

        obstacle.addEventListener("click", () => {
            obstacle.remove();
            checkVictory();
        })

        gameArea.appendChild(obstacle);
    }
}

function checkVictory(){
    const remainingObstacles = document.querySelectorAll(".obstacle");
    if (remainingObstacles.length === 0){
        message.textContent = "Parabens V/C Destruiu Todos O/S Obstaculos"
    }
}

createObstacle(80);