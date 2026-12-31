function HouseDetails({ house, role }) {
  if (!house) {
    return null;
  }
  return (
    <dl className="house-details">
      <div>
        <dt>My building</dt>
        <dd>{house.name}</dd>
      </div>
      <div>
        <dt>Invite code</dt>
        <dd>{house.inviteCode}</dd>
      </div>
      <div>
        <dt>My role</dt>
        <dd>{role === 'ADMIN' ? 'Admin' : 'Resident'}</dd>
      </div>
    </dl>
  );
}

export default HouseDetails;
