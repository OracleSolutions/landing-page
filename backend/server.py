from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import ssl
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import aiosmtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# SMTP Configuration
SMTP_SERVER = os.environ.get('SMTP_SERVER', '')
SMTP_PORT = int(os.environ.get('SMTP_PORT', 465))
SMTP_USERNAME = os.environ.get('SMTP_USERNAME', '')
SMTP_PASSWORD = os.environ.get('SMTP_PASSWORD', '')
NOTIFICATION_EMAIL = os.environ.get('NOTIFICATION_EMAIL', '')

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Contact Form Models
class ContactSubmission(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    status: str = "new"

class ContactSubmissionCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    phone: str = Field(..., min_length=5, max_length=20)
    message: str = Field(..., min_length=10, max_length=2000)

class ContactSubmissionResponse(BaseModel):
    id: str
    name: str
    email: str
    phone: str
    message: str
    created_at: str
    status: str


# Email sending function
async def send_notification_email(name: str, email: str, phone: str, message: str):
    """Send email notification for new contact form submission"""
    if not all([SMTP_SERVER, SMTP_USERNAME, SMTP_PASSWORD, NOTIFICATION_EMAIL]):
        logger.warning("SMTP not configured, skipping email notification")
        return False
    
    try:
        # Create email message
        msg = MIMEMultipart('alternative')
        msg['Subject'] = f'New Enquiry from {name} - Oracle Solutions Website'
        msg['From'] = SMTP_USERNAME
        msg['To'] = NOTIFICATION_EMAIL
        
        # Plain text version
        text_content = f"""
New Enquiry Received

Name: {name}
Email: {email}
Phone: {phone}

Message:
{message}

---
This enquiry was submitted via the Oracle Solutions website.
        """
        
        # HTML version
        html_content = f"""
<!DOCTYPE html>
<html>
<head>
    <style>
        body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #154360; }}
        .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
        .header {{ background: linear-gradient(135deg, #2980B9, #154360); color: white; padding: 20px; border-radius: 10px 10px 0 0; }}
        .content {{ background: #f8f9fa; padding: 20px; border: 1px solid #e9ecef; }}
        .field {{ margin-bottom: 15px; }}
        .label {{ font-weight: bold; color: #2980B9; }}
        .value {{ margin-top: 5px; padding: 10px; background: white; border-radius: 5px; border-left: 3px solid #2980B9; }}
        .footer {{ background: #154360; color: #A9D8EC; padding: 15px; text-align: center; border-radius: 0 0 10px 10px; font-size: 12px; }}
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h2 style="margin: 0;">New Enquiry Received</h2>
            <p style="margin: 5px 0 0 0; opacity: 0.9;">Oracle Solutions Website</p>
        </div>
        <div class="content">
            <div class="field">
                <div class="label">Name</div>
                <div class="value">{name}</div>
            </div>
            <div class="field">
                <div class="label">Email</div>
                <div class="value"><a href="mailto:{email}" style="color: #2980B9;">{email}</a></div>
            </div>
            <div class="field">
                <div class="label">Phone</div>
                <div class="value"><a href="tel:{phone}" style="color: #2980B9;">{phone}</a></div>
            </div>
            <div class="field">
                <div class="label">Message / Services Interested</div>
                <div class="value" style="white-space: pre-wrap;">{message}</div>
            </div>
        </div>
        <div class="footer">
            This enquiry was submitted via the Oracle Solutions website.<br>
            © {datetime.now().year} Oracle Solutions
        </div>
    </div>
</body>
</html>
        """
        
        msg.attach(MIMEText(text_content, 'plain'))
        msg.attach(MIMEText(html_content, 'html'))
        
        # Create SSL context for port 465
        context = ssl.create_default_context()
        
        # Send email using SMTP_SSL (port 465)
        smtp = aiosmtplib.SMTP(
            hostname=SMTP_SERVER,
            port=SMTP_PORT,
            use_tls=True,
            tls_context=context
        )
        
        await smtp.connect()
        await smtp.login(SMTP_USERNAME, SMTP_PASSWORD)
        await smtp.send_message(msg)
        await smtp.quit()
        
        logger.info(f"Email notification sent successfully to {NOTIFICATION_EMAIL}")
        return True
        
    except Exception as e:
        logger.error(f"Failed to send email notification: {str(e)}")
        return False


# Routes
@api_router.get("/")
async def root():
    return {"message": "Oracle Solutions API"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks


# Contact Form Routes
@api_router.post("/contact", response_model=ContactSubmissionResponse)
async def submit_contact_form(input: ContactSubmissionCreate):
    """Submit a contact form inquiry and send email notification"""
    try:
        contact_obj = ContactSubmission(**input.model_dump())
        
        doc = contact_obj.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        
        # Save to database
        await db.contact_submissions.insert_one(doc)
        
        # Send email notification (non-blocking, don't fail if email fails)
        try:
            await send_notification_email(
                name=doc['name'],
                email=doc['email'],
                phone=doc['phone'],
                message=doc['message']
            )
        except Exception as email_error:
            logger.error(f"Email sending failed but form saved: {email_error}")
        
        return ContactSubmissionResponse(
            id=doc['id'],
            name=doc['name'],
            email=doc['email'],
            phone=doc['phone'],
            message=doc['message'],
            created_at=doc['created_at'],
            status=doc['status']
        )
    except Exception as e:
        logging.error(f"Error submitting contact form: {e}")
        raise HTTPException(status_code=500, detail="Failed to submit contact form")

@api_router.get("/contact", response_model=List[ContactSubmissionResponse])
async def get_contact_submissions():
    """Get all contact submissions (admin use)"""
    submissions = await db.contact_submissions.find({}, {"_id": 0}).to_list(1000)
    return submissions


# Include the router in the main app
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
