// Mock data for testing the app without a backend
export const mockPosts = [
  {
    id: 1,
    title: "Bridal Mehendi Design",
    description: "Beautiful traditional bridal mehendi design with intricate patterns and floral motifs. Perfect for your special day.",
    price: 2500,
    category: "Bridal",
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop",
    tags: ["bridal", "traditional", "floral", "intricate"],
    contact: "+91-9876543210"
  },
  {
    id: 2,
    title: "Party Mehendi Style",
    description: "Modern and trendy mehendi design perfect for parties and celebrations. Quick application with stunning results.",
    price: 800,
    category: "Party",
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop&crop=center",
    tags: ["party", "modern", "trendy", "quick"],
    contact: "+91-9876543210"
  },
  {
    id: 3,
    title: "Simple Hand Design",
    description: "Elegant and simple mehendi design for everyday wear. Subtle patterns that complement any outfit.",
    price: 500,
    category: "Simple",
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop&crop=top",
    tags: ["simple", "elegant", "everyday", "subtle"],
    contact: "+91-9876543210"
  },
  {
    id: 4,
    title: "Festival Special Mehendi",
    description: "Vibrant and colorful mehendi design perfect for festivals and special occasions. Eye-catching patterns.",
    price: 1200,
    category: "Party",
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop&crop=left",
    tags: ["festival", "vibrant", "colorful", "special"],
    contact: "+91-9876543210"
  },
  {
    id: 5,
    title: "Royal Bridal Collection",
    description: "Luxurious and detailed bridal mehendi design with royal motifs and extensive coverage. A true masterpiece.",
    price: 3500,
    category: "Bridal",
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop&crop=right",
    tags: ["royal", "luxurious", "detailed", "masterpiece"],
    contact: "+91-9876543210"
  },
  {
    id: 6,
    title: "Minimalist Mehendi",
    description: "Clean and minimal mehendi design with geometric patterns. Perfect for modern brides who prefer subtle elegance.",
    price: 1500,
    category: "Simple",
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop&crop=bottom",
    tags: ["minimalist", "clean", "geometric", "modern"],
    contact: "+91-9876543210"
  }
]

// Mock API functions that use local data
export const mockAPI = {
  fetchPosts: () => Promise.resolve(mockPosts),
  fetchPost: (id) => Promise.resolve(mockPosts.find(p => p.id == id)),
  createPost: (payload) => {
    const newPost = {
      ...payload,
      id: Date.now(),
      contact: "+91-9876543210"
    }
    mockPosts.push(newPost)
    return Promise.resolve(newPost)
  },
  submitContact: (payload) => Promise.resolve({ success: true, message: "Contact form submitted successfully" }),
  submitBooking: (payload) => Promise.resolve({ success: true, message: "Booking requested successfully" })
}
