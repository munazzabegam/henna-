import React, {useState, useEffect} from 'react'
import { submitBooking, fetchPost } from '../api'
import { useParams, useNavigate } from 'react-router-dom'

export default function BookingForm(){
  const {id} = useParams()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState('')
  const [post, setPost] = useState(null)
  const [status, setStatus] = useState('')
  const nav = useNavigate()

  useEffect(()=>{
    if(id){ fetchPost(id).then(d=>setPost(d)).catch(()=>{}) }
  },[id])

  async function handleSubmit(e){
    e.preventDefault()
    try{
      setStatus('Submitting booking...')
      await submitBooking({name, phone, date, postId: id})
      setStatus('Booking requested')
      setTimeout(()=>nav('/'),1000)
    }catch(err){
      console.error(err)
      setStatus('Error')
    }
  }

  return (
    <div className="booking">
      <h2>Booking Request {post ? `— ${post.title}` : ''}</h2>
      <form onSubmit={handleSubmit} className="booking-form">
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" required />
        <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Phone" required />
        <input type="date" value={date} onChange={e=>setDate(e.target.value)} required />
        <button type="submit">Request Booking</button>
      </form>
      <div className="status">{status}</div>
    </div>
  )
}
