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

import { useState,useEffect } from "react";
import CalendarPage from "./pages/CalendarPage";
import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import DocumentTable from "./components/DocumentTable";
import AddDocument from "./components/AddDocument";
import "./App.css";

function App() {

  const [showForm, setShowForm] = useState(false);
//   function handleAddDocument(newDoc) {
//   const today = new Date();
//   today.setHours(0, 0, 0, 0);

//   const expiry = new Date(newDoc.expiry_date + "T00:00:00");
//   const daysLeft = Math.ceil(
//     (expiry - today) / (1000 * 60 * 60 * 24)
//   );

//   let status = "Valid";

//   if (daysLeft < 0) {
//     status = "Expired";
//   } else if (daysLeft <= 30) {
//     status = "Expiring Soon";
//   }

//   const document = {
//     ...newDoc,
//     id: Date.now(),
//     status: status
//   };

//   setDocuments((prev) => [...prev, document]);
//   setShowForm(false);
// }
const handleAddDocument = async (newDoc) => {
  try {
    const response = await fetch("/documents", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: newDoc.name,
        category: newDoc.category,
        issue_date: newDoc.issue_date,
        expiry_date: newDoc.expiry_date
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to add document");
    }

    alert("Document added successfully!");

    // Fetch the updated document list
    const updatedResponse = await fetch("/documents");
    const updatedData = await updatedResponse.json();

    setDocuments(updatedData.documents);

  } catch (error) {
    console.log(error);
    alert(error.message);
  }
};
  useEffect(() => {fetch("/documents").then(response => response.json())
    .then(data => { setDocuments(data.documents);})
    .catch(error => console.log(error));
  }, []);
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
  
const totalDocuments = documents.length;
const expiringSoon = documents.filter(
  (doc) => doc.status === "Expiring Soon"
).length;
const expired = documents.filter(
  (doc) => doc.status === "Expired"
).length;
const valid = documents.filter(
  (doc) => doc.status === "Valid"
).length;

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
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <div className="app">
      <Sidebar activePage={activePage}onNavigate={setActivePage}/>

      <main className="main-content">
      {activePage === "calendar" ? (
    <CalendarPage documents={documents} />
  ) : (
    <>
        <div className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your document overview.</p>
          </div>

          {/* <button className="add-btn">+ Add Document</button> */}
          <button className="add-btn" onClick={() => setShowForm(true)}>
            + Add Document
          </button>
          {showForm && (<AddDocument onAdd={handleAddDocument}onClose={() => setShowForm(false)}/>)}
        </div>

        {/* <div className="stats-container">
          <StatCard title="Total Documents" count="24" description="Documents stored" />
          <StatCard title="Expiring Soon" count="05" description="Within 30 days" />
          <StatCard title="Expired" count="03" description="Need attention" />
          <StatCard title="Valid Documents" count="16" description="Currently active" />
        </div>
         */}
        
<div className="stats-container">

  <StatCard
    title="Total Documents"
    count={totalDocuments}
    description="Documents stored"
  />

  <StatCard
    title="Expiring Soon"
    count={expiringSoon}
    description="Within 30 days"
  />

  <StatCard
    title="Expired"
    count={expired}
    description="Need attention"
  />

  <StatCard
    title="Valid Documents"
    count={valid}
    description="Currently active"
  />

</div>
        <section className="documents-section">
          <h2>Recent Documents</h2>
          <p>Your recently added documents</p>

          <DocumentTable
            documents={documents}
            onDelete={handleDelete}
            onView={handleView}
          />
          
        </section>
        </> )}
      </main>
    </div>
    
  );
}

export default App;
