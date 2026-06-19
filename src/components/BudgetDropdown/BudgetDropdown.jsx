import React, { useState } from "react";
import { Button } from "react-bootstrap";
import CustomDropdown from "../CustomDropdown/CustomDropdown";

function BudgetDropdown() {
  const [budgets, setBudgets] = useState([
    "₹1000 - ₹3000",
    "₹3000 - ₹5000",
    "₹5000 - ₹8000",
    "₹8000+",
  ]);

  const selectedBudget = (value) => {
    console.log("Budget:", value);
  };

  const handleAddBudget = () => {
    const newBudget = prompt("Enter new budget range (e.g., ₹10000 - ₹15000):");
    if (newBudget && newBudget.trim() !== "") {
      setBudgets([...budgets, newBudget]);
    }
  };

  return (
    <div className="item-search bd-none">
      <div className="d-flex flex-column">
        {/* Dropdown */}
        <CustomDropdown label="Budget" onSelect={selectedBudget} options={budgets} />

        {/* Add Button placed neatly below dropdown */}
        <Button
          variant="link"
          size="sm"
          className="p-0 mt-1 text-primary text-start"
          onClick={handleAddBudget}
        >
          + Add Budget
        </Button>
      </div>
    </div>
  );
}

export default BudgetDropdown;