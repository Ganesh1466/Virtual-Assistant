import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = "AIzaSyAr6ohyHo8JTtyp4dty4XfRkMDEHpOxJVg"; 
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({  model: "gemini-1.5-flash"  });
const generationConfig={
    temperature:1,
    topP:0.95,
    topK:40,
    maxOutputTokens:30,
    responseMimeType:"text/plain",
  };
  
  
async function run(prompt) {
  const ChatSession=model.startChat({
    generationConfig,
    history :[

    ],
  })
  try {

const result = await ChatSession.sendMessage(prompt);


    return result.response.text();
  }
  catch (error) {
    console.error("Error:", error);
    return "Something went wrong!";
  }
}

export default run;
