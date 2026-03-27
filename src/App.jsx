import { useState } from "react";

const Button = ( {array, onClick, children} ) => {
  return <button className="button" disabled={array.length === 0} onClick={onClick}>{children}</button>
}

const App = () => {
  const [clickedPoints, setClickedPoints] = useState([])
  const [undoPoints, setUndoPoints] = useState([])

  const handleClick = (e) => {
    const { clientX, clientY} = e
    setClickedPoints([...clickedPoints, { clientX, clientY}])
  }

  const handleUndo = (e) => {
    e.stopPropagation()
    const newClickedPoints = [...clickedPoints]
    const undoPoint = newClickedPoints.pop()
    setClickedPoints(newClickedPoints)
    setUndoPoints([...undoPoints, undoPoint])
  }

  const handleRedo = (e) => {
    e.stopPropagation()
    const newUndoPoints = [...undoPoints]
    const redoPoint = newUndoPoints.pop();
    setUndoPoints(newUndoPoints)
    setClickedPoints([...clickedPoints, redoPoint])
  }

  return (
    <div className="screen" onClick={handleClick}>

      <Button array={clickedPoints} onClick={handleUndo}>Undo</Button>
      <Button array={undoPoints} onClick={handleRedo}>Redo</Button>

      {clickedPoints.map((clickedPoint) => {
          return <div className="clickedPoint" style={{
            position: 'absolute',
            left: clickedPoint.clientX -2,
            top: clickedPoint.clientY -1
          }}></div>
        })
      }

    </div>
  )
}

export default App
 