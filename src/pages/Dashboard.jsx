import { useEffect, useState, useMemo } from "react";
import api from "../api";
import { exportToCSV } from "../utils/exportCSV";
import { RefreshCw, Download, Users, CheckCircle, XCircle, Eye } from "lucide-react";

export default function Dashboard() {
  const [rsvps, setRsvps] = useState([]);
  const [visits, setVisits] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [selectedGuest, setSelectedGuest] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const fetchData = async () => {
    setLoading(true);
    try {
      const [rsvpRes, visitRes] = await Promise.all([
        api.get("/api/admin/rsvps"),
        api.get("/api/admin/unique-visitors")
      ]);

      setRsvps(rsvpRes.data.data || []);
      setVisits(visitRes.data.total_visits || visitRes.data.unique_visitors || 0);
      setLastUpdated(new Date());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const total = rsvps.length;
  const attending = rsvps.filter(r => r.attending === "Yes").length;
  const notAttending = rsvps.filter(r => r.attending === "No").length;
  const attendanceRate = total > 0 ? Math.round((attending / total) * 100) : 0;

  const filteredRsvps = useMemo(() => {
    let result = [...rsvps];

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(r =>
        r.name?.toLowerCase().includes(term) || 
        r.wish?.toLowerCase().includes(term)
      );
    }

    if (statusFilter !== "All") {
      result = result.filter(r => r.attending === statusFilter);
    }

    if (sortBy === "newest") {
      result.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    } else if (sortBy === "oldest") {
      result.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
    } else if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [rsvps, searchTerm, statusFilter, sortBy]);

  const handleExport = () => {
    exportToCSV(rsvps);
  };

  return (
    <div className="dashboard-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-content">
          <div className="logo">
            <div className="logo-circle">IY</div>
            <h1 style={{ fontSize: "1.75rem", fontWeight: "600" }}>InviteYours</h1>
          </div>

          <div style={{ display: "flex", gap: "12px" }}>
            <button onClick={fetchData} className="btn btn-refresh" disabled={loading}>
              <RefreshCw className={`inline mr-2 ${loading ? 'animate-spin' : ''}`} size={18} />
              Refresh
            </button>

            <button onClick={handleExport} className="btn btn-primary" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Download size={18} />
              Export CSV
            </button>
          </div>
        </div>
      </nav>

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "32px 24px" }}>
        <h2 style={{ fontSize: "2.5rem", fontWeight: "700", marginBottom: "8px" }}>
          Admin Dashboard
        </h2>
        <p style={{ color: "#64748b", marginBottom: "40px" }}>
          Track your wedding RSVPs in real-time
        </p>

        {/* Stats Horizontal Scroll */}
        <div className="stats-container">
          <div className="stat-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <p style={{ color: "#64748b", fontSize: "0.95rem" }}>Total Guests</p>
                <p style={{ fontSize: "2.8rem", fontWeight: "700", marginTop: "8px" }}>{total}</p>
              </div>
              <Users size={48} style={{ color: "#3b82f6" }} />
            </div>
          </div>

          <div className="stat-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <p style={{ color: "#64748b", fontSize: "0.95rem" }}>Attending</p>
                <p style={{ fontSize: "2.8rem", fontWeight: "700", marginTop: "8px", color: "#10b981" }}>{attending}</p>
              </div>
              <CheckCircle size={48} style={{ color: "#10b981" }} />
            </div>
            <p style={{ marginTop: "12px", color: "#10b981", fontWeight: "600" }}>
              {attendanceRate}% attendance rate
            </p>
          </div>

          <div className="stat-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <p style={{ color: "#64748b", fontSize: "0.95rem" }}>Not Attending</p>
                <p style={{ fontSize: "2.8rem", fontWeight: "700", marginTop: "8px", color: "#ef4444" }}>{notAttending}</p>
              </div>
              <XCircle size={48} style={{ color: "#ef4444" }} />
            </div>
          </div>

          <div className="stat-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <p style={{ color: "#64748b", fontSize: "0.95rem" }}>Unique Visitors</p>
                <p style={{ fontSize: "2.8rem", fontWeight: "700", marginTop: "8px", color: "#8b5cf6" }}>{visits}</p>
              </div>
              <Eye size={48} style={{ color: "#8b5cf6" }} />
            </div>
          </div>
        </div>

        {/* Guest List */}
        <div className="table-container" style={{ marginTop: "40px" }}>
          <div className="controls">
            <h3 style={{ fontSize: "1.5rem", fontWeight: "600" }}>Guest List</h3>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <input
                type="text"
                placeholder="Search guests or wishes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  padding: "14px 20px",
                  border: "1px solid #e2e8f0",
                  borderRadius: "12px",
                  width: "280px",
                  outline: "none"
                }}
              />

              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
                style={{ padding: "14px 20px", border: "1px solid #e2e8f0", borderRadius: "12px" }}>
                <option value="All">All Status</option>
                <option value="Yes">Attending</option>
                <option value="No">Not Attending</option>
              </select>

              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
                style={{ padding: "14px 20px", border: "1px solid #e2e8f0", borderRadius: "12px" }}>
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="name">Sort by Name</option>
              </select>
            </div>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Guest Name</th>
                  <th>Status</th>
                  <th>Wish / Message</th>
                  <th>RSVP Date</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: "center", padding: "60px" }}>
                      <RefreshCw size={40} className="animate-spin" style={{ margin: "0 auto", color: "#94a3b8" }} />
                    </td>
                  </tr>
                ) : filteredRsvps.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: "center", padding: "60px", color: "#94a3b8" }}>
                      No guests found
                    </td>
                  </tr>
                ) : (
                  filteredRsvps.map((guest, i) => (
                    <tr key={i} onClick={() => setSelectedGuest(guest)} style={{ cursor: "pointer" }}>
                      <td style={{ fontWeight: "500" }}>{guest.name}</td>
                      <td>
                        {guest.attending === "Yes" ? (
                          <span className="status-yes">Attending</span>
                        ) : (
                          <span className="status-no">Not Attending</span>
                        )}
                      </td>
                      <td style={{ maxWidth: "400px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {guest.wish || <span style={{ fontStyle: "italic", color: "#9ca3af" }}>No message</span>}
                      </td>
                      <td>{new Date(guest.created_at).toLocaleDateString()}</td>
                      <td>
                        <Eye size={20} style={{ color: "#64748b" }} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedGuest && (
        <div className="modal" onClick={() => setSelectedGuest(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h3 style={{ fontSize: "1.8rem", marginBottom: "20px" }}>{selectedGuest.name}</h3>
            
            <div style={{ marginBottom: "20px" }}>
              <p style={{ color: "#64748b", marginBottom: "6px" }}>Status</p>
              <p style={{ fontSize: "1.3rem", fontWeight: "600", color: selectedGuest.attending === "Yes" ? "#10b981" : "#ef4444" }}>
                {selectedGuest.attending === "Yes" ? "✅ Attending" : "❌ Not Attending"}
              </p>
            </div>

            {selectedGuest.wish && (
              <div style={{ marginBottom: "20px" }}>
                <p style={{ color: "#64748b", marginBottom: "8px" }}>Their Wish</p>
                <p style={{ background: "#f8fafc", padding: "20px", borderRadius: "12px", lineHeight: "1.6" }}>
                  "{selectedGuest.wish}"
                </p>
              </div>
            )}

            <button 
              onClick={() => setSelectedGuest(null)}
              className="btn btn-primary"
              style={{ width: "100%", padding: "16px", fontSize: "1.1rem" }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}