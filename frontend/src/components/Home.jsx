import { useEffect, useState } from 'react';
import axios from 'axios';

function Home() {
  const [user, setUser] = useState(null);
  const [instagramProfile, setInstagramProfile] = useState(null);
  const [instagramToken, setInstagramToken] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Check if user is logged in
    axios.get('http://localhost:5000/api/user', { withCredentials: true })
      .then(response => {
        setUser(response.data.user);
        
        // If user has Instagram connected, fetch Instagram profile
        if (response.data.user?.hasInstagram) {
          fetchInstagramProfile();
        }
      })
      .catch(() => {
        setUser(null);
      });
  }, []);

  const fetchInstagramProfile = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/instagram/profile', { 
        withCredentials: true 
      });
      setInstagramProfile(response.data.instagramProfile);
    } catch (err) {
      console.error('Failed to fetch Instagram profile:', err);
      setError('Failed to load Instagram profile');
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = 'http://localhost:5000/auth/google';
  };

  const handleInstagramConnect = async () => {
    if (!instagramToken.trim()) {
      setError('Please enter an Instagram access token');
      return;
    }
    
    setIsConnecting(true);
    setError('');
    
    try {
      const response = await axios.post(
        'http://localhost:5000/api/instagram/connect', 
        { instagramToken }, 
        { withCredentials: true }
      );
      
      setInstagramProfile(response.data.instagramProfile);
      
      // Update user object to reflect Instagram connection
      const updatedUser = await axios.get('http://localhost:5000/api/user', { 
        withCredentials: true 
      });
      setUser(updatedUser.data.user);
      
      setInstagramToken(''); // Clear input field
    } catch (err) {
      console.error('Instagram connection error:', err);
      setError(err.response?.data?.message || 'Failed to connect Instagram account');
    } finally {
      setIsConnecting(false);
    }
  };

  const renderInstagramSection = () => {
    if (!user) return null;
    
    if (instagramProfile) {
      return (
        <div style={{ marginTop: '40px', width: '100%', maxWidth: '600px' }}>
          <h2>Instagram Profile</h2>
          <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', marginTop: '15px' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <h3>{instagramProfile.profile.username}</h3>
                <p>Account Type: {instagramProfile.profile.account_type}</p>
                <p>Media Count: {instagramProfile.profile.media_count}</p>
              </div>
            </div>
            
            {instagramProfile.media && instagramProfile.media.length > 0 ? (
              <>
                <h3>Recent Media</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '10px', marginTop: '15px' }}>
                  {instagramProfile.media.map(item => (
                    <div key={item.id} style={{ border: '1px solid #eee', borderRadius: '4px', overflow: 'hidden' }}>
                      {item.media_type === 'IMAGE' && (
                        <img 
                          src={item.media_url} 
                          alt={item.caption || 'Instagram post'} 
                          style={{ width: '100%', height: '150px', objectFit: 'cover' }}
                        />
                      )}
                      {item.media_type === 'VIDEO' && (
                        <div style={{ height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f0f0f0' }}>
                          <span>Video</span>
                        </div>
                      )}
                      <div style={{ padding: '8px' }}>
                        <p style={{ fontSize: '12px', margin: 0, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                          {item.caption || 'No caption'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <p>No media found</p>
            )}
          </div>
        </div>
      );
    }
    
    return (
      <div style={{ marginTop: '40px', width: '100%', maxWidth: '400px' }}>
        <h2>Connect Instagram</h2>
        <div style={{ marginTop: '15px' }}>
          <p style={{ marginBottom: '10px', fontSize: '14px' }}>
            Enter your Instagram token to connect your account:
          </p>
          
          {error && (
            <div style={{ color: '#dc3545', marginBottom: '10px', fontSize: '14px' }}>
              {error}
            </div>
          )}
          
          <input
            type="text"
            value={instagramToken}
            onChange={(e) => setInstagramToken(e.target.value)}
            placeholder="Enter Instagram access token"
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '14px'
            }}
          />
          
          <button
            onClick={handleInstagramConnect}
            disabled={isConnecting}
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#E1306C',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: isConnecting ? 'default' : 'pointer',
              marginTop: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              opacity: isConnecting ? 0.7 : 1
            }}
          >
            {isConnecting ? 'Connecting...' : 'Connect Instagram'}
          </button>
          
          <p style={{ marginTop: '15px', fontSize: '12px', color: '#666' }}>
            Note: You need to obtain an Instagram access token from the Meta for Developers platform.
          </p>
        </div>
      </div>
    );
  };

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '100vh',
      padding: '20px'
    }}>
      {!user ? (
        <button
          onClick={handleGoogleLogin}
          style={{
            padding: '12px 24px',
            fontSize: '16px',
            backgroundColor: '#4285f4',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}
        >
          <img 
            src="https://www.google.com/favicon.ico" 
            alt="Google" 
            style={{ width: '20px', height: '20px' }}
          />
          Login with Google
        </button>
      ) : (
        <div style={{ textAlign: 'center', width: '100%' }}>
          <h1>Welcome, {user.displayName}!</h1>
          <p>You are successfully logged in.</p>
          <button
            onClick={() => window.location.href = 'http://localhost:5000/auth/logout'}
            style={{
              padding: '8px 16px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              marginTop: '20px'
            }}
          >
            Logout
          </button>
          
          {renderInstagramSection()}
        </div>
      )}
    </div>
  );
}

export default Home;