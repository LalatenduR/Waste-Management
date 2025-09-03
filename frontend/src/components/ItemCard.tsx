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

interface Props {
  item: Item;
  onClaim?: (id: string) => void;
  onDelete?: (id: string) => void;
  isMyItem?: boolean;
}

const ItemCard = ({ item, onClaim, onDelete, isMyItem }: Props) => {
  const { user } = useAuth();
  return (
  <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-6 flex flex-col md:flex-row gap-6 border border-neutral-100">
      {item.imageUrl && (
  <img src={item.imageUrl} alt={item.title} className="w-40 h-40 object-cover rounded-xl border border-neutral-100" />
      )}
      <div className="flex-1">
  <h3 className="text-2xl font-bold text-neutral-900 mb-2">{item.title}</h3>
  <p className="text-lg text-neutral-700 mb-2">{item.description}</p>
  <span className="inline-block px-3 py-1 bg-green-50 text-green-700 rounded text-base mb-2 font-medium border border-green-100">{item.category}</span>
  <div className="text-base text-neutral-400">Owner: {item.owner.username}</div>
        {item.status === 'claimed' && (
          <div className="text-base text-yellow-600">Claimed by: {item.claimedByUsername}</div>
        )}
        <div className="mt-4 flex gap-4">
          {onClaim && item.status === 'available' && user && user._id !== item.owner._id && (
            <button
              className="px-5 py-2 bg-green-700 text-white rounded-lg font-semibold border border-green-700 hover:bg-green-800 transition-colors"
              onClick={() => onClaim(item._id)}
            >Claim</button>
          )}
          {onDelete && isMyItem && (
            <button
              className="px-5 py-2 bg-red-500 text-white rounded-lg font-semibold border border-red-300 hover:bg-red-600 transition-colors"
              onClick={() => onDelete(item._id)}
            >Delete</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
