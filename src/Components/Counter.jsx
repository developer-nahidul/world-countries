

import {useState} from "react"

function Counter() {
  const [count,setCount] = useState(0)
  return (
    <div className="flex flex-col justify-center items-center gap-5 mt-5 bg-gray-400 py-5  rounded-lg">
      <p className="text-2xl font-bold text-black italic">{count}</p>
    
     <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={() => setCount(count + 5)}>Clicks</button> 
    </div>
  )
}

export default Counter
