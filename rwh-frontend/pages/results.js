import { useRouter } from "next/router";
import ROIChart from "../components/ROIChart";
import ARViewer from "../components/ARViewer";

export default function Results() {
  const router = useRouter();
  const { roofArea, roofType, location } = router.query;

  const result = {
    harvest: 68000,
    capex: 15000,
    annual_savings: 10000,
    payback: 1.5,
    profit_20yr: 185000,
    recommended: "Hybrid",
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-4">Results</h1>
      <p><strong>Roof Area:</strong> {roofArea} m²</p>
      <p><strong>Roof Type:</strong> {roofType}</p>
      <p><strong>Location:</strong> {location}</p>
      <p><strong>Recommended System:</strong> {result.recommended}</p>

      <div className="my-6">
        <ROIChart result={result} />
      </div>

      <div className="my-6">
        <ARViewer model="tank.glb" />
      </div>
    </div>
  );
}
