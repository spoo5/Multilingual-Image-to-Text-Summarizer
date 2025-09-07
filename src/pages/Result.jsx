import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ResultTabs from "../components/ResultTabs";

export default function Result({ result }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!result) navigate("/"); // back to home if no result
  }, [result, navigate]);

  if (!result) return null;

  return (
    <div className="container mx-auto py-6">
      <h2 className="text-xl font-bold mb-4">Results</h2>

      {/* ✅ Tabs for Text & Summary */}
      <ResultTabs result={result} />

      <div className="mt-6 text-center">
        <button className="btn" onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    </div>
  );
}
