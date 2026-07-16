import React, { useEffect } from 'react'
import { useState } from 'react'
import { useLoaderData } from 'react-router-dom'
function Github() {
    const followers = useLoaderData()
    // const [followers, setFollowers] = useState([]);
    // useEffect(()=>{
    //     fetch('https://api.github.com/users/mukund58/followers')
    //     .then((res)=>res.json())
    //     .then((data)=>{
    //         console.log(data)
    //         setFollowers(data)
    //     })
    // },[])
  return (
    <div className='text-3xl text-center  text-gray-600 font-bold bg-white '>
      Github Followers : {followers.length}
      <div className='grid grid-cols-4 gap-4'>
        {followers.map((follower)=>(
            <div key={follower.id} className='bg-gray-100 p-4 rounded-lg shadow-md'>
                <img src={follower.avatar_url} alt={follower.login} className='w-16 h-16 rounded-full mx-auto mb-2'/>
                <h3 className='text-lg font-semibold text-center'>{follower.login}</h3>
            </div>
        ))}
      </div>
    </div>
  )
}

export default Github

export const GithubInfoLoader = async () => {
    const res = await fetch('https://api.github.com/users/mukund58/followers');
    const data = await res.json();
    console.log(data)
    return data;
}