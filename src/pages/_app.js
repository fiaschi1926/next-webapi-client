import "@/styles/globals.css";
import { BudgetProvider } from "../contexts/BudgetContext";
import { CounterProvider } from "../contexts/CounterContext";
import { FavouritesProvider } from "../contexts/FavouritesContext";


export default function App({ Component, pageProps }) {
	return (
		<BudgetProvider>
			<FavouritesProvider>
				<CounterProvider>
					<Component {...pageProps} />
				</CounterProvider>
			</FavouritesProvider>
		</BudgetProvider>
	);
}
