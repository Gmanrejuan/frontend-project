import Link from 'next/link'

const Blogs = () => {
  const blogs = [
    {
      id: 1,
      title: "The Future of Web Development in 2024",
      excerpt: "Exploring the latest trends and technologies shaping modern web development, from AI integration to serverless architectures.",
      author: "Sarah Johnson",
      date: "December 28, 2025",
      readTime: "5 min read",
      category: "Technology",
      image: "/api/placeholder/400/250"
    },
    {
      id: 2,
      title: "Sustainable Design Practices for Better UX",
      excerpt: "How eco-friendly design principles can create better user experiences while reducing environmental impact.",
      author: "Michael Chen",
      date: "December 25, 2025",
      readTime: "7 min read",
      category: "Design",
      image: "/api/placeholder/400/250"
    },
    {
      id: 3,
      title: "Building Scalable React Applications",
      excerpt: "Best practices for creating React applications that can grow with your business needs and handle increasing complexity.",
      author: "Emily Rodriguez",
      date: "December 22, 2025",
      readTime: "8 min read",
      category: "Development",
      image: "/api/placeholder/400/250"
    },
    {
      id: 4,
      title: "The Art of Minimalist Web Design",
      excerpt: "Less is more: creating powerful user experiences through thoughtful simplicity and strategic white space usage.",
      author: "David Kim",
      date: "December 20, 2025",
      readTime: "6 min read",
      category: "Design",
      image: "/api/placeholder/400/250"
    },
    {
      id: 5,
      title: "Optimizing Performance for Mobile Users",
      excerpt: "Essential techniques for ensuring your web applications load quickly and perform smoothly on mobile devices.",
      author: "Lisa Thompson",
      date: "December 18, 2025",
      readTime: "9 min read",
      category: "Performance",
      image: "/api/placeholder/400/250"
    },
    {
      id: 6,
      title: "Understanding Modern Authentication Systems",
      excerpt: "A comprehensive guide to implementing secure authentication in modern web applications using JWT and OAuth.",
      author: "Alex Martinez",
      date: "December 15, 2025",
      readTime: "10 min read",
      category: "Security",
      image: "/api/placeholder/400/250"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Blog</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover insights, tutorials, and stories from our team of experts
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex" aria-label="Breadcrumb">
          <Link href="/" className="text-blue-600 hover:text-blue-800 transition-colors">
            Home
          </Link>
          <span className="mx-2 text-gray-500">/</span>
          <span className="text-gray-700">Blogs</span>
        </nav>
      </div>

      {/* Blog Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <article
              key={blog.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              {/* Blog Image */}
              <div className="aspect-w-16 aspect-h-9 bg-gray-200">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Blog Content */}
              <div className="p-6">
                {/* Category Badge */}
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
                    {blog.category}
                  </span>
                  <span className="text-gray-500 text-sm">{blog.readTime}</span>
                </div>

                {/* Title */}
                <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {blog.title}
                </h2>

                {/* Excerpt */}
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {blog.excerpt}
                </p>

                {/* Author and Date */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                      {blog.author.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="ml-3 text-sm text-gray-700">{blog.author}</span>
                  </div>
                  <span className="text-sm text-gray-500">{blog.date}</span>
                </div>

                {/* Read More Button */}
                <div className="mt-4">
                  <Link
                    href={`/blogs/${blog.id}`}
                    className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors"
                  >
                    Read more
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-md hover:shadow-lg">
            Load More Articles
          </button>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="bg-blue-600 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Stay Updated</h3>
            <p className="text-blue-100 mb-6">
              Subscribe to our newsletter for the latest articles and insights
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-blue-500 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Blogs