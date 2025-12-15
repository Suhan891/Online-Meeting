import React from 'react'

function landing() {
  return (
    <div className="landingPageContainer">
      <nav className="flex justify-between text-base text-gray-200 p-10">
        <div><h1 className="text-6xl font-bold">Video Call</h1></div>
        <div className="text-3xl mt-5 pt-5 flex gap-[45px] justify-around text-shadow-fuchsia-100">
            <h2>Join as Guest</h2>
            <h2>Register</h2>
            <button className="rounded-2xl w-30 p-5 bg-amber-600">Log In</button>
        </div>
      </nav>
    </div>
  )
}

export default landing
