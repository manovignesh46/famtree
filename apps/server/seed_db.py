from database import SessionLocal, engine
import models
import uuid

# Safety check: recreate tables
models.Base.metadata.drop_all(bind=engine)
models.Base.metadata.create_all(bind=engine)

db = SessionLocal()

def add_person(first, last, gender, father_id=None, mother_id=None):
    p_id = str(uuid.uuid4())
    p = models.Person(
        id=p_id,
        first_name=first,
        last_name=last,
        gender=gender,
        father_id=father_id,
        mother_id=mother_id
    )
    db.add(p)
    db.commit()
    return p_id

def add_partnership(p1, p2):
    ps_id = str(uuid.uuid4())
    ps = models.Partnership(
        id=ps_id,
        person1_id=p1,
        person2_id=p2,
        type="spouse"
    )
    db.add(ps)
    db.commit()

print("Seeding 6 generations...")

# Gen 6
g6_f = add_person("James", "Vance", "male")
g6_m = add_person("Mary", "Vance", "female")
add_partnership(g6_f, g6_m)

# Gen 5
g5_f = add_person("Robert", "Vance", "male", father_id=g6_f, mother_id=g6_m)
g5_m = add_person("Elizabeth", "Vance", "female")
add_partnership(g5_f, g5_m)

# Gen 4
g4_f = add_person("William", "Vance", "male", father_id=g5_f, mother_id=g5_m)
g4_m = add_person("Susan", "Vance", "female")
add_partnership(g4_f, g4_m)

# Gen 3
g3_f = add_person("Richard", "Vance", "male", father_id=g4_f, mother_id=g4_m)
g3_m = add_person("Patricia", "Vance", "female")
add_partnership(g3_f, g3_m)

# Gen 2
g2_f = add_person("Michael", "Vance", "male", father_id=g3_f, mother_id=g3_m)
g2_m = add_person("Linda", "Vance", "female")
add_partnership(g2_f, g2_m)

# Gen 1 (Root)
root = add_person("Elara", "Vance", "female", father_id=g2_f, mother_id=g2_m)

# Add some siblings and children for Elara
add_person("John", "Vance", "male", father_id=g2_f, mother_id=g2_m)
elara_partner = add_person("Sophia", "Lee", "female")
add_partnership(root, elara_partner)
add_person("James", "Vance", "male", father_id=root) # Child

print("Done! Database seeded.")
