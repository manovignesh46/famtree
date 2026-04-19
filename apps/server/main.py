from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

import models, schema, database
from database import engine, get_db

# Create tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Family Tree API")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/people", response_model=List[schema.Person])
def get_people(db: Session = Depends(get_db)):
    people = db.query(models.Person).all()
    partnerships = db.query(models.Partnership).all()
    
    results = []
    for p in people:
        # Use from_attributes for Pydantic v2
        person_data = schema.Person.model_validate(p)
        
        # Find partners
        partner_ids = []
        for part in partnerships:
            if part.person1_id == p.id:
                partner_ids.append(part.person2_id)
            elif part.person2_id == p.id:
                partner_ids.append(part.person1_id)
        person_data.partner_ids = partner_ids
        
        # Find children
        children = db.query(models.Person).filter(
            (models.Person.father_id == p.id) | (models.Person.mother_id == p.id)
        ).all()
        person_data.child_ids = [c.id for c in children]
        
        results.append(person_data)
        
    return results

@app.post("/people", response_model=schema.Person)
def create_person(person: schema.PersonCreate, db: Session = Depends(get_db)):
    db_person = models.Person(**person.model_dump())
    db.add(db_person)
    db.commit()
    db.refresh(db_person)
    return db_person

@app.post("/partnerships", response_model=schema.Partnership)
def create_partnership(partnership: schema.PartnershipCreate, db: Session = Depends(get_db)):
    db_partnership = models.Partnership(**partnership.model_dump())
    db.add(db_partnership)
    db.commit()
    db.refresh(db_partnership)
    return db_partnership

@app.delete("/people/{person_id}")
def delete_person(person_id: str, db: Session = Depends(get_db)):
    db_person = db.query(models.Person).filter(models.Person.id == person_id).first()
    if not db_person:
        raise HTTPException(status_code=404, detail="Person not found")
    
    # Delete related partnerships
    db.query(models.Partnership).filter(
        (models.Partnership.person1_id == person_id) | 
        (models.Partnership.person2_id == person_id)
    ).delete()
    
    db.delete(db_person)
    db.commit()
    return {"message": "Person deleted"}
