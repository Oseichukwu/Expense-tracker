const AddTransactionForm = () => {
  return (
    <div className="w-full">
      <h2 className="text-lg font-bold mb-4 text-center">Add Your Transactions</h2>

      <form className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Description"
          className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
        />

        <input
          type="number"
          placeholder="Amount"
          className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
        />

        <button
          type="button"
          className="bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-md transition"
        >
          Add Transaction
        </button>
      </form>
    </div>
  )
}

export default AddTransactionForm
