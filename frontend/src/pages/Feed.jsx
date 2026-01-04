import { useEffect, useState } from "react";
import api from "../api/axios";
import PostCard from "../components/PostCard";

export default function Feed() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    api.get("/posts/feed")
      .then(res => setPosts(res.data.posts))
      .catch(() => alert("Failed to load feed"));
  }, []);

  return (
    <div>
      <h2>Feed</h2>
      {posts.map(post => (
        <PostCard key={post._id} post={post} />
      ))}
    </div>
  );
}
