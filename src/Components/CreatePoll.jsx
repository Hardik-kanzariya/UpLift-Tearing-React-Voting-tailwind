import { useState } from "react";
import { API } from "../api";
import { useNavigate } from "react-router-dom";

export default function CreatePoll() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({question: "", options: ["", ""],});
  const [errors, setErrors] = useState({});

  const handleQuestionChange = (e) => {
    setFormData({ ...formData, question: e.target.value });
  };

  const handleOptionChange = (index, value) => {
    const updated = [...formData.options];
    updated[index] = value;
    setFormData({ ...formData, options: updated });
  };

  const addOption = () => {
    setFormData({ ...formData, options: [...formData.options, ""] });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.question.trim()) newErrors.question = "Question is required.";
    const validOptions = formData.options.filter((o) => o.trim() !== "");
    if (validOptions.length < 2)
      newErrors.options = "Please provide at least two options.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await API.post("/poll/create", {
        question: formData.question,
        options: formData.options.filter((o) => o.trim() !== ""),
      },{
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  }
    );
      alert("✅ Poll created successfully!");
      setFormData({ question: "", options: ["", ""] });
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("❌ Failed to create poll.");
      // console.error("Poll creation error:", error.response?.data || error);
      // alert("❌ Failed to create poll: " + (error.response?.data?.message || "Unknown error"));
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-gray-100 rounded-2xl shadow-md p-4 sm:p-6 mt-6 sm:mt-10">
      <h2 className="text-xl sm:text-2xl font-semibold text-center text-gray-800 mb-6">
        🗳 Create New Poll
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Question */}
        <div className="grid grid-cols-1 sm:grid-cols-12 items-start gap-3">
          <label className="sm:col-span-3 text-gray-700 font-medium mt-1 sm:mt-2">
            Question
          </label>
          <div className="sm:col-span-9">
            <input
              type="text"
              value={formData.question}
              onChange={handleQuestionChange}
              placeholder="Enter your question"
              className="w-full border border-gray-300 rounded-lg p-2 text-sm sm:text-base focus:ring-2 focus:ring-blue-500"
            />
            {errors.question && (
              <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.question}</p>
            )}
          </div>
        </div>

        {/* Options */}
        {formData.options.map((opt, i) => (
          <div key={i} className="grid grid-cols-1 sm:grid-cols-12 items-start gap-3">
            <label className="sm:col-span-3 text-gray-700 font-medium mt-1 sm:mt-2">
              Option {i + 1}
            </label>
            <div className="sm:col-span-9">
              <input
                type="text"
                value={opt}
                onChange={(e) => handleOptionChange(i, e.target.value)}
                placeholder={`Enter option ${i + 1}`}
                className="w-full border border-gray-300 rounded-lg p-2 text-sm sm:text-base focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>
        ))}

        {errors.options && (
          <p className="text-red-500 text-xs sm:text-sm text-right">{errors.options}</p>
        )}

        {/* Add Option */}
        <div className="grid grid-cols-1 sm:grid-cols-12">
          <div className="sm:col-span-3"></div>
          <div className="sm:col-span-9">
            <button
              type="button"
              onClick={addOption}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2 text-sm sm:text-base font-medium transition"
            >
              + Add Option
            </button>
          </div>
        </div>

        {/* Submit */}
        <div className="grid grid-cols-1 sm:grid-cols-12">
          <div className="sm:col-span-3"></div>
          <div className="sm:col-span-9">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2 text-sm sm:text-base font-semibold transition"
            >
              Create Poll
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
