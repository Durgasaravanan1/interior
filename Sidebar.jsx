import React from 'react'

function Sidebar() {
  return (
    <>
    <div className='m-3'>
        <div className='d-flex flex-column gap-3'>
        <img className="logo" src="src\assets\instagramtxt.png" alt=""  />
        <div><i className="bi bi-house-door"></i>Home</div>
        <div><i className="bi bi-search"></i>Search</div>
        <div><i className="bi bi-compass"></i>Explore</div>
        <div><i className="bi bi-file-earmark-play-fill"></i>Reels</div>
        <div><i className="bi bi-chat-left"></i>Message</div>
        <div><i className="bi bi-bell-fill"></i>Notifications</div>
        <div><i className="bi bi-file-plus-fill"></i>Create</div>
        <div><i className="bi bi-person-fill"></i>Profile</div>
        </div>
       <div className='d-flex flex-column gap-3 position-fixed bottom-0 mb-3'>
         <div><i className="bi bi-threads"></i>Threads</div>
         <div><i className="bi bi-three-dots-vertical"></i>More</div>
        </div>

    </div>
    
    
    </>
    
  )
}

export default Sidebar