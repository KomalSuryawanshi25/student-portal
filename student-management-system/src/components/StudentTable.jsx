function StudentTable({
  students,
  handleDelete,
  openEditModal,
}) {
  return (
    <div className="card shadow border-0">
      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-dark text-center">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Fees</th>
                <th>Status</th>
                <th>Joining Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
  {students.length > 0 ? (
    students.map((student) => (
      <tr
        key={student.id}
        className={
          student.status === "Inactive"
            ? "table-danger"
            : ""
        }
      >
        <td>{student.name}</td>
        <td>{student.email}</td>
        <td>{student.course}</td>
        <td>₹ {student.fees}</td>
        <td>{student.status}</td>
        <td>{student.joiningDate}</td>

        <td className="text-center">
          <button
            className="btn btn-warning btn-sm me-2"
            data-bs-toggle="modal"
            data-bs-target="#editModal"
            onClick={() => openEditModal(student)}
          >
            Edit
          </button>

          <button
            className="btn btn-danger btn-sm"
            onClick={() => handleDelete(student.id)}
          >
            Delete
          </button>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="7" className="text-center text-danger">
        No Students Found
      </td>
    </tr>
  )}
</tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default StudentTable;