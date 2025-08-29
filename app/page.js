"use client"

import { useState } from "react";

import { runChat } from "@/app/chat/api"


export default function Home() {
  const [response,setResponse]=useState([])
  const [loading,setLoading]=useState(false)

  async function ask_bot(params) {
    setLoading(true)
      const resp=await runChat(params)
      setResponse([...response,{
        bot:resp,
        you:params
      }])
      setLoading(false)
  }

  const responseComponents=response.reverse().map((r)=><div key={r.you}>
    <div className="you">{r.you}</div>
    <div className="bot">{r.bot}</div>
  </div>)

  const handleSend=()=>{
    const input=document.getElementById("user-message")
    ask_bot(input.value)
    input.value=''
  }


  return (
    <div>
      <nav>
        <h1>Chatbot</h1>
      </nav>
      <div className="main">
        <div>
          {responseComponents}
        </div>
        <div className="message-box">
          <input id="user-message"></input>
          {loading?"loading":<button onClick={handleSend}>Send</button>}
        </div>
      </div>
    </div>
  );
}
