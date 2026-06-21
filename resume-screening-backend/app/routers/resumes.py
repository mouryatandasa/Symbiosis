"""Resumes router."""

from fastapi import APIRouter, Depends, UploadFile, File, HTTPException, status
from app.core.dependencies import get_current_user
from app.services.file_service import file_service
from app.services.ai_service import ai_service
from app.db.mongodb import resumes_collection
from app.utils.formatters import utc_now
from app.utils.constants import ParseStatus

router = APIRouter()


@router.post("/upload")
async def upload_resume(
    file: UploadFile = File(...), 
    current_user: dict = Depends(get_current_user)
):
    if not file.filename.lower().endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are supported")
        
    user_id = str(current_user["_id"])
    
    # 1. Upload to Cloudinary
    try:
        url, public_id = await file_service.upload_file(file)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"File upload failed: {str(e)}")

    # 2. Parse using Gemini
    try:
        raw_text, parsed_data = await ai_service.parse_resume(url)
        parse_status = ParseStatus.COMPLETED if parsed_data else ParseStatus.FAILED
    except Exception as e:
        raw_text, parsed_data = None, None
        parse_status = ParseStatus.FAILED

    # 3. Save to MongoDB
    now = utc_now()
    resume_doc = {
        "user_id": user_id,
        "file_url": url,
        "file_public_id": public_id,
        "file_name": file.filename,
        "file_type": file.content_type or "application/pdf",
        "file_size": file.size or 0,
        "raw_text": raw_text,
        "parsed_data": parsed_data,
        "is_active": True,
        "parse_status": parse_status.value,
        "parse_error": None if parsed_data else "Failed to extract structured data",
        "version": 1,
        "created_at": now,
        "updated_at": now
    }
    
    # Mark existing resumes as inactive
    await resumes_collection().update_many(
        {"user_id": user_id},
        {"$set": {"is_active": False}}
    )
    
    result = await resumes_collection().insert_one(resume_doc)
    resume_doc["id"] = str(result.inserted_id)
    resume_doc.pop("_id", None)
    
    return {
        "message": "Resume uploaded successfully",
        "resume": resume_doc
    }


@router.get("/me")
async def list_my_resumes(current_user: dict = Depends(get_current_user)):
    user_id = str(current_user["_id"])
    cursor = resumes_collection().find({"user_id": user_id}).sort("created_at", -1)
    resumes = []
    async for resume in cursor:
        resume["id"] = str(resume["_id"])
        resume.pop("_id", None)
        resumes.append(resume)
        
    return resumes


@router.get("/{resume_id}/status")
async def get_resume_status(resume_id: str):
    return {"message": f"Get status for resume {resume_id}"}


@router.delete("/{resume_id}")
async def delete_resume(resume_id: str):
    return {"message": f"Delete resume {resume_id}"}


@router.post("/{resume_id}/set-active")
async def set_active_resume(resume_id: str):
    return {"message": f"Set active resume {resume_id}"}
