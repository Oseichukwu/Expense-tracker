import ExpenseListItem from "./components/expense-list";
import AddTransactionForm from "./components/transaction-form";
import Wallet from "./components/transaction-wallet";

function App() {
  return (
    <div className="min-h-screen bg-blue-950 flex flex-col items-center p-6">
      <h1 className="text-2xl font-bold mt-6 mb-6 text-gray-100">
        Expense Tracker
      </h1>
      <div className="grid grid-cols-2 gap-10 bg-white p-6 rounded-lg shadow-md w-full max-w-3xl">
        <AddTransactionForm />
        <Wallet />
      </div>

      <h1 className="text-2xl font-bold mt-6 mb-6 text-gray-100">
        Transactions
      </h1>

      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-3xl">
        <div className="space-y-6 ">
          <div className="space-y-2">
            <ExpenseListItem
              description="Bought MTN Airtime text"
              amount="#1,500.00"
            />
            <ExpenseListItem
              description="Flight ticket for Daniella"
              amount="#485,000.00"
            />
            <ExpenseListItem
              description="Elictricity bill"
              amount="#3,000.00"
            />
            <ExpenseListItem
              description="Trip to The Great Wall of China"
              amount="#4,850,000.00"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
