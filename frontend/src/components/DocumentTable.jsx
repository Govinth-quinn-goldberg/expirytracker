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
          {documents.map((doc) => (
            <tr key={doc.id}>
              <td>{doc.name}</td>
              <td>{doc.category}</td>
              <td>{doc.expiry_date}</td>

              <td>
                <span className={`status ${doc.status.toLowerCase().replace(" ", "-")}`}>
                  {doc.status}
                </span>
              </td>

              <td>
                <button
                  className="view-btn"
                  onClick={() => onView(doc)}
                >
                  View
                </button>

                <button
                  className="delete-btn"
                  onClick={() => onDelete(doc.id)}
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

export default DocumentTable;
