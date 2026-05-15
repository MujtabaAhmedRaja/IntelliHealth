from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.routes import router as api_router

app = FastAPI(
    title="IntelliHealth-AI Backend",
    description="Clinical Intelligence Infrastructure for Medical Imaging",
    version="1.0.0"
)

# Configure CORS for Vite Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API Routes
app.include_router(api_router, prefix="/api/v1")

@app.get("/")
async def root():
    return {
        "app": "IntelliHealth-AI Backend",
        "status": "OPERATIONAL",
        "version": "1.0.0",
        "docs": "/docs"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
