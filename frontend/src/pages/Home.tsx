import { useEffect, useState } from 'react';
import { useAuth } from '../context/useAuth';
import { fetchItems, claimItem } from '../utils/api';
import ItemCard from '../components/ItemCard';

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

const Home = () => {
  const { token } = useAuth();
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const getItems = async () => {
      setLoading(true);
      try {
        const res: Item[] = await fetchItems('');
        setItems(res);
      } catch (err: unknown) {
        if (err instanceof Error) setError(err.message);
        else setError('Failed to fetch items');
      } finally {
        setLoading(false);
      }
    };
    getItems();
  }, [token]);

  const handleClaim = async (id: string) => {
    try {
      await claimItem(id);
      setItems(items.map(item => item._id === id ? { ...item, status: 'claimed' } : item));
    } catch (err: unknown) {
      let message = 'Failed to claim item';
      if (err instanceof Error) {
        if (err.message.includes('You cannot claim your own item')) {
          message = 'You cannot claim your own item.';
        } else if (err.message.includes('Item already claimed')) {
          message = 'This item has already been claimed.';
        } else if (err.message.includes('Item not found')) {
          message = 'Item not found.';
        } else {
          message = err.message;
        }
      }
      alert(message);
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-8">
  <h1 className="text-3xl font-bold mb-6 text-green-700">Available Items</h1>
      {loading ? <div>Loading...</div> : error ? <div className="text-red-500">{error}</div> : (
        <div className="grid gap-6">
          {items.length === 0 ? <div>No items available.</div> : items.map(item => (
            <ItemCard key={item._id} item={item} onClaim={handleClaim} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
