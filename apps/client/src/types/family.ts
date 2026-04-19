export type Gender = 'male' | 'female' | 'other' | 'non-binary';
export type RelationshipType = 'biological' | 'adopted' | 'step';

export type Person = {
  id: string;
  first_name: string;
  last_name: string;
  birth_date?: string;
  death_date?: string;
  photo_url?: string;
  gender?: Gender;
  
  father_id?: string;
  mother_id?: string;
  partner_ids: string[];
  child_ids: string[];
  
  relationship_type: RelationshipType;
};

export type Partnership = {
  id: string;
  person1_id: string;
  person2_id: string;
  type: string;
};
