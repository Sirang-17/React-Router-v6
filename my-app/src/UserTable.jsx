function UserTable({ users, onSelect }) {
  return (
    <table border="1" cellPadding={10}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
          <th>Update</th>
        </tr>
      </thead>

      <tbody>
        {users.map((u) => (
          <tr key={u.id}>
            <td>{u.name}</td>
            <td>{u.email}</td>
            <td>{u.role}</td>
            <td>
              <button onClick={() => onSelect(u)}>Update</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default UserTable;