
import './App.css'
import "animate.css";
import { useState } from 'react';
import { HiOutlineExternalLink } from "react-icons/hi";
import moment from 'moment';
import { toast, ToastContainer } from 'react-toastify';
import axios from "axios"
const API_KEY="AIzaSyAY90bAHXDOFOHVL4 - r2VFUJD7kzAeAo5Q"
function App() {
  const[message,setMessage]=useState("")
  const[chats,setChats]=useState([])
  const[isTyping,setTyping]=useState(false)

 const createChat = async(e)=>{
  try{
      e.preventDefault()
      setChats((prev) => [
        ...prev,
        {
          sender: "me",
          message: message,
          createdAt: new Date(),
     
          
        },
      ]);
      setMessage(" ")
      setTyping(true)
      const payload={
      contents:{
        parts:{
          text:`Answer in this short ${message}`
        }
      }
      }
      const options = {
        headers: {
          "X-goog-api-key": API_KEY,
        },
      }; 
   const {data}= await axios.post(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",payload,options
      );
     const aiResult=(data.candidates[0].content.parts[0].text);
     setChats((prev) => [
       ...prev,
       {
         sender: "ai",
         message: aiResult,
         createdAt: new Date(),
       },
     ]);
      

  }
  catch(err){
    toast.error(err.message)
    
  }
  finally{
    setTyping(false)
  }


 }

  return (
    <>
      <div className="bg-gray-200 min-h-screen">
        <div className="lg:w-9/12 mx-auto bg-white min-h-screen pt-12 pb-48 min-h-screen">
          <h1 className="text-3xl font-bold text-center ">🤖AI CHAT</h1>

          <div className="p-8 space-y-6">
            {chats.map((item, index) =>
             
            {
              
              return (
                <div key={index}>
                  {item.sender === "me" && (
                    <div className="flex flex-col gap-2 justify-start animate__animated animate__fadeIn">
                      <small className="text-gray-500 text-sm font-medium animate__animated animate__fadeIn"></small>
                      <div className="bg-rose-200 text-black font-medium px-6 py-3 rounded-xl w-9/12">
                        {item.message}
                        <div className="flex justify-end text-gray-900 text-xs">
                          <label>
                            {moment(item.createdAt).format(
                              "MM DD YY, hh:mm:ss A"
                            )}
                          </label>
                        </div>
                      </div>
                    </div>
                  )}
                  {item.sender === "ai" && (
                    <div className="flex items-end flex-col gap-2 animate__animated animate__fadeIn">
                      <small className="text-gray-500 text-sm font-medium animate__animated animate__fadeIn"></small>
                      <div className="bg-green-200 text-black font-medium px-6 py-3 rounded-xl w-fit">
                        {item.message}
                        <div className="flex justify-end text-gray-900 text-xs">
                          <label>
                            {moment(item.createdAt).format(
                              "MM DD YY, hh:mm:ss A"
                            )}
                          </label>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {isTyping && (
            <div className="flex justify-end p-5">
              <small className="text-gray-500 text-sm font-medium animate__animated animate__fadeIn">
                Typing.......
              </small>
            </div>
          )}
          <div className="bg-indigo-600 Lg:p-8 p-4 fixed bottom-0 lg:w-9/12 w-full">
            <form className="flex gap-4" onSubmit={createChat}>
              <input
                required
                className="bg-white rounded-xl p-6 w-full"
                placeholder="Ask anything with AI"
                // value={message}
                onChange={(e) => setMessage(e.target.value.trim())}
              />
              <button className="bg-yellow-500 px-12 rounded-xl text-white flex flex-col justify-center items-center hover:bg-green-400 transition-transform duratio-300 cursor-pointer hover:scale-105 ">
                Send
                <HiOutlineExternalLink className="text-xl" />
              </button>
            </form>
          </div>
        </div>
        <ToastContainer />
      </div>
    </>
  );
}

export default App
