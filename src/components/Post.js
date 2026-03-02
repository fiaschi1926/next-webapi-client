import Link from "next/link";
import { useRouter } from "next/router";

export default function Post(props) {

  const id = props.id;
  const userId = props.userId;
  const title = props.title;
  const body = props.body;

  const router = useRouter();
  const newUrl = `/posts/${id}`;



  return <div className="card">
    <h2 className="card-title">{title}
    </h2>
    <p>body</p>
    <Link href={`/posts/${id}`} className="nav-link">Vai ai dettagli</Link>
    {/* <button onClick={e => router.push(newUrl)}>Vai ai dettagli</button> */}
  </div>
}