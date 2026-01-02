from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SummarizeRequest(BaseModel):
    url: str

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/summarize")
def summarize(data: SummarizeRequest):
    return {
        "title" : "임시 요약 결과",
        "summary" : f"{data.url} 에 대한 요약입니다.",
        "category" : "기타"    
    }