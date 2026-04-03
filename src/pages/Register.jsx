import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "", email: "", password: ""
  });

  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    await API.post("/auth/register", form);
    navigate("/login");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-900">
      <form onSubmit={submit} className="bg-gray-800 p-6 rounded w-80">
        <h2 className="text-white text-xl mb-4">Register</h2>

        <input placeholder="Name" className="w-full mb-2 p-2"
          onChange={(e)=>setForm({...form,name:e.target.value})}
        />

        <input placeholder="Email" className="w-full mb-2 p-2"
          onChange={(e)=>setForm({...form,email:e.target.value})}
        />

        <input type="password" placeholder="Password" className="w-full mb-2 p-2"
          onChange={(e)=>setForm({...form,password:e.target.value})}
        />

        <button className="bg-green-500 w-full p-2 text-white">
          Register
        </button>
      </form>
    </div>
  );
}