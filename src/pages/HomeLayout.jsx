import React from 'react'
import { Outlet } from 'react-router-dom'

const HomeLayout = () => {
  return (
    <div>
      <nav>navbar</nav>
      <Outlet /> {/* This will render the child routes (Login, Register, Dashboard) */}
    </div>
  )
}

export default HomeLayout
