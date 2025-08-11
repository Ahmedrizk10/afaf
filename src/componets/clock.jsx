import React from 'react'
import { useState} from 'react'
import { useEffect} from 'react'

const Clock = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <>
    <div>
    <div className="flex items-center justify-center  h-[100vh] ">
      <h1 className="text-6xl font-bold text-white mb-[200px] ">{time}</h1>
    </div>
    </div>
    </>
  )
}

export default Clock