import React, { useState } from "react";

interface Blog {
  id: number;
  title: string;
  author: string;
  date: string;
  image: string;
  description: string;
  category: string;
}

const blogs: Blog[] = [
  {
    id: 1,
    title: "The Future of Web Development in 2025",
    author: "Aman Verma",
    date: "Sep 28, 2025",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    description:
      "Web development is evolving faster than ever — from AI-driven tools to advanced frameworks. Discover the key trends shaping the web in 2025 and how developers can stay ahead.",
    category: "Web Development",
  },
  {
    id: 2,
    title: "Mastering Tailwind CSS for Beautiful UI",
    author: "Sara Khan",
    date: "Sep 20, 2025",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    description:
      "Tailwind CSS makes it easy to create stunning, responsive UIs with minimal effort. Learn how to master its utility-first approach and design faster than ever.",
    category: "Design",
  },
  {
    id: 3,
    title: "Why TypeScript is a Game Changer for React Developers",
    author: "Rohit Mehta",
    date: "Sep 10, 2025",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
    description:
      "TypeScript adds safety and confidence to React projects. Here's why more developers are switching and how it can improve your code quality.",
    category: "Programming",
  },
  {
    id: 4,
    title: "Building Scalable Apps with Next.js 15",
    author: "Priya Nair",
    date: "Sep 5, 2025",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80",
    description:
      "Next.js 15 takes scalability to the next level. Explore its new features for performance and server-side rendering efficiency.",
    category: "Frontend",
  },
  {
    id: 5,
    title: "UX Design Trends Dominating 2025",
    author: "Ankit Sharma",
    date: "Aug 28, 2025",
    image:
      "https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=1200&q=80",
    description:
      "From microinteractions to AI-powered personalization — discover the hottest UX design trends defining 2025.",
    category: "UX Design",
  },
  {
    id: 6,
    title: "AI in Software Engineering — Beyond Automation",
    author: "Neha Patel",
    date: "Aug 12, 2025",
    image:
      "https://images.unsplash.com/photo-1526378722431-3bdc7b1cbfbb?auto=format&fit=crop&w=1200&q=80",
    description:
      "AI isn’t just automating tasks — it’s reshaping how software is written, tested, and optimized. Here’s what developers should know.",
    category: "AI & Tech",
  },
];

const BlogPage: React.FC = () => {
  const [search, setSearch] = useState("");
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const blogsPerPage = 3;
  const categories = ["All", "Web Development", "Design", "Programming", "Frontend", "UX Design", "AI & Tech"];

  // Filter and pagination logic
  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      blog.title.toLowerCase().includes(search.toLowerCase()) ||
      blog.category.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || blog.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);
  const startIndex = (currentPage - 1) * blogsPerPage;
  const currentBlogs = filteredBlogs.slice(startIndex, startIndex + blogsPerPage);

  const openModal = (blog: Blog) => setSelectedBlog(blog);
  const closeModal = () => setSelectedBlog(null);

  const nextPage = () => currentPage < totalPages && setCurrentPage(currentPage + 1);
  const prevPage = () => currentPage > 1 && setCurrentPage(currentPage - 1);

  return (
    <>
      <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
        {/* 🔶 Hero Section */}
        <section className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white py-20 px-6 text-center shadow-md">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 drop-shadow">
            Explore Creative Blogs ✨
          </h1>
          <p className="text-base sm:text-lg text-orange-100 max-w-2xl mx-auto">
            Discover the latest insights on design, development, and innovation from bright minds around the world.
          </p>
        </section>

        {/* 🔶 Search Bar */}
        <div className="max-w-6xl mx-auto px-6 -mt-8 relative z-10">
          <div className="bg-white shadow-lg rounded-full flex flex-col sm:flex-row items-stretch sm:items-center gap-2 px-4 sm:px-6 py-3 border border-orange-100">
            <input
              type="text"
              placeholder="Search blogs by title or category..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="flex-grow outline-none text-gray-700 placeholder-gray-400 p-2 rounded-full"
            />
            <button className="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition w-full sm:w-auto">
              Search
            </button>
          </div>
        </div>

        {/* 🔶 Category Filter */}
        <div className="max-w-6xl mx-auto px-6 mt-10 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setCurrentPage(1);
              }}
              className={`px-5 py-2 rounded-full text-sm font-medium border transition ${
                selectedCategory === cat
                  ? "bg-orange-500 text-white border-orange-500"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-orange-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 🔶 Blog Cards */}
        <section className="max-w-6xl mx-auto py-16 px-6 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {currentBlogs.length > 0 ? (
            currentBlogs.map((blog) => (
              <div
                key={blog.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 duration-300 border border-orange-100"
              >
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-56 object-cover rounded-t-2xl"
                />
                <div className="p-6">
                  <span className="inline-block text-xs bg-orange-100 text-orange-600 px-3 py-1 rounded-full mb-3">
                    {blog.category}
                  </span>
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 hover:text-orange-600 transition">
                    {blog.title}
                  </h2>
                  <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                    {blog.description}
                  </p>
                  <div className="flex items-center justify-between text-xs sm:text-sm text-gray-500">
                    <span>👤 {blog.author}</span>
                    <span>📅 {blog.date}</span>
                  </div>
                  <button
                    onClick={() => openModal(blog)}
                    className="mt-5 w-full px-5 py-2 bg-orange-500 text-white text-sm rounded-full hover:bg-orange-600 transition"
                  >
                    Read More →
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 col-span-full">
              No blogs found 😕
            </p>
          )}
        </section>

        {/* 🔶 Pagination */}
        {filteredBlogs.length > blogsPerPage && (
          <div className="flex justify-center space-x-3 mb-16">
            <button
              onClick={prevPage}
              disabled={currentPage === 1}
              className={`px-4 py-2 border rounded-lg transition ${
                currentPage === 1
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-white border-orange-200 hover:bg-orange-50"
              }`}
            >
              ← Previous
            </button>

            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-4 py-2 rounded-lg transition ${
                  currentPage === i + 1
                    ? "bg-orange-500 text-white"
                    : "bg-white border border-orange-200 hover:bg-orange-50"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={nextPage}
              disabled={currentPage === totalPages}
              className={`px-4 py-2 border rounded-lg transition ${
                currentPage === totalPages
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-white border-orange-200 hover:bg-orange-50"
              }`}
            >
              Next →
            </button>
          </div>
        )}

        {/* 🔶 Footer */}
        <footer className="bg-orange-50 py-8 text-center text-gray-600 text-sm border-t border-orange-100">
          © 2025 <span className="font-semibold text-orange-600">MyBlog</span>. All Rights Reserved.
        </footer>
      </div>

      {/* 🔶 Blog Modal */}
      {selectedBlog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <img
              src={selectedBlog.image}
              alt={selectedBlog.title}
              className="w-full h-64 object-cover rounded-t-2xl"
            />
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="inline-block text-xs bg-orange-100 text-orange-600 px-3 py-1 rounded-full">
                  {selectedBlog.category}
                </span>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-700 text-2xl leading-none"
                >
                  ✕
                </button>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {selectedBlog.title}
              </h2>
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                <span>👤 {selectedBlog.author}</span>
                <span>📅 {selectedBlog.date}</span>
              </div>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                {selectedBlog.description.repeat(3)}
              </p>
              <div className="mt-6 flex justify-end">
                <button
                  onClick={closeModal}
                  className="px-5 py-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BlogPage;
