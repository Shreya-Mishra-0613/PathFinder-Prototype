import os
import json
from sqlalchemy import create_engine, Column, String, Integer, Float, Text, Boolean
from sqlalchemy.orm import declarative_base, sessionmaker

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./skillroute.db")

# For SQLite, ensure check_same_thread is False
connect_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}

engine = create_engine(DATABASE_URL, connect_args=connect_args)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class LearnerRecord(Base):
    __tablename__ = "learners"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, default="Alex")
    goal = Column(String, default="Become a Data Analyst")
    target_role = Column(String, default="Data Analyst")
    experience_level = Column(String, default="beginner-intermediate")
    learning_style = Column(String, default="project-based")
    daily_available_minutes = Column(Integer, default=60)
    interests_json = Column(Text, default="[]")
    completed_resources_json = Column(Text, default="[]")
    skills_json = Column(Text, default="{}")
    assessment_results_json = Column(Text, default="[]")
    feedback_history_json = Column(Text, default="[]")
    roadmap_json = Column(Text, default="null")
    overall_progress = Column(Float, default=0.0)

class ResourceRecord(Base):
    __tablename__ = "resources"

    id = Column(String, primary_key=True, index=True)
    title = Column(String)
    type = Column(String)
    description = Column(Text)
    domain = Column(String)
    skills_json = Column(Text)
    prerequisites_json = Column(Text)
    difficulty = Column(String)
    estimated_minutes = Column(Integer)
    learning_style_json = Column(Text)
    tags_json = Column(Text)
    external_url = Column(String)
    rating = Column(Float, default=4.8)
    is_demo = Column(Boolean, default=True)

class SkillRecord(Base):
    __tablename__ = "skills"

    id = Column(String, primary_key=True, index=True)
    name = Column(String)
    category = Column(String)
    description = Column(Text)
    difficulty = Column(String)
    prerequisites_json = Column(Text)
    related_skills_json = Column(Text)
    importance_json = Column(Text)

def init_db():
    Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
