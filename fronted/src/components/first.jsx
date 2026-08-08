// import React from 'react'
// import {useState} from 'react'
// import { useNavigate,Link } from "react-router-dom";

// const First = () => {
//     const [message,setMessage]=useState("")
//     const [count, setCount] = useState(0);

//     const messages = ["Why 😢", "Don't do this 😭", "Please 😭🙏"];

   
//     const noClick=()=>{
//    if (count < 3) {
//       setMessage(messages[count]);
//        let newCount= count+1;
//       setCount(newCount);

//        if(newCount===3){

//         setTimeout(()=>{
// navigation.navigate('/Landing')
//         },500)
      
//     }
     
//       }

    
//     };
//   return (

//     <>
//     <div className='h-screen w-screen bg-black text-white'>
     
 
//        <Link to="/date">yes</Link>

//        {count < 3 && (
//           <button
//             onClick={noClick || yesClick}
//             style={{
//               transform: `scale(${1 - count * 0.3})`,
//               transition: "0.3s"
//             }}
//             className="bg-red-500 text-white px-6 py-2 rounded"
//           >
//             No
//           </button>
//         )}
 
// <div>{count}</div>
// <div>{message}</div>

//     </div>
//     </>
//   )
// }

// export default First


import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const First = () => {
  const [message, setMessage] = useState("");
  const [count, setCount] = useState(0);
  const navigate = useNavigate();

  const messages = ["Why 😢", "Don't do this 😭", "Please 😭🙏"];

  const noClick = () => {
    if (count < 3) {
      setMessage(messages[count]);
      let newCount = count + 1;
      setCount(newCount);

      // if (newCount === 3) {
      //   setTimeout(() => {
      //     navigate("/Landing");
      //   }, 800);
      // }
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col justify-center items-center 
    bg-gradient-to-r from-pink-500 via-red-400 to-purple-500 animate-gradient-x text-white">

      {/* Heading */}
      <h1 className="text-3xl font-bold mb-6 animate-bounce cursive-text">
        💖 Will You Go On a Date With Me? 💖
      </h1>

      {/* Message */}
      {message && (
        <p className="mb-4 text-xl animate-pulse">{message}</p>
      )}

      {/* Buttons */}
      <div className="flex gap-6 items-center">
        
        {/* YES BUTTON */}
        <Link to="/date">
          <button className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded-lg text-lg shadow-lg transition-all duration-300 hover:scale-110">
            Yes 😍
          </button>
        </Link>

        {/* NO BUTTON */}
        {count < 3 && (
          <button
            onClick={noClick}
            style={{
              transform: `scale(${1 - count * 0.2})`,
              transition: "0.3s",
            }}
            className="bg-red-500 hover:bg-red-600 px-6 py-2 rounded-lg text-lg shadow-lg"
          >
            No 😭
          </button>
        )}
      </div>

      {/* Cute Footer */}
      <p className="mt-8 text-sm opacity-80 animate-pulse">
        Please think again 💔🥺
      </p>
    </div>
  );
};

export default First;