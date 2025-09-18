import { useState } from "react";
import { useRouter } from "next/router";
//import "../styles/global.css"; 

export default function Home() {
  const router = useRouter();
  const [form, setForm] = useState({
    roofArea: "",
    roofType: "Flat",
    location: "",
    photo: null,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    router.push({
      pathname: "/results",
      query: { ...form, roofArea: Number(form.roofArea) },
    });
  };

  return (
    <div className="page-container">
      <form onSubmit={handleSubmit} className="form-box">
        <h1>Roof Details</h1>

        <label>Roof Area (m²)</label>
        <input
          type="number"
          name="roofArea"
          value={form.roofArea}
          onChange={handleChange}
          required
        />

        <label>Roof Type</label>
        <select
          name="roofType"
          value={form.roofType}
          onChange={handleChange}
        >
          <option>Flat</option>
          <option>Sloped</option>
        </select>

        <label>Location (City / Lat,Long)</label>
        <input
          type="text"
          name="location"
          value={form.location}
          onChange={handleChange}
        />

        <button type="submit">Calculate</button>
      </form>
    </div>
  );
}
