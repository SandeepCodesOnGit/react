import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Home.css'; // Make sure your CSS file is in the same folder
import { API_URL } from '../App';

function Home() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchListings = async () => {
      try {
        // --- OPTION A: REAL BACKEND ---
        // Uncomment this block when your server is running and has data
        /*
        const res = await axios.get(`${API_URL}/listings`);
        setListings(res.data);
        */

        // --- OPTION B: MOCK DATA (For testing UI) ---
        // Comment this out when using the real backend
        const mockData = [
          {
            _id: '1',
            title: 'Cozy Beachfront Cottage',
            location: 'Goa, India',
            price: 4500,
            image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
          },
          {
            _id: '2',
            title: 'Modern City Apartment',
            location: 'Mumbai, India',
            price: 6000,
            image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
          },
          {
            _id: '3',
            title: 'Mountain Retreat',
            location: 'Manali, India',
            price: 3200,
            image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
          },
          {
            _id: '4',
            title: 'Luxury Villa with Pool',
            location: 'Udaipur, India',
            price: 15000,
            image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
          }
        ];
        // If using real backend, remove this line:
        setListings(mockData); 
        
        setLoading(false);
      } catch (err) {
        console.error("Error fetching listings:", err);
        setLoading(false);
      }
    };

    fetchListings();
  }, []);

  // Filter logic
  const filteredListings = listings.filter(listing => 
    listing.title.toLowerCase().includes(search.toLowerCase()) || 
    listing.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home-container">
      
      {/* Search Bar Section */}
      <div className="filters">
        <input 
          type="text" 
          placeholder="Search destinations (e.g., Goa, Mumbai)..." 
          className="search-bar"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Main Grid */}
      {loading ? (
        <h2>Loading awesome places...</h2>
      ) : (
        <div className="listings-grid">
          {filteredListings.length > 0 ? (
            filteredListings.map((listing) => (
              <div 
                className="card" 
                key={listing._id}
                onClick={() => navigate(`/listings/${listing._id}`)} // Navigate on click
              >
                <img 
                  src={listing.image} 
                  alt={listing.title} 
                  className="card-img" 
                />
                
                <div className="card-body">
                  <div className="card-title">{listing.title}</div>
                  <div className="card-loc">{listing.location}</div>
                  <div className="card-price">
                    ₹{listing.price.toLocaleString("en-IN")} 
                    <span className="night"> / night</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>No listings found for "{search}"</p>
          )}
        </div>
      )}
    </div>
  );
}

export default Home;