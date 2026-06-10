from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from .database import Base, SessionLocal, engine
from .models import ContactMessage
from .schemas import ContactMessageCreate, ContactMessageOut


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(title="Portfolio API", version="1.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health_check():
    return {"status": "ok"}


@app.post("/api/contact", response_model=ContactMessageOut)
def create_message(payload: ContactMessageCreate):
    db: Session = SessionLocal()
    try:
        message = ContactMessage(**payload.model_dump())
        db.add(message)
        db.commit()
        db.refresh(message)
        return message
    finally:
        db.close()
