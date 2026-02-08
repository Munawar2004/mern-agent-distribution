import { useEffect, useState } from "react";
import axios from "../api/axios";
import "../styles/AddAgent.css";

const AddAgent = ({ onAgentAdded }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [agentCount, setAgentCount] = useState(0);

  const fetchAgentCount = async () => {
    const res = await axios.get("/agents");
    setAgentCount(res.data.length);
  };

  useEffect(() => {
    fetchAgentCount();

    window.addEventListener("agent-added", fetchAgentCount);
    return () => window.removeEventListener("agent-added", fetchAgentCount);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (agentCount >= 5) {
      setMessage("Maximum of 5 agents allowed");
      return;
    }

    try {
      await axios.post("/agents/create", {
        name,
        email,
        mobile,
        password
      });

      setMessage("Agent added successfully");
      setName("");
      setEmail("");
      setMobile("");
      setPassword("");

      window.dispatchEvent(new Event("agent-added"));
      onAgentAdded?.();

    } catch (err) {
      setMessage(err.response?.data?.message || "Error adding agent");
    }
  };

  return (
    <div className="add-agent">
      <h3>Add Agent</h3>

      {agentCount >= 5 && (
        <p className="limit-msg">Agent limit reached (5/5)</p>
      )}

      <form onSubmit={handleSubmit}>
        <input disabled={agentCount >= 5} placeholder="Name"
          value={name} onChange={(e) => setName(e.target.value)} />

        <input disabled={agentCount >= 5} placeholder="Email"
          value={email} onChange={(e) => setEmail(e.target.value)} />

        <input disabled={agentCount >= 5} placeholder="Mobile (e.g. +91 9876543210)"
          value={mobile} onChange={(e) => setMobile(e.target.value)} />

        <input disabled={agentCount >= 5} type="password" placeholder="Password"
          value={password} onChange={(e) => setPassword(e.target.value)} />

        <button disabled={agentCount >= 5}>
          Add
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
};

export default AddAgent;
