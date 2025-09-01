// Simple API helper. Replace BASE_URL with your backend.
import axios from 'axios'
import { mockAPI } from './mockData'

export const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:4000'

// Use mock data for development when backend is not available
const USE_MOCK = !process.env.REACT_APP_API_URL || process.env.REACT_APP_API_URL === 'http://localhost:4000'

export async function uploadImageToCloudinary(file, preset){
  // Uses unsigned upload. You must create an upload preset in Cloudinary and set CORS.
  const url = `https://api.cloudinary.com/v1_1/${process.env.REACT_APP_CLOUDINARY_NAME}/upload`
  const form = new FormData()
  form.append('file', file)
  form.append('upload_preset', preset)
  const res = await axios.post(url, form)
  return res.data // contains secure_url etc.
}

export async function fetchPosts(){
  if (USE_MOCK) {
    return mockAPI.fetchPosts()
  }
  const res = await axios.get(`${BASE_URL}/posts`)
  return res.data
}

export async function fetchPost(id){
  if (USE_MOCK) {
    return mockAPI.fetchPost(id)
  }
  const res = await axios.get(`${BASE_URL}/posts/${id}`)
  return res.data
}

export async function createPost(payload){
  if (USE_MOCK) {
    return mockAPI.createPost(payload)
  }
  const res = await axios.post(`${BASE_URL}/posts`, payload)
  return res.data
}

export async function submitContact(payload){
  if (USE_MOCK) {
    return mockAPI.submitContact(payload)
  }
  const res = await axios.post(`${BASE_URL}/contacts`, payload)
  return res.data
}

export async function submitBooking(payload){
  if (USE_MOCK) {
    return mockAPI.submitBooking(payload)
  }
  const res = await axios.post(`${BASE_URL}/bookings`, payload)
  return res.data
}
