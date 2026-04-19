import { create } from 'zustand';
import type { Person, Partnership } from '../types/family';

interface FamilyState {
  people: Person[];
  partnerships: Partnership[];
  loading: boolean;
  error: string | null;
  
  fetchData: () => Promise<void>;
  addPerson: (person: any) => Promise<void>;
  updatePerson: (id: string, person: any) => Promise<void>;
  deletePerson: (id: string) => Promise<void>;
}

const API_URL = '/api';

export const useFamilyStore = create<FamilyState>((set, get) => ({
  people: [],
  partnerships: [],
  loading: false,
  error: null,

  fetchData: async () => {
    set({ loading: true });
    try {
      const response = await fetch(`${API_URL}/people`);
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      set({ people: data, loading: false });
    } catch (error) {
      set({ error: 'Failed to fetch family data', loading: false });
    }
  },

  addPerson: async (personData) => {
    try {
      const response = await fetch(`${API_URL}/people`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(personData),
      });
      if (!response.ok) throw new Error('Failed to add');
      const newPerson = await response.json();
      set((state) => ({ people: [...state.people, newPerson] }));
    } catch (error) {
      set({ error: 'Failed to add person' });
    }
  },

  updatePerson: async (id, personData) => {
    try {
      const response = await fetch(`${API_URL}/people/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(personData),
      });
      if (!response.ok) throw new Error('Failed to update');
      const updatedPerson = await response.json();
      set((state) => ({
        people: state.people.map((p) => (p.id === id ? updatedPerson : p)),
      }));
    } catch (error) {
      set({ error: 'Failed to update person' });
    }
  },

  deletePerson: async (id) => {
    try {
      const response = await fetch(`${API_URL}/people/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete');
      set((state) => ({
        people: state.people.filter((p) => p.id !== id),
      }));
    } catch (error) {
      set({ error: 'Failed to delete person' });
    }
  },
}));
