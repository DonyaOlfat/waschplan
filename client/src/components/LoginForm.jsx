function LoginForm({ message, onSubmit }) {
  return (
    <section>
      <h2>Log in</h2>
      {message && (
        <p role="alert" className="auth-error">
          {message}
        </p>
      )}
      <form onSubmit={onSubmit}>
        <div>
          <label htmlFor="login-email">Email</label>
          <input
            type="email"
            name="email"
            id="login-email"
            autoComplete="email"
            required
            maxLength={254}
          />
        </div>

        <div>
          <label htmlFor="login-password">Password</label>
          <input
            type="password"
            name="password"
            id="login-password"
            autoComplete="current-password"
            required
            maxLength={72}
          />
        </div>
        <button type="submit">Log in</button>
      </form>
    </section>
  );
}

export default LoginForm;
