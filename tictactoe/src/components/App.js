import './App.css';
import Header from './Header'
import Board from './Board'
import {useState} from 'react';

const PLAYERX = "Player 1 - Xs";
const PLAYER0 = "Player 2 - 0s";

function App() {
  const [turn, setTurn] = useState(PLAYER0);
  const [values, setValues] = useState([
    ["-", "-", "-"],
    ["-", "-", "-"],
    ["-", "-", "-"]
  ]);

  function appClick(rowNumber, columnNumber){
    console.log("CLICK en " + rowNumber + columnNumber);
    let valuesCopy = JSON.parse(JSON.stringify(values));
    let newMovement = turn === PLAYERX ? "X" : "0";
    valuesCopy[rowNumber][columnNumber] = newMovement;
    setTurn(turn ===PLAYERX ? PLAYER0:PLAYERX)
    setValues(valuesCopy);
  }

  return (
    <div className="App">
      <h2>TicTacToe</h2>
      <Header turn ={turn}/>
      <Board values ={values} appClick = {appClick}/>
    </div>
  );
}

export default App;
