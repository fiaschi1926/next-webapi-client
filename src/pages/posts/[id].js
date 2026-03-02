import axios from "axios";
import Head from "next/head";
import { useRouter } from "next/router";

import Header from "@/components/Header";
import CommentiList from "../../components/CommentiList";

export default function CharactersPage() {

	const router = useRouter();

	const apiUrl = "https://jsonplaceholder.typicode.com";
	const postEndpoint = "posts";

	const { id } = router.query;

	if (!router.isReady) return <div>Loading...</div>;

	async function deletePost() {
		try {

			const response = await axios.delete(
				`${apiUrl}/${postEndpoint}/${id}`
			);

			alert("Post eliminato con successo!");

			router.push("/posts");

		} catch (e) {
			console.log("Errore:", e.message);
		}
	}

	return (
		<>
			<Head>
				<title>Dettaglio Post</title>
			</Head>

			<Header />

			<h2>Pagina dettagli {id}</h2>

			<button
				onClick={deletePost}
				style={{
					background: "red",
					color: "white",
					padding: "10px 15px",
					border: "none",
					cursor: "pointer",
					marginBottom: "20px"
				}}
			>
				Elimina Post
			</button>

			<CommentiList id={id} />

		</>
	);
}