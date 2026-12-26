import { useState } from "react";

function AddDocument({ onAdd, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    issue_date: "",
    expiry_date: ""
  });

  const [file, setFile] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (formData.expiry_date < formData.issue_date) {
      alert("Expiry date cannot be before issue date");
      return;
    }

    onAdd({
      ...formData,
      file: file
    });

    setFormData({
      name: "",
      category: "",
      issue_date: "",
      expiry_date: ""
    });

    setFile(null);
  }

  return (
    <div className="form-overlay">
      <div className="document-form">

        <div className="form-header">
          <h2>Add Document</h2>
          <button type="button" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>

          <label>Document Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Aadhaar Card"
            required
          />

          <label>Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Identity">Identity</option>
            <option value="Insurance">Insurance</option>
            <option value="Education">Education</option>
            <option value="Other">Other</option>
          </select>

          <label>Issue Date</label>
          <input
            type="date"
            name="issue_date"
            value={formData.issue_date}
            onChange={handleChange}
            required
          />

          <label>Expiry Date</label>
          <input
            type="date"
            name="expiry_date"
            value={formData.expiry_date}
            onChange={handleChange}
            min={formData.issue_date || undefined}
            required
          />

          <label>Upload Document</label>
          <input
            type="file"
            accept=".pdf,.png,.jpg,.jpeg"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>

            <button type="submit" className="submit-btn">
              Save Document
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default AddDocument;
