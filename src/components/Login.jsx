function Login() {

  const handleLogin = () => {
    localStorage.setItem("loggedIn", true);
    alert("Login Success");
    window.location.href = "/";
  };

  return (
    <div className="container">
      <h2>Login</h2>

      <input placeholder="Username" /><br/><br/>
      <input type="password" placeholder="Password" /><br/><br/>

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;