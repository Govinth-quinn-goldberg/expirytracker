// import Sidebar from "./components/Sidebar";
// import "./App.css";

// function App() {
//   return (
//     <div className="app">
//       <Sidebar />
//       <main className="main-content">
//         <h1>Dashboard</h1>
//         <p>Welcome back! Here's your document overview.</p>
//       </main>
//     </div>
//   );
// }

// export default App;

import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import "./App.css";

function App() {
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

          <StatCard
            title="Total Documents"
            count="24"
            description="Documents stored"
          />

          <StatCard
            title="Expiring Soon"
            count="05"
            description="Within 30 days"
          />

          <StatCard
            title="Expired"
            count="03"
            description="Need attention"
          />

          <StatCard
            title="Valid Documents"
            count="16"
            description="Currently active"
          />

        </div>

      </main>
    </div>
  );
}
export default App;
