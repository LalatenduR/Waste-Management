import { useEffect, useState } from 'react';
import { useAuth } from '../context/useAuth';
import { fetchItems } from '../utils/api';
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

const MyItems = () => {
  const { token } = useAuth();
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const getItems = async () => {
      setLoading(true);
      try {
        const res: Item[] = await fetchItems('/my-items');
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

  const handleDelete = async (id: string) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/items/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });
      if (!res.ok) throw new Error(await res.text());
      setItems(items.filter(item => item._id !== id));
    } catch (err: unknown) {
      if (err instanceof Error) alert(err.message);
      else alert('Failed to delete item');
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-8">
      <h1 className="text-3xl font-bold mb-6 text-green-700 dark:text-green-400">My Items</h1>
      {loading ? <div>Loading...</div> : error ? <div className="text-red-500">{error}</div> : (
        <div className="grid gap-6">
          {items.length === 0 ? <div>No items found.</div> : items.map(item => (
            <ItemCard key={item._id} item={item} onDelete={handleDelete} isMyItem />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyItems;
