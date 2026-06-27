from fastapi import FastAPI, HTTPException
import uvicorn
from downloader import fetch_low_res_video # Import our new function

app = FastAPI(title="Highlight Generator AI Service")

@app.get("/")
def read_root():
    return {"status": "AI Service is running", "message": "Ready to process videos"}

@app.post("/process-video/")
def process_video(video_url: str):
    
    # 1. Trigger the download
    saved_file_path = fetch_low_res_video(url=video_url)
    
    # 2. Check if the download failed
    if not saved_file_path:
        # Return a 400 Bad Request error to the client
        raise HTTPException(status_code=400, detail="Could not download video from the provided URL.")
    
    # 3. If successful, return a success response
    return {
        "url_received": video_url,
        "status": "downloaded_successfully",
        "file_path": saved_file_path,
        "next_step": "Audio analysis pending"
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)