import yt_dlp
import os

def fetch_low_res_video(url: str, output_filename: str = "temp_video.mp4") -> str:
    """
    Downloads the lowest quality version of a stream or video.
    Returns the file path if successful, or None if it fails.
    """
    
    # If an old temp video exists, delete it to save SSD space
    if os.path.exists(output_filename):
        os.remove(output_filename)

    # Configuration for yt-dlp
    ydl_opts = {
        # Fetch the worst video and audio to save bandwidth and RAM during analysis
        'format': 'worstvideo[ext=mp4]+worstaudio[ext=m4a]/worst[ext=mp4]/worst',
        'outtmpl': output_filename,
        'noplaylist': True,
        'quiet': False # Set to True later if you want less terminal spam
    }

    print(f"Starting download for: {url}")
    
    try:
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            ydl.download([url])
        print("Download complete!")
        return output_filename
    except Exception as e:
        print(f"Failed to download video: {e}")
        return None