function AddMachineForm({ message, onSubmit }) {
  return (
    <section className="machine-add">
      <h3>Add a machine</h3>
      {message && <p className="card-message">{message}</p>}
      <form onSubmit={onSubmit}>
        <div>
          <label htmlFor="machine-name">Name</label>
          <input
            type="text"
            name="name"
            id="machine-name"
            autoComplete="off"
            required
            maxLength={80}
          />
        </div>
        <div>
          <label htmlFor="machine-type">Type</label>
          <select name="type" id="machine-type">
            <option value="WASHER">Washer</option>
            <option value="DRYER">Dryer</option>
          </select>
        </div>
        <button type="submit">Add machine</button>
      </form>
    </section>
  );
}

export default AddMachineForm;
