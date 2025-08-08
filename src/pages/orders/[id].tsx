import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { OrderDetails } from '../../components/OrderDetails';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ErrorComponent } from '../../components/ErrorComponent';

const OrderDetailPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      axios.get(`/api/orders/${id}`)
        .then(response => {
          setOrder(response.data);
          setLoading(false);
        })
        .catch(err => {
          setError(err);
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorComponent message="Failed to load order details." />;

  return (
    <div className="p-4">
      <OrderDetails order={order} />
    </div>
  );
};

export default OrderDetailPage;