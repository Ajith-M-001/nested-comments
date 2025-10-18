import { Link } from "react-router";
import { getPosts } from "../services/posts";
import { useAsync } from "../hooks/useAsync";

const PostLists = () => {
  const { loading, error, value: posts } = useAsync(getPosts);

  if (loading) return <p>Loading posts...</p>;
  if (error)
    return <p className="text-red-500">Error: {error.message || error}</p>;
  if (!posts || posts.length === 0) return <p>No posts found.</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
      {posts.map((post) => (
        <Link
          key={post.id}
          to={`/posts/${post.id}`}
          className="block p-4 bg-white rounded-lg shadow hover:shadow-lg transition-transform transform hover:scale-105"
        >
          <h2 className="text-lg font-semibold mb-2">{post.title}</h2>
        </Link>
      ))}
    </div>
  );
};

export default PostLists;
