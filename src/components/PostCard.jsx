import React from 'react'

export default function PostCard({post}){
  const {title, price, image, tags, category} = post
  
  return (
    <div className="card" style={{
      breakInside: 'avoid',
      marginBottom: '20px',
      background: '#fff',
      borderRadius: '15px',
      overflow: 'hidden',
      boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      border: '1px solid #f0f0f0'
    }}>
      {/* Image Section */}
      <div className="card-img" style={{
        width: '100%',
        height: '300px',
        backgroundImage: `url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative'
      }}>
        {/* Category Badge */}
        <div style={{
          position: 'absolute',
          top: '15px',
          left: '15px',
          background: 'rgba(0,0,0,0.7)',
          color: 'white',
          padding: '6px 12px',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: '600',
          backdropFilter: 'blur(10px)'
        }}>
          {category}
        </div>
        
        {/* Price Badge */}
        <div style={{
          position: 'absolute',
          top: '15px',
          right: '15px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '8px 15px',
          borderRadius: '20px',
          fontSize: '14px',
          fontWeight: '700',
          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
        }}>
          ₹{price}
        </div>
      </div>
      
      {/* Content Section */}
      <div className="card-body" style={{
        padding: '20px'
      }}>
        {/* Title */}
        <h4 style={{
          margin: '0 0 12px 0',
          fontSize: '18px',
          fontWeight: '600',
          color: '#333',
          lineHeight: '1.4'
        }}>
          {title}
        </h4>
        
        {/* Tags */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          marginBottom: '15px'
        }}>
          {tags?.slice(0, 3).map((tag, index) => (
            <span key={index} style={{
              background: '#f8f9fa',
              color: '#666',
              padding: '4px 10px',
              borderRadius: '15px',
              fontSize: '12px',
              border: '1px solid #e9ecef'
            }}>
              #{tag}
            </span>
          ))}
        </div>
        
        {/* Action Button */}
        <div style={{
          textAlign: 'center'
        }}>
          <button style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '25px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            width: '100%'
          }}>
            View Details
          </button>
        </div>
      </div>
    </div>
  )
}
