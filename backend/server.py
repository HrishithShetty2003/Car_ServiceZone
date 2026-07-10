# from fastapi import FastAPI, APIRouter, HTTPException
# from dotenv import load_dotenv
# from starlette.middleware.cors import CORSMiddleware
# from motor.motor_asyncio import AsyncIOMotorClient
# import os
# import logging
# from pathlib import Path
# from pydantic import BaseModel, Field, ConfigDict
# from typing import List, Optional
# import uuid
# from datetime import datetime, timezone


# ROOT_DIR = Path(__file__).parent
# load_dotenv(ROOT_DIR / '.env')

# mongo_url = os.environ['MONGO_URL']
# client = AsyncIOMotorClient(mongo_url)
# db = client[os.environ['DB_NAME']]

# app = FastAPI()
# api_router = APIRouter(prefix="/api")


# # ----- Models -----
# class BookingCreate(BaseModel):
#     name: str = Field(..., min_length=1, max_length=100)
#     phone: str = Field(..., min_length=6, max_length=20)
#     email: Optional[str] = Field(default=None, max_length=200)
#     vehicle_type: str = Field(..., min_length=1, max_length=50)
#     service_type: str = Field(..., min_length=1, max_length=100)
#     preferred_date: Optional[str] = Field(default=None, max_length=50)
#     message: Optional[str] = Field(default=None, max_length=2000)


# class Booking(BaseModel):
#     model_config = ConfigDict(extra="ignore")

#     id: str = Field(default_factory=lambda: str(uuid.uuid4()))
#     name: str
#     phone: str
#     email: Optional[str] = None
#     vehicle_type: str
#     service_type: str
#     preferred_date: Optional[str] = None
#     message: Optional[str] = None
#     created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# # ----- Routes -----
# @api_router.get("/")
# async def root():
#     return {"message": "Service Zone API"}


# @api_router.post("/bookings", response_model=Booking)
# async def create_booking(payload: BookingCreate):
#     booking = Booking(**payload.model_dump())
#     doc = booking.model_dump()
#     doc['created_at'] = doc['created_at'].isoformat()
#     await db.bookings.insert_one(doc)
#     return booking


# @api_router.get("/bookings", response_model=List[Booking])
# async def list_bookings():
#     docs = await db.bookings.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
#     for d in docs:
#         if isinstance(d.get('created_at'), str):
#             try:
#                 d['created_at'] = datetime.fromisoformat(d['created_at'])
#             except Exception:
#                 d['created_at'] = datetime.now(timezone.utc)
#     return docs


# app.include_router(api_router)

# app.add_middleware(
#     CORSMiddleware,
#     allow_credentials=True,
#     allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# logging.basicConfig(
#     level=logging.INFO,
#     format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
# )
# logger = logging.getLogger(__name__)


# @app.on_event("shutdown")
# async def shutdown_db_client():
#     client.close()

# The working format before confirmation working
# from fastapi import FastAPI, APIRouter, HTTPException
# from dotenv import load_dotenv
# from starlette.middleware.cors import CORSMiddleware
# from motor.motor_asyncio import AsyncIOMotorClient
# import os
# import logging
# from pathlib import Path
# from pydantic import BaseModel, Field, ConfigDict
# from typing import List, Optional
# import uuid
# from datetime import datetime, timezone
# import resend


# ROOT_DIR = Path(__file__).parent
# load_dotenv(ROOT_DIR / '.env')

# mongo_url = os.environ['MONGO_URL']
# client = AsyncIOMotorClient(mongo_url)
# db = client[os.environ['DB_NAME']]

# resend.api_key = os.environ.get('RESEND_API_KEY')
# OWNER_EMAIL = os.environ.get('OWNER_EMAIL')
# FROM_EMAIL = os.environ.get('FROM_EMAIL', 'onboarding@resend.dev')

# app = FastAPI()
# api_router = APIRouter(prefix="/api")

# logging.basicConfig(
#     level=logging.INFO,
#     format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
# )
# logger = logging.getLogger(__name__)


# # ----- Models -----
# class BookingCreate(BaseModel):
#     name: str = Field(..., min_length=1, max_length=100)
#     phone: str = Field(..., min_length=6, max_length=20)
#     email: Optional[str] = Field(default=None, max_length=200)
#     vehicle_type: str = Field(..., min_length=1, max_length=50)
#     service_type: str = Field(..., min_length=1, max_length=100)
#     preferred_date: Optional[str] = Field(default=None, max_length=50)
#     message: Optional[str] = Field(default=None, max_length=2000)


# class Booking(BaseModel):
#     model_config = ConfigDict(extra="ignore")

