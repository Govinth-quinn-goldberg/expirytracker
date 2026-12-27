function DocumentTable({ documents, onDelete, onView }) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Document</th>
            <th>Category</th>
            <th>Expiry Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {documents.map((doc) => {
            const expiryDate = new Date(doc.expiry_date);
            const today = new Date();

            const status = expiryDate < today
              ? "Expired"
              : expiryDate <= new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000)
              ? "Expiring Soon"
              : "Active";

            return (
              <tr key={doc.id}>
                <td>{doc.name}</td>
                <td>{doc.category}</td>
                <td>{expiryDate.toLocaleDateString()}</td>

                <td>
                  <span className={`status ${status.toLowerCase().replace(" ", "-")}`}>
                    {status}
                  </span>
                </td>

                <td>
                  <button className="view-btn" onClick={() => onView(doc)}>
                    View
                  </button>

                  <button className="delete-btn" onClick={() => onDelete(doc.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default DocumentTable;