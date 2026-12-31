function RegisterForm({ message, onSubmit }) {
  return (
    <section>
      <h2>Register</h2>
      {message && (
        <p role="alert" className="auth-error">
          {message}
        </p>
      )}
      <form onSubmit={onSubmit}>
        <div>
          <label htmlFor="name">Name</label>
          <input type="text" name="name" id="name" autoComplete="name" required maxLength={80} />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            autoComplete="email"
            required
            maxLength={254}
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            id="password"
            autoComplete="new-password"
            required
            minLength={8}
            maxLength={72}
          />
        </div>
        <button type="submit">Register</button>
      </form>
    </section>
  );
}

export default RegisterForm;
