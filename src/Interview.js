import { useEffect, useState } from "react";

function Interview() {
  const [company, setCompany] = useState("Amazon");
  const [rounds, setRounds] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:8081/interview?company=${company}`)
      .then((res) => res.json())
      .then((data) => setRounds(data));
  }, [company]);

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>🧠 Interview Rounds</h2>

      <select
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        style={{ marginBottom: "15px" }}
      >
        <option value="Amazon">Amazon</option>
        <option value="Google">Google</option>
        <option value="Microsoft">Microsoft</option>
        <option value="Meta">Meta</option>
        <option value="Walmart">Walmart</option>
<option value="Wipro">Wipro</option>
<option value="Cisco">Cisco</option>
<option value="Texas Instruments">Texas</option>
<option value="Flipkart">Flipkart</option>
<option value="TCS">TCS</option>
<option value="Infosys">Infosys</option>
<option value="Adobe">Adobe</option>
<option value="Uber">Uber</option>
<option value="PayPal">PayPal</option>
      </select>

      {rounds.map((r, index) => (
        <div key={index} style={{ marginBottom: "10px" }}>
          <b>{r.round}</b> → {r.type}
        </div>
      ))}
    </div>
  );
}

export default Interview;