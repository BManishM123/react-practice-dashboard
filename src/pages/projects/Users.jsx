import { useEffect, useState } from 'react';

function Users() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      });

  }, []);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        Loading users...
      </div>
    );
  }

  return (
    <div className="container py-5">

      <h2 className="mb-4">
        User Directory
      </h2>

      <div className="row g-4">

        {users.map(user => (

          <div
            className="col-md-6 col-lg-4"
            key={user.id}
          >

            <div className="card h-100 shadow-sm">

              <div className="card-body">

                <h5>
                  {user.name}
                </h5>

                <p className="text-muted">
                  {user.email}
                </p>

                <p>
                  {user.company.name}
                </p>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Users;