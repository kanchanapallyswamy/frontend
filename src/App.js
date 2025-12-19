import { useEffect, useState } from "react";

/* ================= AGE GROUPS ================= */
const ageGroups = [
  { label: "0–9 years", min: 0, max: 9 },
  { label: "10–30 years", min: 10, max: 30 },
  { label: "31–60 years", min: 31, max: 60 },
  { label: "61–100 years", min: 61, max: 100 },
];

const BASE_URL = "http://127.0.0.1:8000";

export default function App() {
  const [genderCounts, setGenderCounts] = useState({});
  const [openGender, setOpenGender] = useState(null);
  const [openAge, setOpenAge] = useState(null);
  const [clients, setClients] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    pty_firstname: "",
    pty_lastname: "",
    pty_phone: "",
    pty_ssn: "",
    pty_gender: "Male",
    pty_age: "",
  });

  /* LOAD GENDERS */
  const loadGenders = () => {
    fetch(`${BASE_URL}/genders`)
      .then(res => res.json())
      .then(setGenderCounts)
      .catch(console.error);
  };

  useEffect(() => {
    loadGenders();
  }, []);

  /* LOAD GENDER */
  const loadGender = async (gender) => {
    if (openGender === gender) {
      setOpenGender(null);
      setOpenAge(null);
      setClients([]);
      return;
    }

    setOpenGender(gender);
    setOpenAge(null);

    const res = await fetch(`${BASE_URL}/clients/${gender}/0/120`);
    setClients(await res.json());
  };

  /* LOAD AGE */
  const loadAge = async (group) => {
    setOpenAge(group);
    const res = await fetch(
      `${BASE_URL}/clients/${openGender}/${group.min}/${group.max}`
    );
    setClients(await res.json());
  };

  /* AGE COUNT */
  const ageCount = (group) =>
    clients.filter(
      c => c.pty_age >= group.min && c.pty_age <= group.max
    ).length;

  /* ADD CLIENT */
  /* ADD CLIENT */
