import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

export default function Dashboard() {
  const navigate = useNavigate();
  
  // States for Input fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tasks, setTasks] = useState([]); // List of tasks

  // 1. Function: Backend se Tasks mangwane ke liye (On Page Load)
  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/sessions/all");
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // 2. Function: Naya Task MongoDB mein Save karne ke liye
  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!title || !description) return alert("Please fill all fields!");

    try {
      const res = await axios.post("http://localhost:5000/api/sessions/create", {
        title,
        description,
        status: "Pending"
      });
      
      alert("✅ Task Saved in MongoDB Atlas!");
      setTasks([...tasks, res.data]); // List update karein
      setTitle(""); // Inputs khali karein
      setDescription("");
    } catch (err) {
      console.error("Error saving task:", err);
      alert("Error saving task. Check backend!");
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 p-4 md:p-10 font-sans">
      {/* Header */}
      <div className="flex justify-between items-center mb-10 bg-white p-4 rounded-xl shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg text-white font-bold text-xl">T</div>
          <h1 className="text-2xl font-bold text-blue-900">Task Manager</h1>
        </div>
        <button onClick={() => navigate("/login")} className="bg-red-100 text-red-600 px-4 py-2 rounded-lg font-semibold">Logout</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* CREATE TASK FORM */}
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 h-fit">
          <h2 className="text-xl font-bold mb-6">Create New Task</h2>
          <form onSubmit={handleCreateTask} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-500 mb-1 uppercase">Title</label>
              <input 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                type="text" 
                placeholder="What needs to be done?" 
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none" 
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-500 mb-1 uppercase">Description</label>
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add some details..." 
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl h-24 focus:ring-2 focus:ring-blue-400 outline-none"
              ></textarea>
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-lg shadow-blue-200">
              Create Task
            </button>
          </form>
        </div>

        {/* YOUR TASKS LIST */}
        <div className="lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-blue-900">Your Tasks <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-sm ml-2">{tasks.length}</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tasks.length > 0 ? tasks.map((task) => (
              <div key={task._id} className="bg-white p-5 rounded-2xl shadow-sm border-l-8 border-blue-500 hover:shadow-md transition">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg">{task.title}</h3>
                  <span className="text-[10px] uppercase font-bold px-2 py-1 rounded-md bg-yellow-100 text-yellow-600">Pending</span>
                </div>
                <p className="text-gray-500 text-sm mb-6">{task.description}</p>
                <div className="flex justify-end gap-3 border-t pt-3">
                   <button onClick={() => navigate(`/editor/${task._id}`)} className="text-blue-600 font-bold text-sm">Start Session</button>
                </div>
              </div>
            )) : <p className="text-gray-400 italic">No tasks found. Create one!</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
