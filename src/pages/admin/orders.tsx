import { useEffect, useState } from 'react';
import axios from 'axios';
import { OrderList } from '../../components/OrderList';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ErrorComponent } from '../../components/ErrorComponent';

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/admin/orders')
      .then(response => {
        setOrders(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorComponent message="Failed to load orders." />;

  return (
    <div className="p-4">
      <OrderList orders={orders} />
    </div>
  );
};

export default AdminOrdersPage;