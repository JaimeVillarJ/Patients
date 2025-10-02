import { useState } from "react";
import { Form } from "./components/Form";
import { Records } from "./components/Records";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { usePatientsStore } from "./store/usePatientsStore";
import type { person } from "./types";

function App() {
  const { patients } = usePatientsStore(); // 👈 ahora vienen del store
  const [editingPatient, setEditingPatient] = useState<person | null>(null);

  return (
    <>
      <div className="flex flex-col min-h-screen w-full bg-gray-200 justify-center items-center">
        <h1 className="text-5xl font-bold mb-20">
          Monitoring of <span className="text-blue-600">Veterinary Patients</span>
        </h1>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Formulario */}
          <div>
            <h1 className="font-extrabold text-3xl mb-5 text-center">
              Seguimiento Pacientes
            </h1>
            <p className="font-bold text-center">
              Añade Pacientes y <span className="text-blue-600">Adminístralos</span>
            </p>
            <Form editingPatient={editingPatient} setEditingPatient={setEditingPatient} />
          </div>

          {/* Lista de pacientes */}
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-5">Patient's List</h1>
            <p className="font-bold text-center">
              Administra tus <span className="text-blue-600">Pacientes y Citas</span>
            </p>
            <div className="mt-6">
              {patients.length > 0 ? (
                patients.map((item) => (
                  <Records
                    key={item.id}
                    item={item}
                    setEditingPatient={setEditingPatient}
                  />
                ))
              ) : (
                <p className="mt-10 text-gray-600 font-semibold">
                  No hay pacientes registrados todavía.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </>
  );
}

export default App;
