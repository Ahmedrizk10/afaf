import React from 'react';
import { FaHouse } from "react-icons/fa6";
import { LuListTodo, LuTimer } from "react-icons/lu";

const Nav = () => {
  return (
    <div>
      <div className='flex justify-center items-center container mx-auto h-16 gap-10 bg-[#2E2446] text-white rounded-full w-[250px] fixed bottom-0 left-1/2 transform -translate-x-1/2 mb-2 border-2 border-white'>
        <div className='flex justify-center items-center p-4 cursor-pointer hover:bg-[#A27EF9] rounded-full transition duration-400'>
          <FaHouse />
        </div>
        <div className='flex justify-center items-center p-4 cursor-pointer hover:bg-[#A27EF9] rounded-full transition duration-400'>
          <LuTimer />
        </div>
        <div className='flex justify-center items-center p-4 cursor-pointer hover:bg-[#A27EF9] rounded-full transition duration-400'>
          <LuListTodo />
        </div>
      </div>
    </div>
  );
};

export default Nav;
