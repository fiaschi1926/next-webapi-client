import { useCounter } from "@/contexts/CounterContext";
import { useFavourites } from "@/contexts/FavouritesContext";
import { useBudget } from "../contexts/BudgetContext";

export default function Componente(props) {

	const { count, setCount } = useCounter();
	const { favourites } = useFavourites();

	const { budget, setBudget } = useBudget();

	const proprieta = props.proprieta;

	function onBtnClick() {
		setCount(count + 1);
	}

	return <div className="componente">
		<p>Questo è un componente.</p>
		<p>Dati ricevuti via props: {proprieta}</p>
		<p>Contatore: {count}</p>
		<p><button onClick={onBtnClick}>Incrementa count</button></p>
		<ul>
			{favourites.map(preferito =>
				<li>{preferito}</li>
			)}
		</ul>

		<br />

		<p>{budget ? 'È stata attivata la modalità budget' : 'Modalità budget non attiva'}</p>
		<label>
			<input
				type="checkbox"
				checked={budget}
				onChange={(e) => setBudget(e.target.checked)}
			/>
			Attiva modalità budget
		</label>

	</div >
}