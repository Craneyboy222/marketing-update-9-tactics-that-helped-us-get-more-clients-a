import { useEffect, useState } from 'react';
import axios from 'axios';
import { CategoryList } from '../components/CategoryList';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorComponent } from '../components/ErrorComponent';

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/categories')
      .then(response => {
        setCategories(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorComponent message="Failed to load categories." />;

  return (
    <div className="p-4">
      <CategoryList categories={categories} />
    </div>
  );
};

export default CategoriesPage;