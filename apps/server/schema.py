from pydantic import BaseModel
from typing import Optional, List

class PersonBase(BaseModel):
    first_name: str
    last_name: str
    birth_date: Optional[str] = None
    death_date: Optional[str] = None
    gender: Optional[str] = None
    photo_url: Optional[str] = None
    relationship_type: str = "biological"
    father_id: Optional[str] = None
    mother_id: Optional[str] = None

class PersonCreate(PersonBase):
    id: str

class Person(PersonBase):
    id: str
    partner_ids: List[str] = []
    child_ids: List[str] = []

    class Config:
        from_attributes = True

class PartnershipBase(BaseModel):
    person1_id: str
    person2_id: str
    type: str = "spouse"

class PartnershipCreate(PartnershipBase):
    id: str

class Partnership(PartnershipBase):
    id: str

    class Config:
        from_attributes = True
