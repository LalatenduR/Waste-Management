import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchAuth } from '../utils/api';

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const res = await fetchAuth('/register', {
        method: 'POST',
        body: JSON.stringify({ username, email, password }),
      });
      setSuccess(res.message || 'Registered successfully!');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError('Registration failed');
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center">
      <div className="w-full max-w-lg p-12 bg-white rounded-2xl shadow-2xl">
  <h2 className="text-2xl font-bold mb-4 text-green-700 text-center">Register</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-lg">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            className="p-2 rounded border shadow-sm focus:shadow-lg focus:border-green-400 transition-all"
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="p-2 rounded border shadow-sm focus:shadow-lg focus:border-green-400 transition-all"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="p-2 rounded border shadow-sm focus:shadow-lg focus:border-green-400 transition-all"
            required
          />
          {error && <div className="text-red-500 text-sm">{error}</div>}
          {success && <div className="text-green-500 text-sm">{success}</div>}
          <button type="submit" className="bg-green-500 text-white py-2 rounded hover:bg-green-600">Register</button>
        </form>
      </div>
    </div>
  );
};

export default Register;
