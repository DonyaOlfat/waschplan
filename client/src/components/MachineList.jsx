function MachineList({
  machines,
  selectedMachineId,
  isAdmin,
  renameMachineId,
  onRename,
  onShowWeek,
  onStartRename,
  onCancelRename,
  onToggleBroken,
  onDelete,
}) {
  if (machines.length === 0) {
    return <p className="empty">No machines in this building yet.</p>;
  }
  return (
    <ul>
      {machines.map((machine) => (
        <li key={machine.id} className="machine-item">
          {renameMachineId === machine.id ? (
            <form className="machine-rename" onSubmit={(e) => onRename(e, machine)}>
              <div>
                <label htmlFor={'rename-' + machine.id}>New name</label>
                <input
                  type="text"
                  name="name"
                  id={'rename-' + machine.id}
                  defaultValue={machine.name}
                  autoFocus
                  autoComplete="off"
                  required
                  maxLength={80}
                />
              </div>
              <div className="rename-actions">
                <button type="submit" className="btn-dark">
                  Save
                </button>
                <button type="button" className="btn-light" onClick={onCancelRename}>
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              <button
                type="button"
                className="machine-row"
                aria-current={machine.id === selectedMachineId}
                onClick={() => onShowWeek(machine)}
              >
                <span>{machine.name}</span>
                <span className={machine.isBroken ? 'status status--danger' : 'status status--ok'}>
                  {machine.isBroken ? 'Broken' : 'Working'}
                </span>
              </button>
              {isAdmin && (
                <div className="machine-actions">
                  <button
                    type="button"
                    className="btn-light"
                    onClick={() => onStartRename(machine)}
                  >
                    Rename
                  </button>
                  <button
                    type="button"
                    className="btn-light"
                    onClick={() => onToggleBroken(machine)}
                  >
                    {machine.isBroken ? 'Mark repaired' : 'Mark broken'}
                  </button>
                  <button type="button" className="btn-danger" onClick={() => onDelete(machine)}>
                    Delete
                  </button>
                </div>
              )}
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default MachineList;
