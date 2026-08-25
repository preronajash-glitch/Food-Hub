import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [restaurants, setRestaurants] = useState([]);
  const [authData, setAuthData] = useState({ name: '', email: '', password: '', address: '' });
  const [isRegister, setIsRegister] = useState(false);
  const [user, setUser] = useState(null);
  const [orderStatus, setOrderStatus] = useState(null);
  const [activeCategory, setActiveCategory] = useState(0); // কোন কাউন্টারে ক্লিক করা আছে তা ট্র্যাক করার জন্য

  useEffect(() => {
    axios.get('http://localhost:5002/api/restaurants')
      .then(res => setRestaurants(res.data))
      .catch(err => console.error("Error fetching restaurants:", err));
  }, []);

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      if (isRegister) {
        await axios.post('http://localhost:5001/api/auth/register', authData);
        alert('Registration Successful! Now please login.');
        setIsRegister(false);
      } else {
        await axios.post('http://localhost:5001/api/auth/login', {
          email: authData.email,
          password: authData.password
        });
        setUser(authData.email);
        alert('Login Successful!');
      }
    } catch (err) {
      alert('Error: ' + (err.response?.data?.message || 'Action failed'));
    }
  };

  const placeOrder = async (restaurantName, item) => {
    if (!user) return alert('Please login first to place an order!');
    
    try {
      const orderRes = await axios.post('http://localhost:5003/api/orders', {
        userId: user,
        restaurantId: "650000000000000000000000",
        items: [{ name: item.name, price: item.price, quantity: 1 }],
        totalAmount: item.price,
        deliveryAddress: authData.address || "Kolkata, WB"
      });

      const orderId = orderRes.data.order._id;
      setOrderStatus({ id: orderId, item: item.name, status: 'Placed' });

      await axios.post('http://localhost:5004/api/tracking', {
        orderId: orderId,
        driverName: 'Bikram',
        driverPhone: '+91 9876543210'
      });

      alert('Order Placed! Live Tracking Started.');
    } catch (err) {
      alert('Order failed: ' + err.message);
    }
  };

  return (
    <div>
      <div className="navbar" style={{ background: '#2f3542', color: '#fff', padding: '15px 30px', display: 'flex', justifyContent: 'space-between' }}>
        <h2>🍔 QuickBite Multi-Counter Food Hub</h2>
        <div>{user ? `👤 ${user}` : '🔒 Not Logged In'}</div>
      </div>

      <div className="container" style={{ maxWidth: '900px', margin: '20px auto', padding: '0 15px' }}>
        {!user && (
          <div className="card" style={{ background: '#fff', padding: '20px', borderRadius: '8px', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <h3>{isRegister ? 'Register New Account' : 'User Login'}</h3>
            <form onSubmit={handleAuth}>
              {isRegister && (
                <>
                  <input type="text" placeholder="Full Name" value={authData.name} onChange={e => setAuthData({...authData, name: e.target.value})} required style={inputStyle} />
                  <input type="text" placeholder="Delivery Address" value={authData.address} onChange={e => setAuthData({...authData, address: e.target.value})} required style={inputStyle} />
                </>
              )}
              <input type="email" placeholder="Email Address" value={authData.email} onChange={e => setAuthData({...authData, email: e.target.value})} required style={inputStyle} />
              <input type="password" placeholder="Password" value={authData.password} onChange={e => setAuthData({...authData, password: e.target.value})} required style={inputStyle} />
              <button type="submit" style={btnStyle}>{isRegister ? 'Register' : 'Login'}</button>
              <button type="button" onClick={() => setIsRegister(!isRegister)} style={{...btnStyle, background: '#747d8c', marginLeft: '10px'}}>
                {isRegister ? 'Switch to Login' : 'Create New Account'}
              </button>
            </form>
          </div>
        )}

        {orderStatus && (
          <div className="card" style={{ background: '#fff', padding: '20px', borderRadius: '8px', borderLeft: '6px solid #2ed573', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <h3>🛵 Live Order Status</h3>
            <p style={{ marginTop: '8px' }}><strong>Order ID:</strong> {orderStatus.id}</p>
            <p><strong>Item:</strong> {orderStatus.item}</p>
            <p><strong>Status:</strong> <span style={{ color: '#2ed573', fontWeight: 'bold' }}>{orderStatus.status} (Driver Assigned: Bikram)</span></p>
          </div>
        )}

        <h3 style={{ marginBottom: '15px' }}>Select Counter / Category</h3>
        {restaurants.length === 0 ? <p>Loading food counters...</p> : (
          restaurants.map(rest => (
            <div key={rest._id}>
              {/* কাউন্টার বা ক্যাটাগরি ট্যাবগুলো */}
              <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '10px', marginBottom: '20px' }}>
                {rest.categories.map((cat, index) => (
                  <button 
                    key={index} 
                    onClick={() => setActiveCategory(index)}
                    style={{
                      background: activeCategory === index ? '#ff4757' : '#f1f2f6',
                      color: activeCategory === index ? '#fff' : '#2f3542',
                      border: 'none',
                      padding: '10px 18px',
                      borderRadius: '20px',
                      cursor: 'pointer',
                      fontWeight: 'bold',
                      whiteSpace: 'nowrap',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                    }}
                  >
                    {cat.categoryName}
                  </button>
                ))}
              </div>

              {/* নির্বাচিত কাউন্টারের খাবারের তালিকা */}
              <div className="card" style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#ff4757', marginBottom: '15px' }}>
                  {rest.categories[activeCategory]?.categoryName} Menu
                </h3>
                <hr style={{ border: '0.5px solid #eee', marginBottom: '15px' }} />
                
                {rest.categories[activeCategory]?.items.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f1f2f6' }}>
                    <div>
                      <strong style={{ fontSize: '16px' }}>{item.name}</strong> - <span style={{ color: '#2ed573', fontWeight: 'bold' }}>₹{item.price}</span>
                      <br /><small style={{ color: '#777' }}>{item.description}</small>
                    </div>
                    <button onClick={() => placeOrder(rest.name, item)} style={{ background: '#ff4757', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
                      Order Now
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const inputStyle = { width: '100%', padding: '10px', margin: '8px 0', borderRadius: '4px', border: '1px solid #ccc' };
const btnStyle = { background: '#ff4757', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' };

export default App;