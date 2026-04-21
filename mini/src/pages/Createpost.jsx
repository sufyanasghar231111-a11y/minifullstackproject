import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import { RiHeartFill,RiLoader4Fill } from "@remixicon/react";

function Createpost() {
  const navigate = useNavigate();
  let [delay, setDelay]=useState(false)
 async function handleSubmit(e){
    e.preventDefault();
    let formData=new FormData(e.target)
      axios.post('http://localhost:3000/create-post', formData)
      .then((res)=>{
        navigate('/feed')
        setDelay(false)
        e.target.reset()
      })
      .catch((err)=>{
        console.log(err);
      })
      setDelay(true)
  }
  
  useEffect(()=>{
    handleSubmit()
  },[])

  return (
    <div className='w-full pt-30 flex item-center justify-center'>
      <form 
  className="flex flex-col gap-4 w-80 h-[280px] border-2 border-gray-300 bg-white rounded-xl p-6  items-center pt-12 shadow-lg hover:shadow-xl transition-all duration-300"
  onSubmit={handleSubmit}
>
  <div className="relative w-48 h-32 bg-gradient-to-br from-blue-50 to-indigo-100 border-2 border-dashed border-blue-300 rounded-lg flex flex-col items-center justify-center hover:border-blue-400 hover:bg-blue-50 transition-all duration-200 cursor-pointer group">
    <svg className="w-12 h-12 text-blue-400 mb-2 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 16l4-4m0 0l-4-4m4 4H8m0 0l-4 4m4-4v12" />
    </svg>
    <p className="text-sm font-medium text-gray-700 group-hover:text-blue-600">Choose Image</p>
    <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF up to 10MB</p>
    <input 
      type="file" 
      name="image" 
      accept="image/*" 
      required
      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
    />
  </div>

  <div className="w-full">
    <input 
      type="text" 
      placeholder="Enter Caption" 
      name="caption" 
      required 
      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 text-sm placeholder-gray-500"
    />
  </div>
  {
    delay ? (
       <button disabled={delay} 
    type="submit"
    className={`w-full py-3 px-6 flex items-center justify-center ${delay? 'opacity-60':'opacity-100'} cursor-pointer bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-lg shadow-md hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-sm`}
  >
    <RiLoader4Fill className='rotate' />
  </button>
    ):(
       <button 
    type="submit"
    className="w-full py-3 px-6  cursor-pointer bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-lg shadow-md hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-sm"
  >
    Submit Post
  </button>
    )
  }
</form>
    </div>
  )
}

export default Createpost