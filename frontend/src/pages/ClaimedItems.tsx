import { useEffect, useState } from 'react';
import { fetchClaimedItems } from '../utils/api';
import ItemCard from '../components/ItemCard';
import { useAuth } from '../context/useAuth';

interface Item {
  _id: string;
  title: string;
  description: string;
  category: string;
  imageUrl?: string;
  owner: { _id: string; username: string };
  status: string;
  claimedByUsername?: string;
}

const ClaimedItems = () => {
  const { token } = useAuth();
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const getItems = async () => {
      setLoading(true);
      try {
        const res: Item[] = await fetchClaimedItems();
        setItems(res);
      } catch (err: unknown) {
        if (err instanceof Error) setError(err.message);
        else setError('Failed to fetch claimed items');
      } finally {
        setLoading(false);
      }
    };
    getItems();
  }, [token]);

  return (
    <div className="max-w-4xl mx-auto mt-8">
      <h1 className="text-3xl font-bold mb-6 text-green-700 text-center">Claimed Items</h1>
      {loading ? <div>Loading...</div> : error ? <div className="text-red-500">{error}</div> : (
        <div className="grid gap-6">
          {items.length === 0 ? <div>No claimed items.</div> : items.map(item => (
            <ItemCard key={item._id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ClaimedItems;
