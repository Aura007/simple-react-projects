import React from 'react'
import Index from './components/Accordian'
import Color from './components/Accordian/RandomColor/Color'
import Star from './components/Accordian/StarRating/Star'

const App = () => {
  return (
    <div>
      {/* <Index /> */}
      {/* <Color /> */}
      <Star num={10} />
      
    </div>
  )
}

export default App
