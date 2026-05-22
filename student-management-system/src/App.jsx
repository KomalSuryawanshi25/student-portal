import { useEffect, useState } from "react";
import axios from "axios";

import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import EditModal from "./components/EditModal";

function App() {

  const initialState = {
    name: "",
    email: "",
    course: "HTML",
    fees: "",
    status: "Active",
    joiningDate: "",
  };

  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState(initialState);
  const [editData, setEditData] = useState({});

  // FETCH STUDENTS

  const fetchStudents = async () => {

    try {

      const response = await axios.get(
        "http://localhost:3000/students"
      );

      console.log(response.data);

      setStudents(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  // LOAD DATA ON PAGE OPEN

  useEffect(() => {

    fetchStudents();

  }, []);

  // HANDLE FORM CHANGE

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  // ADD STUDENT

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:3000/students",
        formData
      );

      fetchStudents();

      setFormData(initialState);

    } catch (error) {

      console.log(error);

    }
  };

  // DELETE

  const handleDelete = async (id) => {

    try {

      await axios.delete(
        `http://localhost:3000/students/${id}`
      );

      fetchStudents();

    } catch (error) {

      console.log(error);

    }
  };

  // OPEN EDIT

  const openEditModal = (student) => {
    setEditData(student);
  };

  // EDIT CHANGE

  const handleEditChange = (e) => {

    setEditData({
      ...editData,
      [e.target.name]: e.target.value,
    });

  };

  // UPDATE

  const updateStudent = async () => {

    try {

      await axios.put(
        `http://localhost:3000/students/${editData.id}`,
        editData
      );

      fetchStudents();

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div className="container py-5">

      <h1 className="text-center text-light bg-dark p-3 fw-bold mb-5">
        Student Management System
      </h1>

      <StudentForm
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
      />

      <StudentTable
        students={students}
        handleDelete={handleDelete}
        openEditModal={openEditModal}
      />

      <EditModal
        editData={editData}
        handleEditChange={handleEditChange}
        updateStudent={updateStudent}
      />

    </div>
  );
}

export default App;