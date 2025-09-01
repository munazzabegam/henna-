import React, {useEffect, useState} from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { fetchPost } from '../api'

export default function PostDetail(){
  const {id} = useParams()
  const [post, setPost] = useState(null)
  const nav = useNavigate()

  useEffect(()=>{
    (async()=>{
      try{
        const data = await fetchPost(id)
        setPost(data)
      }catch(err){console.error(err)}
    })()
  },[id])

  const handleLike = ()=>{
    // simple local like toggle
    const liked = JSON.parse(localStorage.getItem('liked-'+id)) || false
    localStorage.setItem('liked-'+id, JSON.stringify(!liked))
    // re-render
    setPost({...post})
  }

  if(!post) return <div>Loading...</div>

  return (
    <div className="post-detail">
      <button onClick={()=>nav(-1)}>◀ Back</button>
      <div className="detail-grid">
        <img src={post.image} alt={post.title} className="detail-image" />
        <div className="detail-info">
          <h2>{post.title}</h2>
          <p>{post.description}</p>
          <p className="price">Price: ₹{post.price}</p>
          <p>Tags: {post.tags?.join(', ')}</p>

          <div className="actions">
            <button onClick={handleLike}>Like / Save</button>
            <Link to={`/booking/${post.id}`} className="btn">Request Booking</Link>
            <a href={`tel:${post.contact || ''}`} className="btn">Call</a>
          </div>
        </div>
      </div>
    </div>
  )
}
