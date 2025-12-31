import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import CreatePoll from "./Components/CreatePoll";
import PollDisplay from "./Components/PollDisplay";
import VotePoll from "./Components/VotePoll";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./Components/Navbar";

function App() {
  const [selectedPoll, setSelectedPoll] = useState(null);
  const token = localStorage.getItem("token");

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {token && <Navbar />}
      <Routes>
        {/*  Home: Poll Display */}
        <Route path="/" element={
          token ? (
            <PollDisplay onVote={setSelectedPoll} />
          ) : (
            <Navigate to="/login" />
          )
        }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/*  Create Poll */}
        <Route path="/create" element={token ? <CreatePoll /> : <Navigate to="/login" />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      {selectedPoll && (
        <VotePoll poll={selectedPoll} onClose={() => setSelectedPoll(null)} />
      )}
    </div>
  );
}

export default App;
