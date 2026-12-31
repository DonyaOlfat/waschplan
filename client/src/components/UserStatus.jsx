function UserStatus({ user }) {
  if (!user) {
    return null;
  }

  return <p>{user.name}</p>;
}

export default UserStatus;
