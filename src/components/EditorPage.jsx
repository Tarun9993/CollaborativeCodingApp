import React, { useEffect, useRef, useState } from "react";
import Client from "./Client";
import Editor from "./Editor";
import { initSocket } from "../Socket";
import ACTION from "../Action";
import {
  useNavigate,
  useLocation,
  Navigate,
  useParams,
} from "react-router-dom";
import { toast } from "react-hot-toast";
import axios from "axios";

const LANGUAGES = [
  "python3", "java", "cpp", "nodejs", "c", "ruby", "go",
  "scala", "bash", "sql", "pascal", "csharp", "php",
  "swift", "rust", "r",
];

function EditorPage() {
  const [clients, setClients] = useState([]);
  const [output, setOutput] = useState("");
  const [isCompileWindowOpen, setIsCompileWindowOpen] = useState(false);
  const [isCompiling, setIsCompiling] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("python3");
  const codeRef = useRef(null);

  const Location = useLocation();
  const navigate = useNavigate();
  const { roomId } = useParams();
  const socketRef = useRef(null);

  useEffect(() => {
    const init = async () => {
      socketRef.current = await initSocket();

      const handleErrors = (err) => {
        console.log("Error", err);
        toast.error("Socket connection failed, Try again later");
        navigate("/");
      };

      socketRef.current.on("connect_error", handleErrors);
      socketRef.current.on("connect_failed", handleErrors);

      socketRef.current.emit(ACTION.JOIN, {
        roomId,
        username: Location.state?.username,
      });

      socketRef.current.on(
        ACTION.JOINED,
        ({ clients, username, socketId }) => {
          if (username !== Location.state?.username) {
            toast.success(`${username} joined the room.`);
          }
          setClients(clients);
          socketRef.current.emit(ACTION.SYNC_CODE, {
            code: codeRef.current,
            socketId,
          });
        }
      );

      socketRef.current.on(ACTION.DISCONNECTED, ({ socketId, username }) => {
        toast.success(`${username} left the room`);
        setClients((prev) =>
          prev.filter((client) => client.socketId !== socketId)
        );
      });
    };

    init();

    return () => {
      socketRef.current?.disconnect();
      socketRef.current?.off(ACTION.JOINED);
      socketRef.current?.off(ACTION.DISCONNECTED);
    };
  }, []);

  if (!Location.state) return <Navigate to="/" />;

  const runCode = async () => {
    setIsCompiling(true);
    try {
      const response = await axios.post("https://squallier-overcompliant-matthias.ngrok-free.dev/compile", {
        code: codeRef.current,
        language: selectedLanguage,
      });
      setOutput(response.data.output || JSON.stringify(response.data));
    } catch (error) {
      setOutput(error.response?.data?.error || "An error occurred");
    } finally {
      setIsCompiling(false);
    }
  };

  return (
    <div className="flex h-screen gap-4">

      {/* Sidebar */}
      <div className="bg-[#212529] w-60 min-h-screen flex flex-col">
        <img
          className="h-30 w-35 ml-8"
          src="https://codecast-324z.onrender.com/images/codecast.png"
          alt=""
        />

        <div className="flex-1 mx-3 mb-5 overflow-y-auto">
          {clients.map((client) => (
  <Client key={client.socketId} userName={client.username} />
))}
        </div>

        <div className="flex flex-col gap-3 px-2 pb-4">
          <button className="p-2 bg-green-500 text-white rounded cursor-pointer">
            Copy RoomID
          </button>
          <button
            className="p-2 bg-red-500 text-white rounded cursor-pointer"
            onClick={() => navigate("/")}
          >
            Leave Room
          </button>
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 flex flex-col text-white">

        {/* Language Selector */}
        <div className="bg-gray-900 py-3 px-10 flex items-center justify-between">
          <h3 className="font-bold ">Collaborative Coding App</h3>
          <select
            className="bg-gray-800 text-white border border-gray-600 rounded px-3 py-1 focus:outline-none"
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
          >
            {LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>

        <Editor
          socketRef={socketRef}
          roomId={roomId}
          onCodeChange={(code) => {
            codeRef.current = code;
          }}
        />
      </div>

      {/* Compiler Toggle Button */}
      <button
        className="fixed bottom-4 right-4 z-50 bg-blue-600 text-white px-4 py-2 cursor-pointer rounded shadow"
        onClick={() => setIsCompileWindowOpen(!isCompileWindowOpen)}
      >
        {isCompileWindowOpen ? "Close Compiler" : "Open Compiler"}
      </button>

      {/* Compiler Window */}
      <div
        className={`fixed bottom-0 left-65 right-2 z-40 bg-gray-900 text-white transition-all duration-300 ${
          isCompileWindowOpen ? "h-[30vh]" : "h-0"
        } overflow-y-auto`}
      >
        {isCompileWindowOpen && (
          <div className="p-4">
            <div className="flex justify-between items-center mb-3">
              <h5 className="text-lg font-semibold">
                Compiler Output ({selectedLanguage})
              </h5>
              <div className="">
                <button
                  onClick={runCode}
                  disabled={isCompiling}
                  className="bg-green-600 px-3 py-1 rounded cursor-pointer"
                >
                  {isCompiling ? "Compiling..." : "Run Code"}
                </button>
              </div>
            </div>

            <pre className="bg-gray-700 p-3 rounded whitespace-pre-wrap">
              {output || "Output will appear here after compilation"}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default EditorPage;
