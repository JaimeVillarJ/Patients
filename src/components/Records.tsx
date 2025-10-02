import type { person } from "../types";
import { usePatientsStore } from "../store/usePatientsStore";

interface Props {
  item: person;
  setEditingPatient: React.Dispatch<React.SetStateAction<person | null>>;
}

export const Records = ({ item, setEditingPatient }: Props) => {
  const { deletePatient } = usePatientsStore();

  return (
    <div className="bg-white text-left mb-6 rounded-2xl p-7 w-150">
      <div className="space-y-2">
        <h1><span className="font-bold">ID:</span> {item.id}</h1>
        <h1><span className="font-bold">PATIENT:</span> {item.patient}</h1>
        <h1><span className="font-bold">PROPIETOR:</span> {item.propietor}</h1>
        <h1><span className="font-bold">EMAIL:</span> {item.email}</h1>
        <h1><span className="font-bold">DISCHARGE DATE:</span> {item.discharge_date}</h1>
        <h1><span className="font-bold">SYMPTOMS:</span> {item.symptoms}</h1>

        <div className="flex justify-between m-6">
          <button
            className="bg-blue-600 w-30 h-10 text-white rounded-sm hover:bg-blue-400 hover:text-black cursor-pointer transition duration-200"
            onClick={() => setEditingPatient(item)}
          >
            EDIT
          </button>
          <button
            className="bg-red-600 w-30 h-10 text-white rounded-sm hover:bg-red-400 hover:text-black cursor-pointer transition duration-200"
            onClick={() => deletePatient(item.id)}
          >
            DELETE
          </button>
        </div>
      </div>
    </div>
  );
};
