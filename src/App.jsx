import { useState } from "react"

function App() {

  const [code, setCode] = useState("")
  const [review, setReview] = useState("")

const reviewCode = async () => {

  try {

    const response = await fetch("http://127.0.0.1:8000/review", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        code: code,
      }),
    })

    const data = await response.json()

    setReview(data.review)

  } catch (error) {

    console.log(error)

    setReview("Backend connection failed")
  }
}

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center p-10">

      <h1 className="text-5xl font-bold mb-8">
        AI Code Review Assistant
      </h1>

      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="w-[700px] h-[300px] bg-zinc-900 border border-zinc-700 rounded-xl p-4 text-white"
        placeholder="Paste your code here..."
      />

      <button
        onClick={reviewCode}
        className="mt-6 px-6 py-3 bg-blue-600 rounded-xl hover:bg-blue-700"
      >
        Review Code
      </button>

      <div className="w-[700px] mt-8 bg-zinc-900 p-6 rounded-xl border border-zinc-700 whitespace-pre-wrap">
        {review}
      </div>

    </div>
  )
}

export default App