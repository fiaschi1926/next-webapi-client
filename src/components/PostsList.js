import axios from "axios";
import { useEffect, useState } from "react";
import Post from "./Post";

const apiUrl = "https://jsonplaceholder.typicode.com";
const postEndpoint = "posts";

export default function PostsList() {

  const [posts, setPosts] = useState([]);

  function getDati() {
    axios.get(`${apiUrl}/${postEndpoint}`).then(r => {

      const results = r.data;

      setPosts(results);

      console.log("Risposta", results);
    }).catch(e => {
      console.log("Errore", e.message)
    });
  }

  useEffect(getDati, []);


  return <div className="componente">
    {posts.map(post =>
      <Post key={post.id} userId={post.userId} title={post.title} id={post.id} body={post.body} />
    )}

  </div>
}