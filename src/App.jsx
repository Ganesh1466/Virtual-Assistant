import React,{useContext} from 'react'
import "./index.css"
import va from "./assets/ai-imge.png"
import ve from './assets/speak.gif'
import ai from'./assets/aiVoice.gif'
import  { DataContext } from './Context/UserContext'




const App = () => {
  
let {recognition,speaking,setSpeaking,text,setResponse,response,setText}= useContext(DataContext)

  return (
    <div className='main'>
      <img src={va} alt='' id='nova'></img>
      <span>I'm Nova Your Virtual Assistant</span>
    {!speaking?
    <button  onClick={()=>{
      setText("listening")
      setSpeaking(true)
      setResponse(false)
      recognition.start()
      
    }}id="btn">Click Here<i className='bxr  bx-microphone-alt'  ></i> </button>
  :
  <div className="response">
    {!response?  <img  id="img-speaking"src={ve} alt="" />
    :<img  id="ai"src={ai} alt="" />}
    
    <p>{text}</p>
  </div>
  }
    
    </div>

    
  )
}

export default App
