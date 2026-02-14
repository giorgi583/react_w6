import { logDOM } from '@testing-library/dom';
import React, { useState } from 'react'

const GifSearch = () => {
const [input, setInput] = useState('')
const [result, setResult] = useState([])
const [isLoading, setloading] = useState(false)
const [error, seterror] = useState('')
const key = 'GFw9LsBbE8Cft5HItjh9qUxLILbNZ0NW';
const endpoint = `https://api.giphy.com/v1/gifs/search?api_key=${key}&q=${input}&limit=12&rating=g`;
async function getGif() {
    setloading(true)
try { const result = await fetch(endpoint);
const data = await result.json();
console.log(data.data)
setResult(data.data) }
catch (error) {
   seterror('Gif Not Found :(')
}
finally {
setloading(false)
}
}

  return (
    <div>
        {isLoading ? <div className="loading"></div> : null}
        <input type="text" placeholder='search gif' value={input} onChange={e => setInput(e.target.value)} onKeyDown={e=>e.key === 'Enter'? getGif() : null} />
        <button onClick={getGif}>search</button>
       <div className="imgs"> {result ? result.map((gif, i) =><div key={i} className='image'> <img  src={gif.images.fixed_height.url}/></div>) : <div>{error} </div>}</div>
    </div>
  )
}

export default GifSearch