import { useState, useEffect } from "react";

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Error: ${res.status}`);
        }

        return res.json();
      })
      .then((data) => {
        setUsers(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <>
      <div>
        <h1>Users Page</h1>

        {users.map((u) => (
          <div key={u.id}>
            <h3>{u.name}</h3>
            <p>{u.email}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default UsersPage;
