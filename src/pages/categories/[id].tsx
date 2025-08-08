import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { CategoryDetails } from '../../components/CategoryDetails';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ErrorComponent } from '../../components/ErrorComponent';

const CategoryDetailPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      axios.get(`/api/categories/${id}`)
        .then(response => {
          setCategory(response.data);
          setLoading(false);
        })
        .catch(err => {
          setError(err);
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorComponent message="Failed to load category details." />;

  return (
    <div className="p-4">
      <CategoryDetails category={category} />
    </div>
  );
};

export default CategoryDetailPage;