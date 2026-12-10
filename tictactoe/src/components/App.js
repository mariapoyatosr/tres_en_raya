import './App.css';
import Header from './Header'
import Board from './Board'
import {useState} from 'react';

const PLAYERX = "Player 1 - Xs";
const PLAYERO = "Player 2 - Os";

function App() {
  const [turn, setTurn] = useState(PLAYERX);
  const [values, setValues] = useState([
    ["-", "-", "-"],
    ["-", "-", "-"],
    ["-", "-", "-"]
  ]);

  function appClick(rowNumber, columnNumber){
    console.log("CLICK en + rowNumber + columnNumber");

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
