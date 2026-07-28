
// import React, { useState } from 'react'
// import { GoogleGenAI } from "@google/genai";

// const ai = new GoogleGenAI({
//   apiKey: import.meta.env.VITE_API_KEY,
// });

// const App = () => {

//   const [question, setQuestion] = useState("")
//   const [result, setResult] = useState("")
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState("")

// async function askQuestion() {
//   if (!question.trim()) return;
  
//   setLoading(true);
//   setError("");
//   setResult("");

//   try {
//     const response = await ai.models.generateContent({
//       model: "gemini-2.0-flash",
//       contents: question,
//     });

//     const reply = response?.text || "No response from AI";
//     setResult(reply);
//     console.log("AI Reply:", reply);
//   } catch (err) {
//     setError(err.message || "API Error - please try again");
//   } finally {
//     setLoading(false);
//   }
  
// }
//   return (
//     <div className='h-screen w-full flex justify-center items-center'>
//       <div className='border-2 rounded-4xl overflow-hidden flex flex-col items-center p-4'>
//         <input value={question} onChange={(e) => setQuestion(e.target.value)}  type="text" placeholder='Ask anything' className='border-none outline-none text-center py-4 px-8' />
//         <button onClick={askQuestion} disabled={loading} className='bg-blue-400 py-4 px-8 rounded-4xl overflow-hidden active:scale-90 disabled:opacity-50'>
//           {loading ? "Thinking..." : "Ask"}
//         </button>

//         {result && (
//           <div className='mt-4 p-4 bg-gray-800 rounded-xl max-w-md'>
//             <p className='text-white text-left whitespace-pre-wrap'>{result}</p>
//           </div>
//         )}
//         {error && (
//           <div className='mt-4 p-4 bg-red-900/50 rounded-xl max-w-md border border-red-500'>
//             <p className='text-red-300 text-sm'>{error}</p>
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }




import React, { useState } from 'react'
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_API_KEY,
});

const App = () => {

  const [question, setQuestion] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

async function askQuestion() {
  if (!question.trim()) return;
  
  setLoading(true);
  setError("");
  setResult("");

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: question,
    });

    const reply = response?.text || "No response from AI";
    setResult(reply);
    console.log("AI Reply:", reply);
  } catch (err) {
    setError(err.message || "API Error - please try again");
  } finally {
    setLoading(false);
  }
  
}
  return (
    <div className='h-screen w-full flex justify-center items-center'>
      <div className='border-2 rounded-4xl overflow-hidden flex flex-col items-center p-4'>
        <input value={question} onChange={(e) => setQuestion(e.target.value)}  type="text" placeholder='Ask anything' className='border-none outline-none text-center py-4 px-8' />
        <button onClick={askQuestion} disabled={loading} className='bg-blue-400 py-4 px-8 rounded-4xl overflow-hidden active:scale-90 disabled:opacity-50'>
          {loading ? "Thinking..." : "Ask"}
        </button>

        {result && (
          <div className='mt-4 p-4 bg-gray-800 rounded-xl max-w-md'>
            <p className='text-white text-left whitespace-pre-wrap'>{result}</p>
          </div>
        )}
        {error && (
          <div className='mt-4 p-4 bg-red-900/50 rounded-xl max-w-md border border-red-500'>
            <p className='text-red-300 text-sm'>{error}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App


