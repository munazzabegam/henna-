import React, {useState} from 'react'
import { submitContact } from '../api'

export default function ContactForm(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')

  async function handleSubmit(e){
    e.preventDefault()
    try{
      setStatus('Sending...')
      await submitContact({name, email, message})
      setStatus('Message sent')
      setName('')
      setEmail('')
      setMessage('')
    }catch(err){
      console.error(err)
      setStatus('Error sending message')
    }
  }

  return (
    <div className="contact">
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit} className="contact-form">
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" required />
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" required />
        <textarea value={message} onChange={e=>setMessage(e.target.value)} placeholder="Message" required />
        <button type="submit">Send</button>
      </form>
      <div className="status">{status}</div>
    </div>
  )
}
