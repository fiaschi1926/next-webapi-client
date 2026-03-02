import { createContext, useContext, useState } from "react";

const BudgetContext = createContext({});

//Componente di Provider per wrappare in _app.js e condividere con tutti i componenti
function BudgetProvider({ children }) {

	const [budget, setBudget] = useState(false);
	const datiDaCondividere = { budget, setBudget };
	return <BudgetContext.Provider value={datiDaCondividere}>
		{children}
	</BudgetContext.Provider>
}

//Custom Hook da importare per consumare i dati
function useBudget() {
	return useContext(BudgetContext);
}

export { BudgetProvider, useBudget };
