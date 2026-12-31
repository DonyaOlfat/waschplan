function CreateHouseForm({ message, onSubmit }) {
  return (
    <section className="card">
      <h2>Create a building</h2>
      <p className="card-message">
        First person in your building? Create it and become the admin. Then share the invite code
        with your neighbors.
      </p>

      {message && (
        <p role="alert" className="card-message card-message--error">
          {message}
        </p>
      )}
      <form onSubmit={onSubmit}>
        <div>
          <label htmlFor="house-name">Building name</label>
          <input
            type="text"
            name="name"
            id="house-name"
            autoComplete="off"
            aria-describedby="house-name-hint"
            required
            maxLength={80}
          />
          <p id="house-name-hint" className="field-hint">
            Example: Gartenstraße 12
          </p>
        </div>
        <button type="submit" className="btn-dark">
          Create building
        </button>
      </form>
    </section>
  );
}

export default CreateHouseForm;
