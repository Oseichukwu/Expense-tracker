import React from "react";

import { Trash2, SquarePen } from "lucide-react";

const ExpenseListItem = ({ description, amount }) => {
  return (
    <div>
      <div className="border border-blue-300 rounded-md w-full p-2 flex justify-between items-center">
        <div>
          <p className="font-semibold">{description}</p>
          <p className="text-sm font-medium text-red-500">{amount}</p>
        </div>

        <div className="flex gap-2">
          <SquarePen size={15} color="green" />
          <Trash2 size={15} color="red" />
        </div>
      </div>
    </div>
  );
};

export default ExpenseListItem;
