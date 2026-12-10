import Square from './Square'
export default function Board(props){
    return <div>
        {
          props.values.map((rowValues, index) => {
            let row = rowValues.map((value, columnIndex) => {
              return <Square boardClick={props.appClick} value ={value}/>
            })
            return <div>{row}</div>
          })
        }
      </div>
}