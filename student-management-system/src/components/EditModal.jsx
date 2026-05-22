
function EditModal({
  editData,
  handleEditChange,
  updateStudent,
}) {
  return (
    <div
      className="modal fade"
      id="editModal"
      tabIndex="-1"
    >
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">
              Edit Student
            </h5>

            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
            ></button>
          </div>

          <div className="modal-body">

            <div className="mb-3">
              <label>Name</label>

              <input
                type="text"
                className="form-control"
                name="name"
                value={editData.name}
                onChange={handleEditChange}
              />
            </div>

            <div className="mb-3">
              <label>Email</label>

              <input
                type="email"
                className="form-control"
                name="email"
                value={editData.email}
                onChange={handleEditChange}
              />
            </div>

            <div className="mb-3">
              <label>Course</label>

              <select
                className="form-select"
                name="course"
                value={editData.course}
                onChange={handleEditChange}
              >
                <option>HTML</option>
                <option>CSS</option>
                <option>JavaScript</option>
                <option>React</option>
              </select>
            </div>

            <div className="mb-3">
              <label>Fees</label>

              <input
                type="number"
                className="form-control"
                name="fees"
                value={editData.fees}
                onChange={handleEditChange}
              />
            </div>

            <div className="mb-3">
              <label>Status</label>

              <select
                className="form-select"
                name="status"
                value={editData.status}
                onChange={handleEditChange}
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>

          </div>

          <div className="modal-footer">
            <button
              className="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              Close
            </button>

            <button
              className="btn btn-primary"
              onClick={updateStudent}
              data-bs-dismiss="modal"
            >
              Save Changes
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default EditModal;