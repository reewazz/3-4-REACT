import React from 'react'

const ApiImage = ({path}) => {
  return (
     <img
              src={`http://localhost:8000/${path}`}
              alt={path} 
            />
  )
}

export default ApiImage