import { useState } from "react";
import { API } from "../api";

export default function VotePoll({ poll, onClose }) {
  const [selected, setSelected] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false); 
  const [pollData, setPollData] = useState(poll); 

  if (!pollData) {
    return (
      <div className="fixed inset-0 bg-black/40 flex items-center justify-center px-4 z-50">
        <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6 text-center">
          <p className="text-gray-700 font-medium">Loading poll details...</p>
        </div>
      </div>
    );
  }

  const totalVotes = pollData.options.reduce((sum, o) => sum + o.votes, 0);

  const handleVote = async (e) => {
    e.preventDefault();
    setError("");

    if (!selected) {
      setError("Please select an option before voting.");
      return;
    }

    try {
      setLoading(true);
      await API.post("/poll/vote", { pollId: pollData._id, option: selected });

      //  Update local votes
      const updated = pollData.options.map((opt) =>
        opt.name === selected ? { ...opt, votes: opt.votes + 1 } : opt
      );
      setPollData({ ...pollData, options: updated });
      setShowResults(true); 
    } catch (err) {
      console.error(err);
      setError("Something went wrong while submitting your vote.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center px-3 sm:px-4 z-50">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-2xl p-4 sm:p-6 relative">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-2 sm:mb-0">
            🗳 Vote Poll
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl sm:text-xl font-bold self-end"
          >
            ×
          </button>
        </div>

        {/* Question */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 mb-5">
          <label className="sm:col-span-3 text-gray-700 font-medium mt-1 sm:mt-2">
            Question
          </label>
          <div className="sm:col-span-9">
            <p className="text-gray-800 font-semibold text-sm sm:text-base">
              {pollData?.question || "No question available"}
            </p>
          </div>
        </div>

        {/* Options */}
        <form onSubmit={handleVote} className="space-y-4">
          {pollData?.options?.map((opt, i) => {
            const percentage = totalVotes
              ? Math.round((opt.votes / totalVotes) * 100)
              : 0;

            return (
              <div
                key={i}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-start"
              >
                <label className="sm:col-span-3 text-gray-700 font-medium mt-1 sm:mt-2">
                  Option {i + 1}
                </label>
                <div className="sm:col-span-9">
                  <label
                    className={`flex flex-col sm:flex-row sm:items-center sm:justify-between border rounded-lg px-3 py-2 cursor-pointer transition text-sm sm:text-base ${
                      selected === opt.name
                        ? "bg-blue-100 border-blue-500"
                        : "border-gray-300"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1 sm:mb-0">
                      <input
                        type="radio"
                        name="option"
                        value={opt.name}
                        checked={selected === opt.name}
                        onChange={(e) => setSelected(e.target.value)}
                        className="accent-blue-600 w-4 h-4"
                        disabled={showResults}
                      />
                      <span className="text-gray-800">{opt.name}</span>
                    </div>

                    {/*  Show vote count only if showResults = true */}
                    {showResults && (
                      <div className="flex items-center gap-3">
                        <span className="text-xs sm:text-sm text-gray-500">
                          {opt.votes} votes
                        </span>
                        <span className="text-xs sm:text-sm text-gray-500 font-semibold">
                          ({percentage}%)
                        </span>
                      </div>
                    )}
                  </label>

                  {/* Progress Bar appears only after voting */}
                  {showResults && (
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1 overflow-hidden">
                      <div
                        className="bg-blue-600 h-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {error && (
            <div className="text-red-500 text-xs sm:text-sm text-right">
              {error}
            </div>
          )}

          {/* Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 mt-6">
            <div className="sm:col-span-3"></div>
            <div className="sm:col-span-9 flex flex-col sm:flex-row gap-3">
              {!showResults && (
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full sm:flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2 font-semibold text-sm sm:text-base transition ${
                    loading ? "opacity-70 cursor-not-allowed" : ""
                  }`}
                >
                  {loading ? "Submitting..." : "Submit Vote"}
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                className="w-full sm:flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg py-2 font-semibold text-sm sm:text-base"
              >
                {showResults ? "Close" : "Cancel"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
