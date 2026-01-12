import axios from 'axios';
import { API_URL } from '../App';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

function Dashboard({ token }) {
  const navigate = useNavigate();

  // Protect the route: if no token, kick them out
  useEffect(() => {
    if (!token) {
      navigate('/login');
    }
  }, [token, navigate]);

  const makeChange = async () => {
    try {
      const res = await axios.post(`${API_URL}/update-data`, {}, {
        headers: { 'x-access-token': token }
      });
      alert(res.data.message);
    } catch (err) {
      alert('Failed to update');
    }
  };

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>You are logged in!</p>
      <button onClick={makeChange}>Make a Change (Protected Action)</button>
    </div>
  );
}
export default Dashboard;