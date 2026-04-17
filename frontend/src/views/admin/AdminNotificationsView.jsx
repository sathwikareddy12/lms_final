import React, { useEffect, useState } from "react";
import { apiGetAdminNotifications, apiResolveBorrowRequest } from "../../services/api";

import { useApp } from "../../context/AppContext";

export default function AdminNotificationsView() {
  const { dispatch } = useApp();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      const data = await apiGetAdminNotifications();
      setNotifications(data);
      dispatch({ type: "SET_NOTIFICATIONS", payload: data });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleAction = async (id, action) => {
    if (!window.confirm(`Are you sure you want to ${action} this request?`)) return;
    try {
      await apiResolveBorrowRequest(id, action);
      alert(`Borrow request ${action}ed successfully.`);
      fetchNotifications();
    } catch (err) {
      alert(err.message);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 4px" }}>Borrow Requests & Notifications</h1>
      <p style={{ color: "#666", marginBottom: 28 }}>Review and process user borrow requests</p>

      {loading ? (
        <div>Loading notifications...</div>
      ) : notifications.length === 0 ? (
        <div style={{ background: "#fff", padding: 32, borderRadius: 12, border: "1px solid #e8edf5", textAlign: "center", color: "#888" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>📮</div>
          <div style={{ fontSize: 16, fontWeight: 600 }}>No pending notifications</div>
        </div>
      ) : (
        <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e8edf5", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f8f9fb" }}>
                <th style={{ padding: "14px 16px", textAlign: "left", fontSize: 13, color: "#666", fontWeight: 600, borderBottom: "1px solid #e8edf5" }}>User</th>
                <th style={{ padding: "14px 16px", textAlign: "left", fontSize: 13, color: "#666", fontWeight: 600, borderBottom: "1px solid #e8edf5" }}>Book Requested</th>
                <th style={{ padding: "14px 16px", textAlign: "left", fontSize: 13, color: "#666", fontWeight: 600, borderBottom: "1px solid #e8edf5" }}>Date</th>
                <th style={{ padding: "14px 16px", textAlign: "left", fontSize: 13, color: "#666", fontWeight: 600, borderBottom: "1px solid #e8edf5" }}>Status</th>
                <th style={{ padding: "14px 16px", textAlign: "left", fontSize: 13, color: "#666", fontWeight: 600, borderBottom: "1px solid #e8edf5", textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {notifications.map((n) => (
                <tr key={n._id} style={{ borderBottom: "1px solid #f0f2f5" }}>
                  <td style={{ padding: "14px 16px" }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{n.user?.name}</div>
                    <div style={{ color: "#888", fontSize: 12 }}>{n.user?.email}</div>
                  </td>
                  <td style={{ padding: "14px 16px" }}>
                    <div style={{ fontWeight: 600, fontSize: 14, color: "#3b5bdb" }}>{n.recordId?.book?.title}</div>
                  </td>
                  <td style={{ padding: "14px 16px", color: "#666", fontSize: 13 }}>{formatDate(n.createdAt)}</td>
                  <td style={{ padding: "14px 16px" }}>
                    <span style={{ 
                      background: n.status === "Pending" ? "#fff3e0" : n.status === "Accepted" ? "#e6f9ee" : "#fee8e8", 
                      color: n.status === "Pending" ? "#e07b39" : n.status === "Accepted" ? "#2d9348" : "#e03131", 
                      padding: "4px 10px", borderRadius: 6, fontSize: 12, fontWeight: 600 
                    }}>
                      {n.status}
                    </span>
                  </td>
                  <td style={{ padding: "14px 16px", textAlign: "right" }}>
                    {n.status === "Pending" && (
                      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                        <button onClick={() => handleAction(n._id, "accept")} style={{ padding: "6px 14px", background: "#2d9348", color: "#fff", border: "none", borderRadius: 6, fontWeight: 600, cursor: "pointer", fontSize: 13 }}>Accept</button>
                        <button onClick={() => handleAction(n._id, "reject")} style={{ padding: "6px 14px", background: "#e03131", color: "#fff", border: "none", borderRadius: 6, fontWeight: 600, cursor: "pointer", fontSize: 13 }}>Reject</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
