import "./Login.css";
import{useState} from "react";
export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      const res = await fetch("https://dummyjson.com/auth/login",{
        method:"POST",
        headers:{
          "Content-Type": "application/json"
        },
          body: JSON.stringify({
          username: 'emilys',
          password: 'emilyspass',
          expiresInMins: 30,
          
        }),
      });
      console.log(username, password);
      const data = await res.json();
      console.log(data);
      if (res.ok) {
        console.log("login success:" , data);
        alert("Login successful!");
      } else {
        alert("Login failed: " + data.message);
      }
    } 
    catch (error) {
      console.error("Error:", error);
      alert("An error occurred during login. Please try again.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Hello Again!</h1>
        <p className="subtitle">Welcome Back You’ve Been Missed!</p>

        <p className="desc">
          To login enter Your email address and password
        </p>
      <form onSubmit={handleSubmit} >
        <div className="input-group">
          <label>Email Address</label>
          <input type="text" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input type="password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="remember">
          <input type="checkbox" id="remember" />
          <label htmlFor="remember">Remember me</label>
        </div>

        <button className="login-btn">Login</button>
        </form>
      </div>
    </div>
  );
}