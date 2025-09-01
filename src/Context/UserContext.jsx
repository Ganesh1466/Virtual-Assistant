import React, { createContext, useState } from 'react'
import run from '../gemeni'
 export const DataContext =createContext()

 const UserContext = ({children}) => {
  let [speaking,setSpeaking]=useState(0)
  let [text,setText]=useState("listening")
  let [response,setResponse]=useState(false)
   //This is for Speaking text 
    const speak= (text)=>{
let textSpeak=new SpeechSynthesisUtterance(text)
textSpeak.volume=1;
textSpeak.rate=1;
textSpeak.pitch=1;
textSpeak.lang="hi-GB";
window.speechSynthesis.speak(textSpeak)
    }
    //Making Ai Function
   async  function aiResponse(prompt){
    let Text=await run(prompt)
    //This newtext variable is create for Replacing Google name By My name
    let newText=Text.split("**")&&Text.split("*")&&Text.replace("google","Ganesh Ghule Sir")
    &&Text.replace("Google","Ganesh Ghule Sir")
    setText(newText)
     speak(newText)
   //Speaking from Gemini
     setResponse(true)
    setTimeout(()=>{
      setSpeaking(false)
      
    },7000)
       
  
   }
   //From Here The microphone Get Active in chrome region
    let speechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition
   let recognition=new speechRecognition()
   recognition.onresult=(e)=>{
    let currentIndex=e.resultIndex
    let transcript=e.results[currentIndex][0].transcript
    setText(transcript)
  
    takeCommand(transcript.toLowerCase())
   }
//Time function Telling current Time Now
function tellTime(){
    let now = new Date();
    let hours= now.getHours();
    let minute =now.getMinutes();

    let ampm= hours>=12 ? "PM":"AM"
    hours=hours%12;
    hours=hours?hours:12;

  minute=minute<10 ? "0"+minute:minute;
    
let timeString=`The Time is ${hours}:${minute}${ampm}`
speak(timeString)
}

function takeCommand(command){
  if (command.includes("open") && command.includes("youtube")) {
    window.open("https://www.youtube.com/", "_blank");
    speak("Opening YouTube");
    setText("Opening YouTube");
     setResponse(true)
    setTimeout(() =>
       setSpeaking(false), 7000);
  }else if (command.includes("open") && command.includes("google")) {
    window.open("https://www.google.com/", "_blank");
    speak("Opening Google");
    setText("Opening google");
     setResponse(true)
    setTimeout(() =>
       setSpeaking(false), 7000);
  } else if (command.includes("open") && command.includes("instagram")) {
    window.open("https://www.instagram.com/","_blank");
    speak("Opening instagram");
    setText("Opening instagram");
     setResponse(true)
    setTimeout(() =>
       setSpeaking(false), 7000);
    }
    else if(command.includes("what is time now")){
        speak(tellTime())
         setResponse(true)
          setTimeout(() =>
       setSpeaking(false), 7000);
        }
     else  {
    aiResponse(command);
  }
 }
   
    let value ={
recognition,
speaking,
setSpeaking,
text,
setText,
response,
setResponse

   }
  
  return (
    <div>
        <DataContext.Provider value={value}> 
            {children}
             </DataContext.Provider>
        
    </div>
  )
}
  
export default UserContext;