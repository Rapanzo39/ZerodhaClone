
import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:3002";

const AdminPanel = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAccounts = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(`${API_URL}/admin/accounts`);
      setAccounts(res.data);
    } catch (err) {
      console.error("Failed to fetch accounts:", err);
      setError(
        err.response?.data?.message || "Unable to load accounts."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  const approve = async (id) => {
    try {
      await axios.post(`${API_URL}/admin/approve/${id}`);
      alert("Account approved successfully!");
      fetchAccounts();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Approval failed");
    }
  };

  const reject = async (id) => {
    try {
      await axios.post(`${API_URL}/admin/reject/${id}`);
      alert("Account rejected successfully!");
      fetchAccounts();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Rejection failed");
    }
  };

  if (loading) {
    return <h3>Loading accounts...</h3>;
  }

  if (error) {
    return (
      <div>
        <p>{error}</p>
        <button onClick={fetchAccounts}>Retry</button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Panel</h2>

      {accounts.length === 0 ? (
        <p>No account applications found.</p>
      ) : (
        accounts.map((acc) => (
          <div
            key={acc._id}
            style={{
              border: "1px solid #ddd",
              margin: "10px",
              padding: "15px",
              borderRadius: "8px",
            }}
          >
            <h3>{acc.fullname}</h3>
            <p>{acc.email}</p>
            <p>STATUS: {acc.status}</p>

            <button onClick={() => approve(acc._id)}>
              Approve
            </button>

            <button onClick={() => reject(acc._id)}>
              Reject
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default AdminPanel;
