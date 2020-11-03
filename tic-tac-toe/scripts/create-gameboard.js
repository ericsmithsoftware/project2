const X = "X";
const O = "O";
let turn;
let gameMatrix;
let playerVsCpu;
let timer;
let timeInSeconds = 0;
let gameWon = false;

function getTimer() {
  return document.getElementById('timer');
}

function getGameboard() {
  return document.getElementById('game_board');
}

function getPlayerTurnLabel() {
  return document.getElementById('player_turn');
}

function getPlayerVictory() {
  return document.getElementById('player_victory');
}

function getStartGameBtn() {
  return document.getElementById('start_game');
}

function getPlayAgainBtn() {
  return document.getElementById('play_again');
}

function resetTimer() {
  clearInterval(timer);
  timeInSeconds = 0;
  getTimer().textContent =  'Time: 00:00';
}

function padTimer(value) {
  let val = value + '';
  if (2 > val.length) {
    return '0' + val;
  }
  return val;
}

function incrementTimer() {
  ++timeInSeconds;
  let min = parseInt(timeInSeconds/60);
  let sec = parseInt(timeInSeconds%60);
  getTimer().textContent =  'Time: ' + padTimer(min) + ':' +padTimer(sec);
}

function startTimer() {
  let timerElement = getTimer();
  timerElement.textContent =  'Time: 00:00';
  timer = setInterval(incrementTimer , 1000);
}

function createRowAndGiveId(table, i) {
  let row = table.insertRow();
  row.id = 'row'+i;
  return row;
}

function createColumnWithIdAndOnclickAction(row, i, j) {
  let col = row.insertCell();
  col.id = row.id + '_col'+j;
  return col;
}

function updatePlayerTurnLabel() {
  var turn_label = getPlayerTurnLabel();
  turn_label.innerHTML = "It is " + turn +"'s turn";
  turn_label.style.visibility = 'visible';
}

function disablePlayerTurnLabel() {
  var turn_label = getPlayerTurnLabel();
  turn_label.innerHTML = '';
  turn_label.style.visibility = 'hidden';
}

function toggleTurn() {
  if(X === turn) {
    turn = O;
  } else if (O === turn) {
    turn = X;
  }
  updatePlayerTurnLabel();
}

function checkForWin(val1, val2, val3) {
  if((val1 != null && val2 != null && val3 != null) &&
    (val1 === val2 && val2 === val3 && val3 === turn)) {
      return true;
    }
  return false;
}

function didPlayerWin(row, col) {
  let rowWin = checkForWin(gameMatrix[row][0], gameMatrix[row][1], gameMatrix[row][2]);
  if(rowWin) {
    return true;
  }

  let colWin = checkForWin(gameMatrix[0][col], gameMatrix[1][col], gameMatrix[2][col]);
  if(colWin) {
    return true;
  }

  let horizDownWin = checkForWin(gameMatrix[0][0], gameMatrix[1][1], gameMatrix[2][2]);
  if(horizDownWin) {
    return true;
  }

  let horizUpWin = checkForWin(gameMatrix[0][2], gameMatrix[1][1], gameMatrix[2][0]);
  if(horizUpWin) {
    return true;
  }

  return false;
}

function disablePiecePlacement() {
  let table = getGameboard();
   for(let i = 0; i < 3; i++) {
     for(let j = 0; j < 3; j++) {
       getGameboard().rows[i].cells[j].onclick = null;
     }
   }
}

function handlePlayAgain() {
  gameWon = false;
  resetTimer();
  getPlayerVictory().innerHTML = '';
  getPlayAgainBtn().style.visibility = 'hidden';
  getStartGameBtn().style.visibility = 'visible';
  for(let i = 0; i < 3; i++){
    getGameboard().deleteRow(0);
  }
  startGame();
}

function handleGameOver(gameOverTxt) {
  clearInterval(timer);
  disablePiecePlacement();
  disablePlayerTurnLabel();
  getPlayerVictory().innerHTML = gameOverTxt;
  getStartGameBtn().style.visibility = 'hidden';
  let playAgainButton = getPlayAgainBtn();
  playAgainButton.style.visibility = 'visible';
  playAgainButton.onclick = handlePlayAgain;
}

