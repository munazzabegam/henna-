import React, {useState} from 'react'
import { uploadImageToCloudinary, createPost } from '../api'

export default function AdminPanel(){
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState('Bridal')
  const [tags, setTags] = useState('')
  const [file, setFile] = useState(null)
  const [status, setStatus] = useState('')

  async function handleSubmit(e){
    e.preventDefault()
    try{
      setStatus('Uploading image...')
      // unsigned preset
      const preset = process.env.REACT_APP_CLOUDINARY_PRESET
      const upload = await uploadImageToCloudinary(file, preset)
      const imageUrl = upload.secure_url

      setStatus('Creating post...')
      const payload = { title, price, category, tags: tags.split(',').map(t=>t.trim()), image: imageUrl }
      await createPost(payload)
      setStatus('Post created successfully')
      // reset
      setTitle('')
      setPrice('')
      setTags('')
      setFile(null)
    }catch(err){
      console.error(err)
      setStatus('Error: '+err.message)
    }
  }

  return (
    <div className="admin">
      <h2>Admin - Create Post</h2>
      <form onSubmit={handleSubmit} className="admin-form">
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" required />
        <input value={price} onChange={e=>setPrice(e.target.value)} placeholder="Price" required />
        <select value={category} onChange={e=>setCategory(e.target.value)}>
          <option>Bridal</option>
          <option>Party</option>
          <option>Simple</option>
        </select>
        <input value={tags} onChange={e=>setTags(e.target.value)} placeholder="tags comma separated" />
        <input type="file" onChange={e=>setFile(e.target.files[0])} accept="image/*" required />
        <button type="submit">Create Post</button>
      </form>
      <div className="status">{status}</div>
    </div>
  )
}
