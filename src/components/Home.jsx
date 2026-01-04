import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { v4 as uuid } from "uuid";

const Home = () => {
  const navigate = useNavigate();
  const [roomId, setRoomId] = useState("");
  const [userName, setUserName] = useState("");

  const generateRoomId = (e) => {
    e.preventDefault();
    const id = uuid();
    setRoomId(id);
    toast.success("Room Id is generated");
  };

  const handleJoin = () => {
    if (!roomId || !userName) {
      toast.error("Enter all fields");
      return;
    }

    localStorage.setItem("userName", userName);

    // ✅ ONLY FIX IS HERE (userName → username)
    navigate(`/editor/${roomId}`, {
      state: { username: userName },
    });

    toast.success("Welcome to the room");
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="bg-[#212529] border-8 border-[#6C757D] p-8 rounded-lg w-full max-w-xl">
        <div className="flex flex-col gap-4 w-full">

          <div className="flex justify-center">
            <img
              className="w-36"
              src="https://codecast-324z.onrender.com/images/codecast.png"
              alt=""
            />
          </div>

          <h1 className="text-white font-bold text-xl text-center tracking-wider">
            Enter the ROOM ID
          </h1>

          <input
            className="p-2 border rounded w-full bg-white"
            placeholder="ROOM ID"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
          />

          <input
            className="p-2 border rounded w-full bg-white"
            placeholder="User Name"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />

          <button
            className="p-2 bg-blue-700 text-white rounded w-full cursor-pointer hover:bg-blue-500"
            onClick={handleJoin}
          >
            Join
          </button>

          <div className="flex gap-3 items-center justify-center">
            <h1 className="text-white">Don't have a room ID? create</h1>
            <span
              className="text-green-500 cursor-pointer"
              onClick={generateRoomId}
            >
              New Room
            </span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;
