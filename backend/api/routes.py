from fastapi import APIRouter, UploadFile, File, HTTPException
from pydantic import BaseModel
from typing import Optional
from core.engine import simulate_inference, get_system_telemetry
import uuid

router = APIRouter()

class DemoRequest(BaseModel):
    full_name: str
    organization: str
    clinical_role: str
    email: str
    phone: Optional[str] = None
    message: Optional[str] = None

@router.get("/system/status")
async def system_status():
    """Return live system telemetry."""
    return get_system_telemetry()

@router.post("/diagnose/upload")
async def upload_scan(file: UploadFile = File(...)):
    """Handle medical image upload and trigger simulated inference."""
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Invalid file type. Must be an image/DICOM.")
    
    scan_id = str(uuid.uuid4())[:8].upper()
    result = await simulate_inference(scan_id)
    return result

@router.post("/demo/request")
async def submit_demo_request(request: DemoRequest):
    """Handle demo request form submissions."""
    # In a real app, this would save to a database or send an email
    print(f"NEW DEMO REQUEST: {request.full_name} from {request.organization}")
    return {"status": "SUCCESS", "message": "Demo request received. Our clinical team will reach out shortly."}