#     id: str = Field(default_factory=lambda: str(uuid.uuid4()))
#     name: str
#     phone: str
#     email: Optional[str] = None
#     vehicle_type: str
#     service_type: str
#     preferred_date: Optional[str] = None
#     message: Optional[str] = None
#     created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# # ----- Email helpers -----
# def send_owner_notification(booking: Booking):
#     if not OWNER_EMAIL:
#         logger.warning("OWNER_EMAIL not set, skipping owner notification")
#         return
#     try:
#         resend.Emails.send({
#             "from": FROM_EMAIL,
#             "to": OWNER_EMAIL,
#             "subject": f"New Booking: {booking.name} - {booking.service_type}",
#             "html": f"""
#                 <h2>New Booking Received</h2>
#                 <p><strong>Name:</strong> {booking.name}</p>
#                 <p><strong>Phone:</strong> {booking.phone}</p>
#                 <p><strong>Email:</strong> {booking.email or 'Not provided'}</p>
#                 <p><strong>Vehicle Type:</strong> {booking.vehicle_type}</p>
#                 <p><strong>Service:</strong> {booking.service_type}</p>
#                 <p><strong>Preferred Date:</strong> {booking.preferred_date or 'Not specified'}</p>
#                 <p><strong>Message:</strong> {booking.message or '-'}</p>
#                 <p><small>Booking ID: {booking.id}</small></p>
#             """,
#         })
#     except Exception as e:
#         logger.error(f"Failed to send owner notification email: {e}")


# def send_customer_confirmation(booking: Booking):
#     if not booking.email:
#         return
#     try:
#         resend.Emails.send({
#             "from": FROM_EMAIL,
#             "to": booking.email,
#             "subject": "Your Service Zone Booking is Confirmed",
#             "html": f"""
#                 <h2>Thanks, {booking.name}!</h2>
#                 <p>We've received your booking request for <strong>{booking.service_type}</strong>
#                 ({booking.vehicle_type}).</p>
#                 <p><strong>Preferred date/time:</strong> {booking.preferred_date or 'We will confirm shortly'}</p>
#                 <p>Our team will reach out to you at {booking.phone} to confirm the exact slot.</p>
#                 <p>See you soon!<br/>Service Zone, Mangaluru</p>
#             """,
#         })
#     except Exception as e:
#         logger.error(f"Failed to send customer confirmation email: {e}")


# # ----- Routes -----
# @api_router.get("/")
# async def root():
#     return {"message": "Service Zone API"}


# @api_router.post("/bookings", response_model=Booking)
# async def create_booking(payload: BookingCreate):
#     booking = Booking(**payload.model_dump())
#     doc = booking.model_dump()
#     doc['created_at'] = doc['created_at'].isoformat()
#     await db.bookings.insert_one(doc)

#     send_owner_notification(booking)
#     send_customer_confirmation(booking)

#     return booking


# @api_router.get("/bookings", response_model=List[Booking])
# async def list_bookings():
#     docs = await db.bookings.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
#     for d in docs:
#         if isinstance(d.get('created_at'), str):
#             try:
#                 d['created_at'] = datetime.fromisoformat(d['created_at'])
#             except Exception:
#                 d['created_at'] = datetime.now(timezone.utc)
#     return docs


# app.include_router(api_router)

# app.add_middleware(
#     CORSMiddleware,
#     allow_credentials=True,
#     allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
#     allow_methods=["*"],
#     allow_headers=["*"],
# )


# @app.on_event("shutdown")
# async def shutdown_db_client():
#     client.close()

from fastapi import FastAPI, APIRouter, HTTPException, Form, Query
from fastapi.responses import HTMLResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import resend


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

resend.api_key = os.environ.get('RESEND_API_KEY')
OWNER_EMAIL = "hrishithshetty@gmail.com"
FROM_EMAIL = os.environ.get('FROM_EMAIL', 'onboarding@resend.dev')
# Public URL of THIS backend, used to build the links inside owner emails.
# e.g. https://api.yourdomain.com or an ngrok URL while testing locally.
BACKEND_URL = os.environ.get('BACKEND_URL', 'http://localhost:8000')

app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# ----- Models -----
class BookingCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    phone: str = Field(..., min_length=6, max_length=20)
    email: Optional[str] = Field(default=None, max_length=200)
    vehicle_type: str = Field(..., min_length=1, max_length=50)
    service_type: str = Field(..., min_length=1, max_length=100)
    preferred_date: Optional[str] = Field(default=None, max_length=50)
    message: Optional[str] = Field(default=None, max_length=2000)


