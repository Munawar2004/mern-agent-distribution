import { useEffect, useState } from "react";
import AddAgent from "../components/AddAgent";
import UploadCSV from "../components/UploadCSV";
import AgentList from "../components/AgentList";
import axios from "../api/axios";
import { logout } from "../utils/auth";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const [agents, setAgents] = useState([]);

  const fetchAgents = async () => {
    const res = await axios.get("/agents");
    setAgents(res.data);
  };

  useEffect(() => {
    fetchAgents();
  }, []);

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <button className="logout-btn" onClick={logout}>Logout</button>
      </header>

      <main className="dashboard-content">
        <AddAgent onAgentAdded={fetchAgents} />
        <UploadCSV />
        <AgentList agents={agents} />
      </main>
    </div>
  );
};

export default Dashboard;