function handleGameWon() {
  handleGameOver(turn + ' Wins!')
}

function placePiece(col) {
  col.textContent = turn;

  let x = col.id.substring(3,4);
  let y = col.id.substring(8,9);
  gameMatrix[x][y] = turn;

  if(didPlayerWin(x, y) === true){
    gameWon = true;
    handleGameWon();
  } else{
    if(isCatsGame() === true){
      handleGameOver("Cat's Game");
    } else{
      toggleTurn();
    }
  }
}

function spaceIsUnoccupied(col) {
  return col.textContent === '';
}

function getRandomCpuSpace() {
  let col;
  let row;
  let cell;
  do {
    row = getRandom(3);
    cell = getRandom(3);
    col = getGameboard().rows[row].cells[cell];
  } while(spaceIsUnoccupied(col) === false);

    return col;
    /*placePiece(col)
  if(didPlayerWin(row, cell) === true) {
    gameWon = true;
    updatePlayerClicks('auto');
    handleGameWon();
  } else{
    updatePlayerClicks('auto');
    if(isCatsGame() === true){
      handleGameOver("Cat's Game");
    } else {
      updatePlayerTurnLabel();
    }
  }*/
}

async function performCpuTurn() {
  updatePlayerClicks('none');
  updatePlayerTurnLabel();
  await sleep();
  return getRandomCpuSpace();
}

function createGameboard() {
  let table = getGameboard();
   for(let i = 0; i < 3; i++) {
    let row = createRowAndGiveId(table, i);
    for(let j = 0; j < 3; j++) {
      let col = createColumnWithIdAndOnclickAction(row, i, j);
      col.onclick = function() {
        if((spaceIsUnoccupied(col))) {
          placePiece(col);
          if(playerVsCpu === true && gameWon === false) {
            let col = performCpuTurn();
            placePiece(col);
          }
        }
      }
    }
  }
  table.style.visibility = 'visible';
}

function clearGameboard() {
  let table = getGameboard();
  for(let i = 0; i < table.rows.length; i++) {
    for(let j = 0; j < table.rows[i].cells.length; j++) {
      table.rows[i].cells[j].innerHTML = '';
    }
  }
}

function getRandom(maxPlusOne) {
  return Math.floor(Math.random() * maxPlusOne);
}

function getRandomStartingTurn() {
  return getRandom(2) < 1 ? O : X;
}

function initGameMatrix() {
  gameMatrix = new Array(3);
  for (let i = 0; i < gameMatrix.length; i++) {
    gameMatrix[i] = new Array(3);
  }
}

function createOrResetGameboard() {
  if(getGameboard().rows.length === 0) {
    startTimer();
    createGameboard();
  } else{
    resetTimer();
    startTimer();
    clearGameboard();
  }
}

function isCatsGame(){
  let table = getGameboard();
  for(let i = 0; i < table.rows.length; i++) {
    for(let j = 0; j < table.rows[i].cells.length; j++) {
      if(table.rows[i].cells[j].innerHTML === ''){
        return false;
      }
    }
  }
  return true;
}

function initTurn(startingTurn) {
  turn = startingTurn;
  updatePlayerTurnLabel();
}

function sleep() {
  return new Promise(resolve => setTimeout(resolve, 500));
}

function updatePlayerClicks(value) {
  getGameboard().style.pointerEvents = value;
}

function initPlayStyle() {
  if(document.getElementById('pvp').checked) {
    playerVsCpu = false;
  } else if(document.getElementById('pvc').checked) {
    playerVsCpu = true;
  }
}

function playGame() {
  if(document.getElementById('pvp').checked) {
    initTurn(getRandomStartingTurn());
  } else if(document.getElementById('pvc').checked) {
    if(getRandom(2) < 1) {
      initTurn(X); //player always X when player vs cpu
    } else {
      initTurn(O);
      let col = performCpuTurn();
      placePiece(col);
    }
  }
}

function startGame() {
  initGameMatrix();
  initPlayStyle();
  createOrResetGameboard();
  playGame();
}

window.addEventListener('load', function() {
  getStartGameBtn().addEventListener('click', startGame);
});
