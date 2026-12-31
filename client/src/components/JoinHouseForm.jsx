function JoinHouseForm({ message, onSubmit }) {
  return (
    <section className="card">
      <h2>Join a building</h2>
      <p className="card-message">
        Does your building already use Waschplan? Enter the invite code from a neighbor.
      </p>
      {message && (
        <p role="alert" className="card-message card-message--error">
          {message}
        </p>
      )}
      <form onSubmit={onSubmit}>
        <div>
          <label htmlFor="invite-code">Invite code</label>
          <input
            type="text"
            name="inviteCode"
            id="invite-code"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            aria-describedby="invite-code-hint"
            required
            maxLength={6}
            pattern="[A-HJKMNP-Za-hjkmnp-z2-9]{6}"
            title="Use 6 letters or numbers. I, L, O, 0 and 1 are never used."
          />
          <p id="invite-code-hint" className="field-hint">
            Hint: 6 letters and numbers. Any resident of your building can see the code.
          </p>
        </div>
        <button type="submit">Join building</button>
      </form>
    </section>
  );
}

export default JoinHouseForm;
