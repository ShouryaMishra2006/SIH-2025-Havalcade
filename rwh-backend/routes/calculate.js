import express from "express";
const router = express.Router();

router.post("/", (req, res) => {
  const { roofArea, roofType, roofAngle, location } = req.body;
  console.log(roofArea)
  console.log(roofType)
  console.log(roofAngle)
  console.log(location)
  let runoffCoefficient = 0.8;
  if (roofType === "Sloped") {
    runoffCoefficient -= roofAngle > 30 ? 0.1 : 0.05;
  }
  const avgRainfall = 800;
  const harvestedLiters =
    roofArea * (avgRainfall / 1000) * runoffCoefficient * 1000;

  const capex = roofArea * 200;
  const annual_savings = harvestedLiters * 0.05;
  const payback = (capex / annual_savings).toFixed(1);
  const profit_20yr = (annual_savings * 20 - capex).toFixed(0);
  const recommended =
    harvestedLiters > 70000
      ? "Storage Tank"
      : harvestedLiters > 40000
      ? "Hybrid"
      : "Recharge Pit";

  res.json({
    harvest: harvestedLiters.toFixed(0),
    capex,
    annual_savings: annual_savings.toFixed(0),
    payback,
    profit_20yr,
    recommended,
  });
});

export default router;
