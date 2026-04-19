from sqlalchemy import Column, String, ForeignKey
from sqlalchemy.orm import relationship
from database import Base

class Person(Base):
    __tablename__ = "people"

    id = Column(String, primary_key=True, index=True)
    first_name = Column(String, index=True)
    last_name = Column(String, index=True)
    birth_date = Column(String, nullable=True)
    death_date = Column(String, nullable=True)
    gender = Column(String, nullable=True)
    photo_url = Column(String, nullable=True)
    relationship_type = Column(String, default="biological")

    father_id = Column(String, ForeignKey("people.id"), nullable=True)
    mother_id = Column(String, ForeignKey("people.id"), nullable=True)

    # Self-referential relationships
    father = relationship("Person", remote_side=[id], foreign_keys=[father_id], backref="children_from_father")
    mother = relationship("Person", remote_side=[id], foreign_keys=[mother_id], backref="children_from_mother")

class Partnership(Base):
    __tablename__ = "partnerships"
    
    id = Column(String, primary_key=True, index=True)
    person1_id = Column(String, ForeignKey("people.id"))
    person2_id = Column(String, ForeignKey("people.id"))
    type = Column(String, default="spouse") # spouse, partner, ex-spouse
