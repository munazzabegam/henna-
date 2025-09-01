import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'

export default function App(){
  console.log('App component is rendering')
  
  return (
    <div className="app-root">
      <nav className="nav">
        <Link to="/" className="brand">Mehendi Designs</Link>
        <div className="nav-links">
          <Link to="/admin">Admin</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </nav>

      <main className="main">
        <Routes>
          <Route path="/" element={
            <div style={{padding: '20px', textAlign: 'center'}}>
              <h1 style={{color: '#667eea', fontSize: '2.5rem', marginBottom: '20px'}}>
                🎨 Mehendi Designs Gallery
              </h1>
              <p style={{fontSize: '1.2rem', color: '#666', marginBottom: '30px'}}>
                Beautiful henna art for every occasion
              </p>
              
              {/* Simple Gallery Placeholder */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '20px',
                maxWidth: '1200px',
                margin: '0 auto'
              }}>
                {[1, 2, 3, 4, 5, 6].map(num => (
                  <div key={num} style={{
                    background: 'white',
                    borderRadius: '15px',
                    padding: '20px',
                    boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                    border: '1px solid #f0f0f0'
                  }}>
                    <div style={{
                      width: '100%',
                      height: '200px',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      borderRadius: '10px',
                      marginBottom: '15px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '24px'
                    }}>
                      🎨
                    </div>
                    <h3 style={{margin: '0 0 10px 0', color: '#333'}}>
                      Mehendi Design #{num}
                    </h3>
                    <p style={{color: '#666', margin: '0 0 15px 0'}}>
                      Beautiful henna design for special occasions
                    </p>
                    <div style={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      padding: '10px 20px',
                      borderRadius: '25px',
                      textAlign: 'center',
                      fontWeight: '600'
                    }}>
                      ₹{1000 + (num * 200)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          } />
          <Route path="/admin" element={<div style={{padding: '20px'}}><h2>Admin Panel - Coming Soon</h2></div>} />
          <Route path="/contact" element={<div style={{padding: '20px'}}><h2>Contact Form - Coming Soon</h2></div>} />
        </Routes>
      </main>

      <footer className="footer">Made with ❤️ by Mehendi Team</footer>
    </div>
  )
}


