// import Sidebar from "./components/Sidebar";
// import StatCard from "./components/StatCard";
// import "./App.css";

// function App() {
//   return (
//     <div className="app">
//       <Sidebar />
//       <main className="main-content">
//         <div className="dashboard-header">
//           <div>
//             <h1>Dashboard</h1>
//             <p>Welcome back! Here's your document overview.</p>
//           </div>
//           <button className="add-btn">+ Add Document</button>
//         </div>
//         <div className="stats-container">
//           <StatCard
//             title="Total Documents"
//             count="24"
//             description="Documents stored"
//           />
//           <StatCard
//             title="Expiring Soon"
//             count="05"
//             description="Within 30 days"
//           />
//           <StatCard
//             title="Expired"
//             count="03"
//             description="Need attention"
//           />
//           <StatCard
//             title="Valid Documents"
//             count="16"
//             description="Currently active"
//           />
//         </div>
//       </main>
//     </div>
//   );
// }
// export default App;

import { useState } from "react";
import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import DocumentTable from "./components/DocumentTable";
import AddDocument from "./components/AddDocument";
import "./App.css";

function App() {
  const [showForm, setShowForm] = useState(false);
  function handleAddDocument(newDoc) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiry = new Date(newDoc.expiry_date + "T00:00:00");
  const daysLeft = Math.ceil(
    (expiry - today) / (1000 * 60 * 60 * 24)
  );

  let status = "Valid";

  if (daysLeft < 0) {
    status = "Expired";
  } else if (daysLeft <= 30) {
    status = "Expiring Soon";
  }

  const document = {
    ...newDoc,
    id: Date.now(),
    status: status
  };

  setDocuments((prev) => [...prev, document]);
  setShowForm(false);
}

  const [documents, setDocuments] = useState([  
    {
      id: 1,
      name: "Aadhaar Card",
      category: "Identity",
      expiry_date: "12 Jan 2027",
      status: "Valid"
    },
    {
      id: 2,
      name: "Car Insurance",
      category: "Insurance",
      expiry_date: "02 Jan 2027",
      status: "Expiring Soon"
    },
    {
      id: 3,
      name: "Driving License",
      category: "Identity",
      expiry_date: "10 Dec 2026",
      status: "Expired"
    }
  ]);

  function handleDelete(id) {
    setDocuments(
      documents.filter((doc) => doc.id !== id)
    );
  }

  function handleView(doc) {
    alert(
      `Document: ${doc.name}\nExpiry: ${doc.expiry_date}`
    );
  }

  return (
    <div className="app">
      <Sidebar />

      <main className="main-content">

        <div className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your document overview.</p>
          </div>

          <button className="add-btn">+ Add Document</button>
        </div>

        <div className="stats-container">
          <StatCard title="Total Documents" count="24" description="Documents stored" />
          <StatCard title="Expiring Soon" count="05" description="Within 30 days" />
          <StatCard title="Expired" count="03" description="Need attention" />
          <StatCard title="Valid Documents" count="16" description="Currently active" />
        </div>

        <section className="documents-section">
          <h2>Recent Documents</h2>
          <p>Your recently added documents</p>

          <DocumentTable
            documents={documents}
            onDelete={handleDelete}
            onView={handleView}
          />
          <button className="add-btn" onClick={() => setShowForm(true)}>
            + Add Document
          </button>
          {showForm && (<AddDocument onAdd={handleAddDocument}onClose={() => setShowForm(false)}/>)}
        </section>
      </main>
    </div>
  );
}

export default App;
