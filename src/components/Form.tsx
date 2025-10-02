import { useEffect } from "react";
import { useForm } from "react-hook-form";
import type { person } from "../types";
import { toast } from "react-toastify";
import { usePatientsStore } from "../store/usePatientsStore";

interface Props {
  editingPatient: person | null;
  setEditingPatient: React.Dispatch<React.SetStateAction<person | null>>;
}

export const Form = ({ editingPatient, setEditingPatient }: Props) => {
  const addPatient = usePatientsStore((state) => state.addPatient);
  const updatePatient = usePatientsStore((state) => state.updatePatient);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<person>();

  useEffect(() => {
    if (editingPatient) {
      reset(editingPatient);
    } else {
      reset({
        id: "",
        patient: "",
        propietor: "",
        email: "",
        discharge_date: "",
        symptoms: "",
      });
    }
  }, [editingPatient, reset]);

  const onSubmit = (d: person) => {
    if (editingPatient) {
      updatePatient({ ...d, id: editingPatient.id });
      setEditingPatient(null);
      toast.info("✅ Patient updated successfully!");
    } else {
      d.id =
        Date.now().toString() + Math.random().toString(36).substring(2, 9);
      addPatient(d);
      toast.success("✅ Patient saved successfully!");
    }
    reset();
  };

  return (
    <div className="bg-white p-8 m-7 w-150 rounded-2xl shadow">
      <form
        onSubmit={handleSubmit(onSubmit, () =>
          toast.error("⚠️ Please fill all required fields")
        )}
        className="flex flex-col gap-5 font-bold"
      >
        <label className="flex flex-col gap-2">
          Patient:
          <input
            className="bg-white border-gray-400 border-1"
            {...register("patient", { required: "Patient name is required" })}
          />
          {errors.patient && (
            <span className="text-red-500 text-sm">
              {errors.patient.message}
            </span>
          )}
        </label>

        <label className="flex flex-col gap-2">
          Proprietor:
          <input
            className="bg-white border-gray-400 border-1"
            {...register("propietor", { required: "Proprietor name is required" })}
          />
          {errors.propietor && (
            <span className="text-red-500 text-sm">
              {errors.propietor.message}
            </span>
          )}
        </label>

        <label className="flex flex-col gap-2">
          Email:
          <input
            className="bg-white border-gray-400 border-1"
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
                message: "Invalid email format",
              },
            })}
          />
          {errors.email && (
            <span className="text-red-500 text-sm">{errors.email.message}</span>
          )}
        </label>

        <label className="flex flex-col gap-2">
          Discharge Date:
          <input
            className="bg-white border-gray-400 border-1"
            type="date"
            {...register("discharge_date", {
              required: "Discharge date is required",
            })}
          />
          {errors.discharge_date && (
            <span className="text-red-500 text-sm">
              {errors.discharge_date.message}
            </span>
          )}
        </label>

        <label className="flex flex-col gap-2">
          Symptoms:
          <input
            className="bg-white border-gray-400 border-1"
            {...register("symptoms", { required: "Symptoms are required" })}
          />
          {errors.symptoms && (
            <span className="text-red-500 text-sm">{errors.symptoms.message}</span>
          )}
        </label>

        <input
          type="submit"
          value={editingPatient ? "Update Patient" : "Save Patient"}
          className="bg-blue-600 h-10 text-white mt-3 rounded-2xl hover:bg-blue-400 hover:text-black cursor-pointer transition duration-200"
        />
      </form>
    </div>
  );
};
