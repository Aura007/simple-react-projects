import React, { useState } from 'react'
import { FaStar } from 'react-icons/fa'

const Star = ({ num = 5 }) => {
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)

  function handleClick(curIndex) {
    setRating(curIndex)
  }

  function handleEnter(curIndex) {
    setHover(curIndex)
  }

  function handleLeave() {
    setHover(0)
  }

  return (
    <div>

        <h1 style={{display:'flex', justifyContent:'center'}}>Star Rating</h1>
      {[...Array(num)].map((_, index) => {
        index += 1
        return (
          <FaStar
            key={index}
            onClick={() => handleClick(index)}
            onMouseEnter={() => handleEnter(index)}
            onMouseLeave={handleLeave}
            size={40}
            color={index <= (hover || rating) ? '#ffc107' : '#e4e5e9'}
            style={{ cursor: 'pointer',marginBottom:'30px'}}
          />
        )
      })}
    </div>
  )
}

export default Star
