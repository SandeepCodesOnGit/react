import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom'; // useParams gets the ID from URL
import axios from 'axios';
import { API_URL } from '../App';

function ListingDetails() {
  const { id } = useParams(); // Get the ID from the URL
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchListing = async () => {
      try {
        // UNCOMMENT FOR REAL BACKEND:
        // const res = await axios.get(`${API_URL}/listings/${id}`);
        // setListing(res.data);
        
        // MOCK DATA (Delete this block when backend is ready)
        // We are simulating finding the specific item from our previous mock list
        const mockData = [
            { _id: '1', title: 'Cozy Beachfront Cottage', description: 'A lovely cottage right on the beach with amazing sunset views.', location: 'Goa, India', price: 4500, image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
            { _id: '2', title: 'Modern City Apartment', description: 'Close to the city center, perfect for business travelers.', location: 'Mumbai, India', price: 6000, image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
        ];
        const found = mockData.find(item => item._id === id);
        setListing(found);

        setLoading(false);
      } catch (err) {
        console.log(err);
        setLoading(false);
      }
    };
    fetchListing();
  }, [id]);

  if (loading) return <h2>Loading details...</h2>;
  if (!listing) return <h2>Listing not found!</h2>;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: '20px', cursor: 'pointer' }}>
        ← Back
      </button>

      <h1 style={{ fontSize: '2rem', marginBottom: '10px' }}>{listing.title}</h1>
      
      <img 
        src={listing.image} 
        alt={listing.title} 
        style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '15px' }} 
      />
      
      <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between' }}>
        <div>
            <h3 style={{ color: '#717171' }}>{listing.location}</h3>
            <p style={{ marginTop: '10px', fontSize: '1.1rem' }}>{listing.description}</p>
        </div>
        
        {/* Price Card */}
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '12px', height: 'fit-content' }}>
            <h2>₹{listing.price.toLocaleString("en-IN")} <span style={{ fontSize: '1rem', fontWeight: 'normal' }}>/ night</span></h2>
            <button style={{ 
                marginTop: '15px', 
                width: '100%', 
                padding: '10px', 
                backgroundColor: '#ff385c', 
                color: 'white', 
                border: 'none', 
                borderRadius: '8px',
                fontSize: '1rem',
                cursor: 'pointer'
            }}>
                Book Now
            </button>
        </div>
      </div>
    </div>
  );
}

export default ListingDetails;