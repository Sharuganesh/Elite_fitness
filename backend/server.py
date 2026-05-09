from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="Elite Fitness Studio API")
api_router = APIRouter(prefix="/api")


# ---------- Models ----------
class ContactLead(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    message: Optional[str] = ""
    interest: Optional[str] = "General Enquiry"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class ContactLeadCreate(BaseModel):
    name: str
    email: str
    phone: str
    message: Optional[str] = ""
    interest: Optional[str] = "General Enquiry"


class TrialBooking(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    preferred_date: str  # ISO date YYYY-MM-DD
    preferred_time: str  # e.g., "06:00 AM"
    goal: Optional[str] = ""
    plan_interest: Optional[str] = ""
    notes: Optional[str] = ""
    status: str = "pending"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class TrialBookingCreate(BaseModel):
    name: str
    email: str
    phone: str
    preferred_date: str
    preferred_time: str
    goal: Optional[str] = ""
    plan_interest: Optional[str] = ""
    notes: Optional[str] = ""


class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Elite Fitness Studio API", "status": "ok"}


@api_router.get("/health")
async def health():
    return {"status": "healthy", "service": "elite-fitness-studio"}


# Status (kept)
@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    rows = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for r in rows:
        if isinstance(r.get('timestamp'), str):
            r['timestamp'] = datetime.fromisoformat(r['timestamp'])
    return rows


# Contact leads
@api_router.post("/leads", response_model=ContactLead)
async def create_lead(payload: ContactLeadCreate):
    if not payload.name.strip() or not payload.phone.strip():
        raise HTTPException(status_code=400, detail="Name and phone are required")
    obj = ContactLead(**payload.model_dump())
    doc = obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.contact_leads.insert_one(doc)
    return obj


@api_router.get("/leads", response_model=List[ContactLead])
async def list_leads():
    rows = await db.contact_leads.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    for r in rows:
        if isinstance(r.get('created_at'), str):
            r['created_at'] = datetime.fromisoformat(r['created_at'])
    return rows


# Trial Bookings
@api_router.post("/bookings", response_model=TrialBooking)
async def create_booking(payload: TrialBookingCreate):
    if not payload.name.strip() or not payload.phone.strip() or not payload.preferred_date.strip():
        raise HTTPException(status_code=400, detail="Name, phone, and date are required")
    obj = TrialBooking(**payload.model_dump())
    doc = obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.trial_bookings.insert_one(doc)
    return obj


@api_router.get("/bookings", response_model=List[TrialBooking])
async def list_bookings():
    rows = await db.trial_bookings.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    for r in rows:
        if isinstance(r.get('created_at'), str):
            r['created_at'] = datetime.fromisoformat(r['created_at'])
    return rows


# Testimonials (Google reviews preloaded)
class Testimonial(BaseModel):
    name: str
    rating: int
    text: str
    role: Optional[str] = "Verified Member"


@api_router.get("/testimonials", response_model=List[Testimonial])
async def get_testimonials():
    return [
        Testimonial(name="Vinoth Kumar CR", rating=5, text="The best fitness centre in Kovilpatti. Plenty of space, always clean, the staff is friendly and knowledgeable, variety of classes including HIIT. Highly recommended!"),
        Testimonial(name="Aadhithyaa Pothiraj", rating=5, text="This gym has the best trainers, ambiance, latest fitness equipment, positive and energetic environment, locker rooms, well maintained showers and a diet stall. Exceeded my expectations."),
        Testimonial(name="Manikandan S", rating=5, text="Great place to workout and nice ambiance. Excellent friendly masters to workout and clear doubts. Overall nice gym."),
        Testimonial(name="Karthick Kumar R", rating=5, text="Best gym in Kovilpatti with a wide range of equipment. Customized workout plans, fitness assessments, outdoor activities — a healthy lifestyle for body and mind."),
        Testimonial(name="Alagu Vel", rating=5, text="Best place to workout in Kovilpatti. Trainers are very friendly and supportive. Nice ambience. Premium gym!"),
        Testimonial(name="Hari Haran", rating=5, text="Best gym I have ever been to. I'm here to weight loss. I appreciate my trainer Shankar sir who trains me well. Love going regularly."),
        Testimonial(name="Dhana Sekar", rating=5, text="Fantastic facility with everything you need for a great workout. The best gym in town. Trainers are knowledgeable and professional."),
        Testimonial(name="Hari Vishal", rating=5, text="Good gym, run by professional people. Definitely the only place in KVP with AC. Highly recommended!"),
        Testimonial(name="Selvendran Thangapandian", rating=5, text="Great gym! Clean, well-equipped, and spacious. Friendly staff and excellent group classes. Highly recommend!"),
        Testimonial(name="Selva Ganesh", rating=5, text="Best place to workout. Knowledgeable trainers and quality equipment make every workout a success. Excellent experience."),
        Testimonial(name="Krishna Moorthi", rating=5, text="Clean, hygienic and peaceful ambience to do workouts."),
        Testimonial(name="Raj Mohan", rating=5, text="Kovilpatti's best gym and imported equipment!"),
    ]


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
