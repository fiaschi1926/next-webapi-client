import axios from "axios";
import { useEffect, useState } from "react";

const apiUrl = "https://jsonplaceholder.typicode.com";
const commentoEndpoint = "comments";
const postEndpoint = "posts";

export default function CommentiList({ id }) {

  const [commenti, setCommenti] = useState([]);
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  async function getDati() {
    try {
      setLoading(true);

      const postResponse = await axios.get(
        `${apiUrl}/${postEndpoint}/${id}`
      );

      const commentiResponse = await axios.get(
        `${apiUrl}/${postEndpoint}/${id}/${commentoEndpoint}`
      );

      setPost(postResponse.data);
      setCommenti(commentiResponse.data);

    } catch (e) {
      console.log("Errore:", e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (id) {
      getDati();
    }
  }, [id]);

  if (loading) return <p>Caricamento...</p>;

  return (
    <div className="componente">
      {post && (
        <div>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </div>
      )}

      <br />
      <h3>Commenti</h3>
      {commenti.map(commento => (
        <div key={commento.id} style={{ marginBottom: "15px" }}>
          <h4>{commento.name}</h4>
          <p>{commento.body}</p>
          <small>{commento.email}</small>
        </div>
      ))}
    </div>
  );
}