class Booking(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    vehicle_type: str
    service_type: str
    preferred_date: Optional[str] = None
    message: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    # pending -> confirmed | rescheduled
    status: str = "pending"
    confirmed_date: Optional[str] = None
    confirmed_note: Optional[str] = None


class RescheduleForm(BaseModel):
    token: str
    new_date: str
    new_time: str


# ----- Email helpers -----
def send_owner_notification(booking: Booking, token: str):
    if not OWNER_EMAIL:
        logger.warning("OWNER_EMAIL not set, skipping owner notification")
        return

    confirm_link = f"{BACKEND_URL}/api/bookings/{booking.id}/confirm?token={token}"
    reschedule_link = f"{BACKEND_URL}/api/bookings/{booking.id}/reschedule-form?token={token}"

    try:
        resend.Emails.send({
            "from": FROM_EMAIL,
            "to": OWNER_EMAIL,
            "subject": f"New Booking: {booking.name} - {booking.service_type}",
            "html": f"""
                <h2>New Booking Received</h2>
                <p><strong>Name:</strong> {booking.name}</p>
                <p><strong>Phone:</strong> {booking.phone}</p>
                <p><strong>Email:</strong> {booking.email or 'Not provided'}</p>
                <p><strong>Vehicle Type:</strong> {booking.vehicle_type}</p>
                <p><strong>Service:</strong> {booking.service_type}</p>
                <p><strong>Preferred Date:</strong> {booking.preferred_date or 'Not specified'}</p>
                <p><strong>Message:</strong> {booking.message or '-'}</p>
                <p><small>Booking ID: {booking.id}</small></p>
                <hr style="margin:20px 0;border:none;border-top:1px solid #ddd;"/>
                <p>Is this slot available?</p>
                <p>
                    <a href="{confirm_link}"
                       style="display:inline-block;padding:10px 18px;margin-right:10px;background:#16a34a;color:#fff;text-decoration:none;border-radius:6px;font-weight:bold;">
                       ✅ Confirm this slot
                    </a>
                    <a href="{reschedule_link}"
                       style="display:inline-block;padding:10px 18px;background:#FF5E00;color:#fff;text-decoration:none;border-radius:6px;font-weight:bold;">
                       📅 Suggest a different time
                    </a>
                </p>
            """,
        })
    except Exception as e:
        logger.error(f"Failed to send owner notification email: {e}")


def send_confirmation_email(booking_doc: dict):
    if not booking_doc.get('email'):
        return
    try:
        resend.Emails.send({
            "from": FROM_EMAIL,
            "to": booking_doc['email'],
            "subject": "Your Service Zone Booking is Confirmed",
            "html": f"""
                <h2>Thanks, {booking_doc['name']}!</h2>
                <p>Your booking for <strong>{booking_doc['service_type']}</strong>
                ({booking_doc['vehicle_type']}) is <strong>confirmed</strong>.</p>
                <p><strong>Date/Time:</strong> {booking_doc.get('preferred_date') or 'As requested'}</p>
                <p>See you at Service Zone, Boloor, Mangaluru!</p>
            """,
        })
    except Exception as e:
        logger.error(f"Failed to send confirmation email: {e}")


def send_reschedule_email(booking_doc: dict, new_date: str, new_time: str):
    if not booking_doc.get('email'):
        return
    try:
        resend.Emails.send({
            "from": FROM_EMAIL,
            "to": booking_doc['email'],
            "subject": "Your Service Zone Booking - Suggested Time",
            "html": f"""
                <h2>Hi {booking_doc['name']},</h2>
                <p>Your requested time wasn't available, but we'd love to have you in.
                Here's the next available slot for <strong>{booking_doc['service_type']}</strong>:</p>
                <p style="font-size:18px;font-weight:bold;color:#FF5E00;">{new_date} — {new_time}</p>
                <p>Please call us at 097319 26958 to confirm this works for you.</p>
                <p>Service Zone, Boloor, Mangaluru</p>
            """,
        })
    except Exception as e:
        logger.error(f"Failed to send reschedule email: {e}")


# ----- Routes -----
@api_router.get("/")
async def root():
    return {"message": "Service Zone API"}


@api_router.post("/bookings", response_model=Booking)
async def create_booking(payload: BookingCreate):
    booking = Booking(**payload.model_dump())
    doc = booking.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()

    # Random token so only whoever holds the owner-notification email link
    # can confirm/reschedule this specific booking.
    manage_token = uuid.uuid4().hex
    doc['manage_token'] = manage_token

    await db.bookings.insert_one(doc)

    send_owner_notification(booking, manage_token)
    # No customer email yet — it goes out once the owner confirms or reschedules below.

    return booking


@api_router.get("/bookings", response_model=List[Booking])
async def list_bookings():
    docs = await db.bookings.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    for d in docs:
        if isinstance(d.get('created_at'), str):
            try:
                d['created_at'] = datetime.fromisoformat(d['created_at'])
            except Exception:
                d['created_at'] = datetime.now(timezone.utc)
    return docs


def _plain_page(title: str, body: str) -> str:
    return f"""
    <html>
        <head><title>{title}</title>
        <style>
            body {{ font-family: -apple-system, Arial, sans-serif; background:#141414; color:#eee;
                    display:flex; align-items:center; justify-content:center; height:100vh; margin:0; }}
            .card {{ background:#1e1e1e; padding:36px 40px; border-radius:14px; max-width:420px;
                     text-align:center; border:1px solid #333; }}
            h2 {{ margin-top:0; }}
            input {{ width:100%; padding:10px; margin:8px 0; border-radius:6px; border:1px solid #444;
                     background:#0f0f0f; color:#fff; box-sizing:border-box; }}
            button {{ width:100%; padding:12px; border:none; border-radius:6px; background:#FF5E00;
                      color:#fff; font-weight:bold; cursor:pointer; margin-top:10px; }}
            label {{ font-size:12px; text-transform:uppercase; letter-spacing:0.08em; color:#999; display:block; text-align:left; margin-top:12px; }}
        </style>
        </head>
        <body><div class="card">{body}</div></body>
    </html>
    """


@api_router.get("/bookings/{booking_id}/confirm", response_class=HTMLResponse)
async def confirm_booking(booking_id: str, token: str = Query(...)):
    doc = await db.bookings.find_one({"id": booking_id}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Booking not found")
    if doc.get('manage_token') != token:
        raise HTTPException(status_code=403, detail="Invalid token")

    if doc.get('status') != 'pending':
        return HTMLResponse(_plain_page(
            "Already processed",
            f"<h2>Already handled</h2><p>This booking is already marked as <strong>{doc.get('status')}</strong>.</p>"
        ))

    await db.bookings.update_one(
        {"id": booking_id},
        {"$set": {"status": "confirmed", "confirmed_date": doc.get('preferred_date')}}
    )
    send_confirmation_email(doc)

    return HTMLResponse(_plain_page(
        "Booking confirmed",
        f"<h2>✅ Confirmed</h2><p>{doc['name']}'s booking is confirmed. They've been emailed.</p>"
    ))


@api_router.get("/bookings/{booking_id}/reschedule-form", response_class=HTMLResponse)
async def reschedule_form(booking_id: str, token: str = Query(...)):
    doc = await db.bookings.find_one({"id": booking_id}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Booking not found")
    if doc.get('manage_token') != token:
        raise HTTPException(status_code=403, detail="Invalid token")

    if doc.get('status') != 'pending':
        return HTMLResponse(_plain_page(
            "Already processed",
            f"<h2>Already handled</h2><p>This booking is already marked as <strong>{doc.get('status')}</strong>.</p>"
        ))

    body = f"""
        <h2>Suggest a new time</h2>
        <p style="color:#aaa;font-size:14px;">For {doc['name']} — {doc['service_type']}</p>
        <form method="post" action="{BACKEND_URL}/api/bookings/{booking_id}/reschedule">
            <input type="hidden" name="token" value="{token}" />
            <label>New Date</label>
            <input type="date" name="new_date" required />
            <label>New Time</label>
            <input type="text" name="new_time" placeholder="e.g. 4:00 PM - 5:00 PM" required />
            <button type="submit">Send to customer</button>
        </form>
    """
    return HTMLResponse(_plain_page("Suggest a new time", body))


@api_router.post("/bookings/{booking_id}/reschedule", response_class=HTMLResponse)
async def reschedule_booking(
    booking_id: str,
    token: str = Form(...),
    new_date: str = Form(...),
    new_time: str = Form(...),
):
    doc = await db.bookings.find_one({"id": booking_id}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Booking not found")
    if doc.get('manage_token') != token:
        raise HTTPException(status_code=403, detail="Invalid token")

    if doc.get('status') != 'pending':
        return HTMLResponse(_plain_page(
            "Already processed",
            f"<h2>Already handled</h2><p>This booking is already marked as <strong>{doc.get('status')}</strong>.</p>"
        ))

    await db.bookings.update_one(
        {"id": booking_id},
        {"$set": {"status": "rescheduled", "confirmed_note": f"{new_date} {new_time}"}}
    )
    send_reschedule_email(doc, new_date, new_time)

    return HTMLResponse(_plain_page(
        "Customer notified",
        f"<h2>📅 Sent</h2><p>{doc['name']} has been emailed the new suggested time: "
        f"<strong>{new_date} — {new_time}</strong>.</p>"
    ))


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()