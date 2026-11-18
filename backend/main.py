
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="CareerLens AI",
    description="AI-Powered Resume Analysis and Job Recommendation System",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "Welcome to CareerLens AI",
        "status": "Backend is running successfully"
    }

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "project": "CareerLens AI",
        "version": "1.0.0"
    }
