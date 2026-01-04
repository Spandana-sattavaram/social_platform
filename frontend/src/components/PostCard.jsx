import api from "../api/axios";

export default function PostCard({ post }) {
  const handleLike = async () => {
    await api.post(`/posts/${post._id}/like`);
    window.location.reload();
  };

  return (
    <div style={{ border: "1px solid black", margin: "10px" }}>
      <p><b>{post.author.username}</b></p>
      <p>{post.content}</p>
      <button onClick={handleLike}>Like ({post.likes.length})</button>
    </div>
  );
}
