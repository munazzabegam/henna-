import React, {useEffect, useState} from 'react'
import { Link } from 'react-router-dom'
import { fetchPosts } from '../api'
import PostCard from './PostCard'

export default function Gallery(){
  const [posts, setPosts] = useState([])
  const [q, setQ] = useState('')
  const [category, setCategory] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(()=>{
    ;(async()=>{
      try{
        const data = await fetchPosts()
        setPosts(data)
        setLoading(false)
      }catch(err){
        console.error('Error fetching posts:', err)
        setError(err.message)
        setLoading(false)
      }
    })()
  },[])

  const filtered = posts.filter(p=>{
    const matchesQ = q === '' || p.title?.toLowerCase().includes(q.toLowerCase()) || p.tags?.some(t=>t.toLowerCase().includes(q.toLowerCase()))
    const matchesCat = category === '' || p.category === category
    return matchesQ && matchesCat
  })

  if (loading) return (
    <div style={{textAlign: 'center', padding: '50px'}}>
      <div style={{fontSize: '24px', color: '#666'}}>Loading beautiful mehendi designs...</div>
    </div>
  )
  
  if (error) return (
    <div style={{textAlign: 'center', padding: '50px', color: 'red'}}>
      Error: {error}
    </div>
  )

  return (
    <div className="gallery-page">
      {/* Header Section */}
      <div style={{
        textAlign: 'center', 
        padding: '40px 20px', 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        marginBottom: '30px'
      }}>
        <h1 style={{fontSize: '2.5rem', margin: '0 0 10px 0'}}>🎨 Mehendi Designs</h1>
        <p style={{fontSize: '1.2rem', margin: '0', opacity: 0.9}}>Discover beautiful henna art for every occasion</p>
      </div>

      {/* Search and Filter Controls */}
      <div className="controls" style={{
        display: 'flex', 
        gap: '15px', 
        marginBottom: '30px', 
        justifyContent: 'center',
        flexWrap: 'wrap'
      }}>
        <input 
          value={q} 
          onChange={e=>setQ(e.target.value)} 
          placeholder="🔍 Search designs or tags..." 
          style={{
            padding: '12px 20px',
            border: '2px solid #ddd',
            borderRadius: '25px',
            fontSize: '16px',
            minWidth: '300px',
            outline: 'none'
          }}
        />
        <select 
          value={category} 
          onChange={e=>setCategory(e.target.value)}
          style={{
            padding: '12px 20px',
            border: '2px solid #ddd',
            borderRadius: '25px',
            fontSize: '16px',
            background: 'white',
            outline: 'none'
          }}
        >
          <option value="">All Categories</option>
          <option value="Bridal">👰 Bridal</option>
          <option value="Party">🎉 Party</option>
          <option value="Simple">✨ Simple</option>
        </select>
      </div>

      {/* Results Count */}
      <div style={{textAlign: 'center', marginBottom: '20px', color: '#666'}}>
        {filtered.length} design{filtered.length !== 1 ? 's' : ''} found
      </div>

      {/* Instagram-style Grid */}
      <div className="masonry" style={{
        columnCount: 3,
        columnGap: '20px',
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px'
      }}>
        {filtered.length === 0 ? (
          <div style={{
            textAlign: 'center', 
            padding: '50px', 
            color: '#666',
            gridColumn: '1 / -1'
          }}>
            <div style={{fontSize: '24px', marginBottom: '10px'}}>😔</div>
            <div>No designs found matching your search</div>
            <div style={{fontSize: '14px', marginTop: '10px'}}>Try adjusting your search terms or category filter</div>
          </div>
        ) : (
          filtered.map(post=> (
            <Link key={post.id} to={`/post/${post.id}`} style={{textDecoration:'none'}}>
              <PostCard post={post} />
            </Link>
          ))
        )}
      </div>
    </div>
  )
}
