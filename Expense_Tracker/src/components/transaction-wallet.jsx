import React from 'react'

const Wallet = () => {
  return (
    <div className="flex flex-col gap-5 flex-1 border border-gray-300 rounded-xl p-2">
          <div className="flex-1 border border-gray-300 rounded-lg p-5">
            <h1 className="text-3xl font-bold text-red-600">Total Expenses:</h1>

            <p className='text-red-500 font-semibold'>#500,000</p>
          </div>
          <div className="flex-1 border border-gray-300 rounded-lg p-5">
            <h1 className="text-3xl font-bold text-green-600">Balance:</h1>
            <p className='text-green-600 font-semibold'>#1,000,000,000.00</p>
          </div>
        </div>
  )
}

export default Wallet
