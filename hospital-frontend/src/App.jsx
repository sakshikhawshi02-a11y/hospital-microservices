import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [patients, setPatients] = useState([]);
  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [disease, setDisease] = useState("");

  const API_URL =
    "https://hospital-management-backend-4z6k.onrender.com/patients";

  // Fetch Patients
  const getPatients = async () => {
    try {
      const response = await axios.get(API_URL);
      setPatients(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const addPatient = async () => {
    if (!patientName || !age || !disease) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post(API_URL, {
        patientName: patientName,
        age: Number(age),
        disease: disease,
      });

      setPatientName("");
      setAge("");
      setDisease("");

      getPatients();
    } catch (error) {
      console.error(error);
      alert("Patient not added. Check backend or input data.");
    }
  };

  // Delete Patient
  const deletePatient = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      getPatients();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getPatients();
  }, []);

  return (
    <div className="container">
      <h1>Hospital Management System</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Patient Name"
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <input
          type="text"
          placeholder="Disease"
          value={disease}
          onChange={(e) => setDisease(e.target.value)}
        />

        <button onClick={addPatient}>Add Patient</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Disease</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((patient) => (
            <tr key={patient.id}>
              <td>{patient.id}</td>
              <td>{patient.patientName}</td>
              <td>{patient.age}</td>
              <td>{patient.disease}</td>
              <td>
                <button
                  className="deleteBtn"
                  onClick={() => deletePatient(patient.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;