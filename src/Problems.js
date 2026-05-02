import { useEffect, useState } from "react";

function Problems() {
  const [problems, setProblems] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [company, setCompany] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [topic, setTopic] = useState("All");
  const [search, setSearch] = useState("");

  const [topics, setTopics] = useState([]);

  // Fetch data
  useEffect(() => {
    fetch("http://localhost:8081/problems")
      .then((res) => res.json())
      .then((data) => {
        setProblems(data);
        setFiltered(data);

        // 🔥 auto extract topics
        const uniqueTopics = ["All", ...new Set(data.map(p => p.topic))];
        setTopics(uniqueTopics);
      });
  }, []);

  // Apply filters
  useEffect(() => {
    let temp = problems;

    if (company !== "All") {
      temp = temp.filter(p => p.company === company);
    }

    if (difficulty !== "All") {
      temp = temp.filter(p => p.difficulty === difficulty);
    }

    if (topic !== "All") {
      temp = temp.filter(p => p.topic === topic);
    }

    if (search !== "") {
      temp = temp.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFiltered(temp);
  }, [company, difficulty, topic, search, problems]);

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>📚 All Problems</h2>

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Search problems..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", width: "250px", marginBottom: "10px" }}
      />

      {/* 🎛 Filters */}
      <div style={{ marginBottom: "15px" }}>
        <select value={company} onChange={(e) => setCompany(e.target.value)}>
          <option value="All">All Companies</option>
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

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          style={{ marginLeft: "10px" }}
        >
          <option value="All">All Difficulty</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>

        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          style={{ marginLeft: "10px" }}
        >
          {topics.map((t, index) => (
            <option key={index} value={t}>{t}</option>
          ))}
        </select>
      </div>

      {/* 📄 List */}
      {filtered.map((p) => (
        <div key={p.id} style={{ marginBottom: "10px" }}>
          <b>{p.title}</b> | {p.topic} | {p.difficulty} | {p.company}
        </div>
      ))}
    </div>
  );
}

export default Problems;