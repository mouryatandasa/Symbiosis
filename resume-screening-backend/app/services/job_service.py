"""Job management service."""

from typing import List, Optional
from bson import ObjectId
import structlog

from app.db.mongodb import db
from app.models.job import JobDB
from app.utils.formatters import utc_now
from app.utils.constants import JobStatus

logger = structlog.get_logger()


class JobService:
    """Service for managing Job postings."""

    @property
    def collection(self):
        return db.get_collection("jobs")

    async def create_job(self, job_data: dict, recruiter_id: str) -> dict:
        """Create a new job posting."""
        now = utc_now()
        
        job_doc = JobDB(
            **job_data,
            recruiter_id=recruiter_id,
            status=JobStatus.PUBLISHED,
            created_at=now,
            updated_at=now
        ).model_dump(exclude={"id"})
        
        result = await self.collection.insert_one(job_doc)
        job_doc["id"] = str(result.inserted_id)
        job_doc.pop("_id", None)
        
        logger.info("Job created", job_id=job_doc["id"], recruiter_id=recruiter_id)
        return job_doc

    async def get_job(self, job_id: str) -> Optional[dict]:
        """Get a single job by ID."""
        try:
            doc = await self.collection.find_one({"_id": ObjectId(job_id)})
            if doc:
                doc["id"] = str(doc["_id"])
                doc.pop("_id", None)
                return doc
        except Exception:
            pass
        return None

    async def list_jobs_by_recruiter(self, recruiter_id: str) -> List[dict]:
        """List all jobs created by a specific recruiter."""
        cursor = self.collection.find({"recruiter_id": recruiter_id}).sort("created_at", -1)
        jobs = []
        async for doc in cursor:
            doc["id"] = str(doc["_id"])
            doc.pop("_id", None)
            jobs.append(doc)
        return jobs

    async def update_job(self, job_id: str, update_data: dict, recruiter_id: str) -> Optional[dict]:
        """Update an existing job posting."""
        update_data["updated_at"] = utc_now()
        
        try:
            result = await self.collection.update_one(
                {"_id": ObjectId(job_id), "recruiter_id": recruiter_id},
                {"$set": update_data}
            )
            if result.modified_count > 0:
                return await self.get_job(job_id)
        except Exception as e:
            logger.error("Failed to update job", error=str(e))
        return None

    async def delete_job(self, job_id: str, recruiter_id: str) -> bool:
        """Delete a job posting."""
        try:
            result = await self.collection.delete_one(
                {"_id": ObjectId(job_id), "recruiter_id": recruiter_id}
            )
            return result.deleted_count > 0
        except Exception as e:
            logger.error("Failed to delete job", error=str(e))
        return False

    async def list_all_active_jobs(self, search: Optional[str] = None) -> List[dict]:
        """List all active published jobs (for candidates) with optional search."""
        query = {"status": JobStatus.PUBLISHED.value}
        
        if search:
            # Simple text search on title or description (requires text index)
            # Or regex matching for simple MVP
            query["$or"] = [
                {"title": {"$regex": search, "$options": "i"}},
                {"company_name": {"$regex": search, "$options": "i"}},
                {"description": {"$regex": search, "$options": "i"}}
            ]
            
        cursor = self.collection.find(query).sort("created_at", -1)
        jobs = []
        async for doc in cursor:
            doc["id"] = str(doc["_id"])
            doc.pop("_id", None)
            jobs.append(doc)
        return jobs


# Singleton
job_service = JobService()
