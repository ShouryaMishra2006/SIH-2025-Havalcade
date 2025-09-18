export default function ARViewer({ model }) {
  return (
    <div className="bg-gray-800 p-4 rounded-xl shadow-lg">
      <model-viewer
        src={`/models/${model}`}
        alt="RWH Model"
        ar
        ar-modes="webxr scene-viewer quick-look"
        environment-image="neutral"
        auto-rotate
        camera-controls
        style={{ width: "100%", height: "400px" }}
      ></model-viewer>
    </div>
  );
}
