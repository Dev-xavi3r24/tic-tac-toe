const gameBoard = (() => {

  let board = Array(9).fill("");
  //create GetBoard
  function getBoard(){
    return board.slice();
  }
  //create setMark

  const setMark = (index, mark) => {
    if(board[index] === ""){
      board[index] = mark;
      return true
    }
    return false
  }
  const reset = () => {
    board = Array(9).fill("");
   
  }
  return {getBoard, setMark, reset};
})();


//create createPlayer

const createPlayer = (name, mark) => {
    return {name,  mark}
}

//create gameControler

const gameController = (() => {
    const players = [
        createPlayer("Ana", "X"),
        createPlayer("Jhon", "O")
    ];

    let currentPlayer = players[0];

    const getCurrentPlayer = () => currentPlayer;

    const switchTurn = () => {
      if(currentPlayer === players[0]){
          currentPlayer = players[1]
      }
      else{
        currentPlayer = players[0]
      }
    }

    const playRound = (index) =>{
      if(gameBoard.setMark(index, currentPlayer.mark())){
        switchTurn()
      }
    }
    return {getCurrentPlayer, switchTurn, playRound};
})();

gameController.playRound(0,);
gameController.playRound(0,);
gameController.playRound(4,);

console.log(gameBoard.getBoard())
console.log(gameController.getCurrentPlayer().name)