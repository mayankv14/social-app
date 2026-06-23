import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Signup() {
  const [formData, setFormData] = useState({
  username: "",
  email: "",
  password: "",
});

  const handleChange = (e) => {
    setFormData({
      ...formData, 
      [e.target.name]: e.target.value,
    });
  };

// connecting react from backend
   const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    await axios.post(
      "http://localhost:5000/api/auth/register",
      formData
    );

    const loginRes = await axios.post(
      "http://localhost:5000/api/auth/login",
      {
        email: formData.email,
        password: formData.password,
      }
    );

    localStorage.setItem(
      "token",
      loginRes.data.token
    );

    localStorage.setItem(
      "userId",
      loginRes.data.userId
    );

    window.location.href = "/";

  } catch (err) {
    alert(
      err.response?.data?.message ||
      "Signup failed"
    );
  }
};


  return (
    <div>
      <h2>Signup</h2>

      <form onSubmit={handleSubmit}>
        <input
        type="text"
        name="username"
        placeholder="Username"
        value={formData.username}
        onChange={handleChange}
         />

         <br /><br />

         <input
         type="email"
         name="email"
         placeholder="Email"
         value={formData.email}
         onChange={handleChange}
         />

          <br /><br />

         <input 
         type="password"
         name="password"
         placeholder="password"
         value={formData.password}
         onChange={handleChange}
         />

         <br /><br />

         <button type="submit">
          Signup
         </button>

        <p>
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;