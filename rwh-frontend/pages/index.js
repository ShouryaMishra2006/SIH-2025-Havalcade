import { useState } from "react";
import { useRouter } from "next/router";

export default function Home() {
  const router = useRouter();
  const [form, setForm] = useState({
    roofArea: "",
    roofType: "Flat",
    roofAngle: 0,
    location: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    router.push({
      pathname: "/results",
      query: {
        roofArea: Number(form.roofArea),
        roofType: form.roofType,
        roofAngle: form.roofType === "Sloped" ? Number(form.roofAngle) : 0,
        location: form.location,
      },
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
        <select name="roofType" value={form.roofType} onChange={handleChange}>
          <option>Flat</option>
          <option>Sloped</option>
        </select>

        {form.roofType === "Sloped" && (
          <>
            <label>Slope Angle (°)</label>
            <input
              type="number"
              name="roofAngle"
              value={form.roofAngle}
              onChange={handleChange}
              required
            />
          </>
        )}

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
