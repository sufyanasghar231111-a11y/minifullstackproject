import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { RiLoader4Fill } from '@remixicon/react'
import { useNavigate } from 'react-router-dom'

function Feed() {
  let [post, setPost] = useState([

  ])

  let [loading, setLoading]=useState({})
  useEffect(() => {
    async function fetchData() {
      try {
        let res = await axios.get('http://localhost:3000/post')
        setPost(res.data.post)
        
      }
      catch (e) {
        console.log(e);
      }
    }
    fetchData()
  }, [])

    async function handleDelete(id) {
      try {
        let res = await axios.delete(`http://localhost:3000/delete-post/${id}`)
        setTimeout(() => {
          setPost(prev => prev.filter(elem => elem._id !==id))  
          setLoading(prev => ({
          ...prev,
          [id]:false
        }))
        }, 1500);
      setLoading(prev => ({
          ...prev,
          [id]:true
        }))
      }
      catch (e) {
        console.log(e);
      }
    }
  

  const [color, setColor] = useState([])
  function handleColor(id) {
    setColor(prev => ({
      ...prev,
      [id]: !prev[id]
    }))
  }
  return (
    <div className="w-full min-h-screen bg-gray-100 p-6">
      {
        post.length > 0  ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {
              post.map((elem) => {
                return (
                  <div
                    key={elem._id}
                    className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
                  >
                    <div className="w-full h-52 overflow-hidden">
                      <img
                        src={elem.image}
                        alt="post"
                        className="w-full h-full object-cover transform origin-center hover:scale-110 transition duration-500 ease-in-out"
                      />
                    </div>

                    <div className="p-4 flex flex-col gap-2">
                      <h1 className="text-gray-800 font-semibold text-lg">
                        {elem.caption}
                      </h1>
                      <div className='flex items-center justify-between'>

                        <button onClick={() => { handleColor(elem._id) }} className={`self-start px-4 py-1 text-sm  ${color[elem._id] ? 'text-white bg-red-500' : 'text-red-500'} cursor-pointer rounded-full hover:bg-red-500 hover:text-white transition duration-300`}>
                          Like
                        </button>
                        {
                          loading[elem._id]? (
                            <button disabled={loading[elem._id]} className={`bg-red-500 ${loading[elem._id]? 'opacity-60 cursor-not-allowed px-5':'opacity-100 cursor-pointer px-3'} rounded-full  py-0.5 text-white font-semibold cursor-pointer`}><RiLoader4Fill className='rotate w-4 h-4' /></button>
                          ):(
                            <button  onClick={() => { handleDelete( elem._id) }} className='bg-red-500 rounded-full px-3 py-0.5 text-sm text-white font-semibold cursor-pointer'>Delete</button>
                          )
                        }
                      </div>
                    </div>
                  </div>
                )
              })
            }
          </div>
        ) : (
          <div className="flex justify-center items-center h-[70vh]">
            <h1 className="text-xl font-semibold text-gray-500 animate-pulse">              
                  <RiLoader4Fill className='rotate' />
            </h1>
          </div>
        )
      }
    </div>
  )
}

export default Feed