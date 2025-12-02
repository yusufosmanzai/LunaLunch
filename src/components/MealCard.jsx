import React from "react";

function MealCard({ meal, selected, onSelect }) {
  return (
    <button
      type="button"
      className={selected ? "meal-card selected" : "meal-card"}
      onClick={() => onSelect(meal)}
    >
      <div className="meal-title-row">
        <h3 className="meal-name">{meal.name}</h3>
        <span className="meal-tag">{meal.tag}</span>
      </div>
      <p className="meal-description">{meal.description}</p>
      <p className="meal-meta">
        <span>{meal.calories} kcal</span> · <span>{meal.protein}g protein</span>
      </p>
    </button>
  );
}

export default MealCard;