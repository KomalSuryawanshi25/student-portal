function StudentForm({
  formData,
  handleChange,
  handleSubmit,
  isEdit,
}) {
  return (
    <div className="card shadow-lg border-0 mb-5 rounded-4">
      <div className="card-body p-4">

        <h2 className="text-center text-primary fw-bold mb-4">
          {isEdit ? "Update Student" : "Add Student"}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="row g-4">

            {/* NAME */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">
                Student Name
              </label>

              <input
                type="text"
                className="form-control form-control-lg"
                placeholder="Enter student name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* EMAIL */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">
                Email Address
              </label>

              <input
                type="email"
                className="form-control form-control-lg"
                placeholder="Enter email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* COURSE */}
            <div className="col-md-4">
              <label className="form-label fw-semibold">
                Select Course
              </label>

              <select
                className="form-select form-select-lg"
                name="course"
                value={formData.course}
                onChange={handleChange}
              >
                <option>HTML</option>
                <option>CSS</option>
                <option>JavaScript</option>
                <option>React</option>
              </select>
            </div>

            {/* FEES */}
            <div className="col-md-4">
              <label className="form-label fw-semibold">
                Fees Amount
              </label>

              <input
                type="number"
                className="form-control form-control-lg"
                placeholder="Enter fees"
                name="fees"
                value={formData.fees}
                onChange={handleChange}
                required
              />
            </div>

            {/* STATUS */}
            <div className="col-md-4">
              <label className="form-label fw-semibold">
                Student Status
              </label>

              <select
                className="form-select form-select-lg"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>

            {/* DATE */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">
                Joining Date
              </label>

              <input
                type="date"
                className="form-control form-control-lg"
                name="joiningDate"
                value={formData.joiningDate}
                onChange={handleChange}
                required
              />
            </div>

            {/* BUTTON */}
            <div className="col-md-6 d-flex align-items-end">
              <button className="btn btn-primary btn-lg w-100 fw-bold">
                {isEdit
                  ? "Update Student"
                  : "Add Student"}
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentForm;