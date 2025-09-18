import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import ROIChart from "../components/ROIChart";
import ARViewer from "../components/ARViewer";

export default function Results() {
  const router = useRouter();
  const { roofArea, roofType, roofAngle, location } = router.query;
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (roofArea && roofType && location !== undefined) {
      const fetchData = async () => {
        const response = await fetch("http://localhost:5000/api/calculate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            roofArea: Number(roofArea),
            roofType,
            roofAngle: Number(roofAngle) || 0,
            location,
          }),
        });
        const data = await response.json();
        setResult(data);
      };
      fetchData();
    }
  }, [roofArea, roofType, roofAngle, location]);

  if (!result) return <p className="text-white">Calculating...</p>;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-4">Results</h1>
      <p><strong>Roof Area:</strong> {roofArea} m²</p>
      <p><strong>Roof Type:</strong> {roofType}</p>
      <p><strong>Roof Angle:</strong> {roofAngle}°</p>
      <p><strong>Location:</strong> {location}</p>

      <p><strong>Recommended System:</strong> {result.recommended}</p>
      <p><strong>Water Harvested:</strong> {result.harvest} L/year</p>
      <p><strong>CAPEX:</strong> ₹{result.capex}</p>
      <p><strong>Annual Savings:</strong> ₹{result.annual_savings}</p>
      <p><strong>Payback Period:</strong> {result.payback} years</p>
      <p><strong>20-Year Profit:</strong> ₹{result.profit_20yr}</p>

      <div className="my-6">
        <ROIChart result={result} />
      </div>

      <div className="my-6">
        <ARViewer model="tank.glb" />
      </div>
    </div>
  );
}
