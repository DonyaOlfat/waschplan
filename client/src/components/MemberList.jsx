function MemberList({ members, currentUserId, onChangeRole, onRemove }) {
  if (members.length === 0) {
    return null;
  }
  return (
    <ul className="member-list">
      {members.map((member) => {
        const isMe = member.userId === currentUserId;
        return (
          <li key={member.userId} className="member-item">
            <div>
              <p className="member-name">
                {member.name}
                {isMe && <span className="member-you">You</span>}
              </p>
              <p className="member-email">{member.email}</p>
            </div>
            <div className="member-side">
              <p className="member-role">{member.role === 'ADMIN' ? 'Admin' : 'Resident'}</p>
              <div className="member-actions">
                <button
                  type="button"
                  className="btn-light"
                  onClick={() => onChangeRole(member)}
                  aria-label={
                    (member.role === 'ADMIN' ? 'Make resident: ' : 'Make admin: ') + member.name
                  }
                >
                  {member.role === 'ADMIN' ? 'Make resident' : 'Make admin'}
                </button>
                {!isMe && (
                  <button
                    type="button"
                    className="btn-danger"
                    onClick={() => onRemove(member)}
                    aria-label={'Remove ' + member.name}
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default MemberList;
