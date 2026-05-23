from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from google import genai

client = genai.Client(api_key="YOUR_API_KEY")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CodeRequest(BaseModel):
    code: str

@app.get("/")
def home():
    return {"message": "Backend is working"}

@app.post("/review")
def review_code(data: CodeRequest):

    try:

        prompt = f"""
        You are an expert code reviewer.

        Review the following code and provide:
        1. Bugs
        2. Performance improvements
        3. Security issues
        4. Best practices

        Code:
        {data.code}
        """

        response = client.models.generate_content(
            model="gemini-2.0-flash",
            contents=prompt,
        )

        return {
            "review": response.text
        }

    except Exception as e:

        error_message = str(e)

        if "429" in error_message:

            return {
                "review": """
Rate limit exceeded.

Temporary Demo Review:
- Avoid hardcoded passwords
- Use environment variables
- Add input validation
- Improve error handling
"""
            }

        return {
            "review": f"Error: {error_message}"
        }