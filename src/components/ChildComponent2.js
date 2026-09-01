import React from 'react'

const ChildComponent2 = ({ setSelectedOption }) => {
  return (
    <div style={{backgroundColor:"brown"}}>
       <h5>child component 2</h5>
      <button onClick={() => setSelectedOption('Option 2')}>Option 2</button>
    </div>
  )
}

export default ChildComponent2
