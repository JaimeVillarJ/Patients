import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { person } from "../types";

interface PatientsState {
  patients: person[];
  addPatient: (patient: person) => void;
  updatePatient: (patient: person) => void;
  deletePatient: (id: string) => void;
}

export const usePatientsStore = create<PatientsState>()(
  persist(
    (set) => ({
      patients: [],
      addPatient: (patient) =>
        set((state) => ({
          patients: [...state.patients, patient],
        })),
      updatePatient: (patient) =>
        set((state) => ({
          patients: state.patients.map((p) =>
            p.id === patient.id ? patient : p
          ),
        })),
      deletePatient: (id) =>
        set((state) => ({
          patients: state.patients.filter((p) => p.id !== id),
        })),
    }),
    {
      name: "patients-storage", // 👈 clave en localStorage
    }
  )
);
