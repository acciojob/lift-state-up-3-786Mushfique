import React from 'react'

const ChildComponent1 = ({ setSelectedOption }) => {
  return (
    <div style={{backgroundColor:"red"}}>
      <h5>child component 1</h5>
      <button onClick={() => setSelectedOption('Option 1')}>Option 1</button>
    </div>
  )
}

export default ChildComponent1
