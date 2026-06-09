function Register() {
  return (
    <div className="form-box">

      <h2>Register</h2>

      <input
        type="text"
        placeholder="Name"
      />

      <input
        type="email"
        placeholder="Email"
      />

      <input
        type="password"
        placeholder="Password"
      />

      <button>Register</button>

    </div>
  );
}

export default Register;