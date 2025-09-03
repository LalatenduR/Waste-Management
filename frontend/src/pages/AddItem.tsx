import { useState } from 'react';
import { useAuth } from '../context/useAuth';
import { uploadItemImage } from '../utils/api';
import { useNavigate } from 'react-router-dom';


import { generateContent } from '../components/Model';

const validCategories = [
  'Food',
  'Clothes',
  'Electronics',
  'Furniture',
  'Books',
  'Toys',
  'Other',
];

const AddItem = () => {
  const { token } = useAuth();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const navigate = useNavigate();

  const handleGenerate = async () => {
    if (!title) {
      setError('Please enter a title first.');
      return;
    }
    setGenerating(true);
    setError('');
    try {
      const prompt = `Given the item title: "${title}", generate a short description and choose the most appropriate category from this list: ${validCategories.join(", ")}. Respond in JSON as { description: string, category: string }.`;
      const response = await generateContent(prompt);
      // Try to parse JSON from Gemini response
      const match = response.match(/\{[\s\S]*\}/);
      if (match) {
        const parsed = JSON.parse(match[0]);
        setDescription(parsed.description);
        setCategory(parsed.category);
      } else {
        setDescription(response);
      }
    } catch {
      setError('Failed to generate description/category.');
    } finally {
      setGenerating(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('category', category);
      if (image) formData.append('image', image);
      await uploadItemImage('', formData, token || undefined);
      navigate('/');
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError('Failed to add item');
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
  <h2 className="text-2xl font-bold mb-4 text-green-700">Add New Item</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="p-2 rounded border"
          required
        />
        <div className="flex gap-2 items-start">
          <textarea
            placeholder="Description"
            value={description}
            onChange={e => setDescription(e.target.value)}
            className="p-2 rounded border flex-1 min-h-[80px]"
            required
          />
          <button type="button" onClick={handleGenerate} disabled={generating || !title} className="px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50">
            {generating ? 'Generating...' : 'Generate'}
          </button>
        </div>
        <div className="flex gap-2 items-center">
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="p-2 rounded border flex-1"
            required
          >
            <option value="">Select Category</option>
            {validCategories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <input
          type="file"
          accept="image/*"
          onChange={e => setImage(e.target.files?.[0] || null)}
          className="p-2 rounded border"
        />
        {error && <div className="text-red-500 text-sm">{error}</div>}
        <button type="submit" className="bg-green-500 text-white py-2 rounded hover:bg-green-600" disabled={loading}>
          {loading ? 'Adding...' : 'Add Item'}
        </button>
      </form>
    </div>
  );
};

export default AddItem;
