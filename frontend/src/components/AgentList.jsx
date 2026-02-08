import { useEffect, useState } from "react";
import axios from "../api/axios";
import "../styles/AgentList.css";

const AgentList = () => {
  const [agents, setAgents] = useState([]);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [data, setData] = useState([]);

  const fetchAgents = async () => {
    const res = await axios.get("/agents");
    setAgents(res.data);
  };

  useEffect(() => {
      setSelectedAgent(null); // ✅ reset selection
      setData([]);            // ✅ clear table
    fetchAgents();

    window.addEventListener("agent-added", fetchAgents);

    return () => {
      window.removeEventListener("agent-added", fetchAgents);
    };
  }, []);

  const loadData = async (agentId) => {
    setSelectedAgent(agentId);
    const res = await axios.get(`/agents/${agentId}/data`);
    setData(res.data);
  };

  return (
    <div className="agent-list">
      <h3>Agents</h3>

      <div className="agent-buttons">
        {agents.map(agent => (
          <button key={agent._id} onClick={() => loadData(agent._id)}>
            {agent.name}
          </button>
        ))}
      </div>

      {selectedAgent && (
        <table className="agent-table">
          <thead>
            <tr>
              <th>First Name</th>
              <th>Phone</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, i) => (
              <tr key={i}>
                <td>{item.firstName}</td>
                <td>{item.phone}</td>
                <td>{item.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AgentList;
