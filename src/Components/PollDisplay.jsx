import { useEffect, useState } from "react";
import { API } from "../api";
import { io } from "socket.io-client";

const socket = io("http://localhost:9002");

export default function PollDisplay({ onVote }) {
  const [polls, setPolls] = useState([]); // store multiple polls
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPolls();
    socket.on("pollUpdate", (data) => setPolls(data));
    return () => socket.off("pollUpdate");
  }, []);

  const loadPolls = async () => {
    try {
      const res = await API.get("/poll/all");
      setPolls(res.data.data || []);
    } catch (error) {
      console.error("❌ Error loading polls:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center text-gray-600 mt-8">Loading polls...</div>;
  }

  if (!polls.length) {
    return <div className="text-center text-gray-600 mt-8">No polls found. Please create one.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 mt-10 mb-10">
      <h2 className="text-2xl font-semibold text-center text-gray-800">📊 All Polls</h2>

      {polls.map((poll) => {
        const totalVotes = poll.options.reduce((sum, o) => sum + o.votes, 0);

        return (
          <div
            key={poll._id}
            className="bg-gray-100 rounded-2xl shadow-md p-4 sm:p-6"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              {poll.question}
            </h3>

            {poll.options.map((opt, i) => {
              const percentage = totalVotes
                ? Math.round((opt.votes / totalVotes) * 100)
                : 0;
              return (
                <div key={i} className="mb-3">
                  <div className="flex justify-between text-sm font-medium">
                    <span>{opt.name}</span>
                    <span>{opt.votes} votes ({percentage}%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 mt-1">
                    <div
                      className="bg-blue-600 h-full rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}

            <div className="flex justify-between items-center mt-4">
              <p className="text-sm text-gray-600 font-medium">
                Total votes: {totalVotes}
              </p>
              <button
                onClick={() => onVote(poll)}
                className="bg-green-600 hover:bg-green-700 text-white rounded-lg px-4 py-2 text-sm font-semibold"
              >
                Vote Now
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