/* ADD CLIENT */
const insertClient = async () => {
  // 🔴 EMPTY FIELD VALIDATION
  if (
    !form.pty_firstname.trim() ||
    !form.pty_lastname.trim() ||
    !form.pty_phone.trim() ||
    !form.pty_ssn.trim() ||
    !form.pty_age ||
    !form.pty_gender
  ) {
    alert("⚠️ Please fill all fields before adding the client.");
    return;
  }

  // 🔴 MOBILE NUMBER VALIDATION (10 digits only)
  const phoneRegex = /^[0-9]{10}$/;
  if (!phoneRegex.test(form.pty_phone)) {
    alert("📱 Mobile number must contain exactly 10 digits.");
    return;
  }

  // 🔴 SSN LENGTH VALIDATION (change length if needed)
  if (form.pty_ssn.length !== 12) {
    alert("🆔 SSN must be exactly 12 characters long.");
    return;
  }

  // 🔴 AGE RANGE VALIDATION (0–120)
  const age = Number(form.pty_age);
  if (isNaN(age) || age < 0 || age > 120) {
    alert("🎂 Age must be between 0 and 120.");
    return;
  }

  try {
    const res = await fetch(`${BASE_URL}/clients`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!res.ok) throw new Error();

    if (openGender) {
      const refresh = await fetch(
        `${BASE_URL}/clients/${openGender}/${openAge ? openAge.min : 0}/${openAge ? openAge.max : 120}`
      );
      setClients(await refresh.json());
    }

    loadGenders();

    setForm({
      pty_firstname: "",
      pty_lastname: "",
      pty_phone: "",
      pty_ssn: "",
      pty_gender: openGender || "Male",
      pty_age: "",
    });

    setShowForm(false);
  } catch {
    alert("❌ Failed to add client");
  }
};




  /* DELETE CLIENT */
  const deleteClient = async (id) => {
    if (!window.confirm("Delete this client?")) return;

    await fetch(`${BASE_URL}/clients/${id}`, { method: "DELETE" });

    const refresh = await fetch(
      `${BASE_URL}/clients/${openGender}/${openAge ? openAge.min : 0}/${openAge ? openAge.max : 120}`
    );
    setClients(await refresh.json());

    loadGenders();
  };

  return (
    <div style={page}>
      {/* HEADER */}
      <div style={header}>
        <h1>Party Management System</h1>
        <p>Gender → Age Categories → Client Details</p>
      </div>

      <div style={layout}>
        {/* SIDEBAR */}
        <div style={sidebar}>
          <h3>Gender & Age Groups</h3>

          {Object.keys(genderCounts).map(g => (
            <div key={g} style={{ marginBottom: 18 }}>
              <div
                style={{
                  ...genderCard,
                  background: openGender === g ? "#c7d2fe" : "#eef2ff",
                }}
                onClick={() => loadGender(g)}
              >
                {g}
                <span style={genderCount}>{genderCounts[g]}</span>
              </div>

              {openGender === g &&
                ageGroups.map(a => (
                  <div
                    key={a.label}
                    style={{
                      ...ageRow,
                      background:
                        openAge?.label === a.label
                          ? "#e0e7ff"
                          : "#f1f5ff",
                    }}
                    onClick={() => loadAge(a)}
                  >
                    {a.label}
                    <span style={ageBadge}>{ageCount(a)}</span>
                  </div>
                ))}
            </div>
          ))}

          <button style={addBtn} onClick={() => setShowForm(!showForm)}>
            ➕ Add Client
          </button>

          {showForm && (
            <div style={formBox}>
              <input style={input} placeholder="First Name"
                value={form.pty_firstname}
                onChange={e => setForm({ ...form, pty_firstname: e.target.value })} />
              <input style={input} placeholder="Last Name"
                value={form.pty_lastname}
                onChange={e => setForm({ ...form, pty_lastname: e.target.value })} />
              <input style={input} placeholder="Phone"
                value={form.pty_phone}
                onChange={e => setForm({ ...form, pty_phone: e.target.value })} />
              <input style={input} placeholder="SSN"
                value={form.pty_ssn}
                onChange={e => setForm({ ...form, pty_ssn: e.target.value })} />
              <input style={input} type="number" placeholder="Age"
                value={form.pty_age}
                onChange={e => setForm({ ...form, pty_age: e.target.value })} />

              <select style={input}
                value={form.pty_gender}
                onChange={e => setForm({ ...form, pty_gender: e.target.value })}
              >
                <option>Male</option>
                <option>Female</option>
              </select>

              <button style={saveBtn} onClick={insertClient}>
                Add Client
              </button>
            </div>
          )}
        </div>

        {/* TABLE */}
        <div style={content}>
          <h2>
            {openGender
              ? `${openGender}${openAge ? " – " + openAge.label : ""}`
              : "Select Gender"}
          </h2>

          <div style={tableCard}>
            <div style={{ overflowX: "auto" }}>
              <table style={table}>
                <thead style={thead}>
                  <tr>
                    <th>#</th>
                    <th>First</th>
                    <th>Last</th>
                    <th>Gender</th>
                    <th>Phone</th>
                    <th>SSN</th>
                    <th>Age</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {clients.length === 0 ? (
                    <tr>
                      <td colSpan="8" style={{ textAlign: "center", padding: 30 }}>
                        No data
                      </td>
                    </tr>
                  ) : (
                    clients.map((c, i) => (
                      <tr key={c.pty_id}>
                        <td>{i + 1}</td>
                        <td>{c.pty_firstname}</td>
                        <td>{c.pty_lastname}</td>
                        <td>{c.pty_gender}</td>
                        <td>{c.pty_phone}</td>
                        <td>{c.pty_ssn}</td>
                        <td>{c.pty_age}</td>
                        <td>
                          <button style={delBtn} onClick={() => deleteClient(c.pty_id)}>
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */
const page = { fontFamily: "Segoe UI", minHeight: "100vh", background: "#f4f6fb" };
const header = { padding: 22, background: "linear-gradient(135deg,#667eea,#764ba2)", color: "white" };
const layout = { display: "flex", flexWrap: "wrap" };
const sidebar = { width: "320px", padding: 24, background: "#f8fafc", flexShrink: 0 };
const content = { flex: 1, padding: 24 };

const genderCard = { padding: 14, borderRadius: 16, fontWeight: 600, display: "flex", justifyContent: "space-between", cursor: "pointer" };
const genderCount = { background: "#4f46e5", color: "white", padding: "4px 10px", borderRadius: 20 };

const ageRow = { marginLeft: 20, marginTop: 8, padding: "10px 14px", borderRadius: 14, display: "flex", justifyContent: "space-between", cursor: "pointer" };
const ageBadge = { background: "#6366f1", color: "white", padding: "2px 10px", borderRadius: 14 };

const addBtn = { marginTop: 15, padding: 12, width: "100%", borderRadius: 12 };
const formBox = { marginTop: 12, display: "flex", flexDirection: "column", gap: 10 };
const input = { padding: 10, borderRadius: 10, border: "1px solid #c7d2fe" };
const saveBtn = { background: "#22c55e", color: "white", padding: 12, borderRadius: 12, border: "none", fontWeight: 600 };

const tableCard = { background: "white", borderRadius: 16, boxShadow: "0 8px 24px rgba(0,0,0,0.08)" };
const table = { width: "100%", borderCollapse: "collapse" };
const thead = { background: "#6366f1", color: "white" };
const delBtn = { background: "#ef4444", color: "white", border: "none", padding: "6px 12px", borderRadius: 8 };
