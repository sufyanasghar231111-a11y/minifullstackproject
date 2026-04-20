import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Createpost from './pages/Createpost'
import Feed from './pages/Feed'

function App() {
  return (
    <div className='w-full '>
      <Routes>
        <Route path='/' element={<Createpost />} />
        <Route path='/feed' element={<Feed />} />
      </Routes>
    </div>
  )
}

export default App