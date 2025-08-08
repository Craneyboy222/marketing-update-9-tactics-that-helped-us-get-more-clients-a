import { useEffect, useState } from 'react';
import axios from 'axios';
import { UserList } from '../../components/UserList';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ErrorComponent } from '../../components/ErrorComponent';

const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/admin/users')
      .then(response => {
        setUsers(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorComponent message="Failed to load users." />;

  return (
    <div className="p-4">
      <UserList users={users} />
    </div>
  );
};

export default AdminUsersPage;