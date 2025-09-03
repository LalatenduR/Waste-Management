import { useState } from 'react';
import { useAuth } from '../context/useAuth';
import { useNavigate } from 'react-router-dom';
import { fetchAuth } from '../utils/api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetchAuth('/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      login(res.token, res.user || { _id: '', username: '', email });
      navigate('/');
    } catch (err: unknown) {
      let msg = 'Login failed';
      if (err instanceof Error) msg = err.message;
      // Show popup for invalid credentials
      window.alert(msg);
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center">
      <div className="w-full max-w-lg p-12 bg-white rounded-2xl shadow-2xl">
  <h2 className="text-2xl font-bold mb-4 text-green-700 text-center">Login</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-lg">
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

          <button type="submit" className="bg-green-500 text-white py-2 rounded hover:bg-green-600">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
