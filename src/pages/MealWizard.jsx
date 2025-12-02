import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import StepProgress from "../components/StepProgress";
import MealCard from "../components/MealCard";

const steps = [
  { id: "plan", label: "Subscription plan" },
  { id: "meal", label: "Select meals" },
  { id: "schedule", label: "Assign days" },
  { id: "review", label: "Review & confirm" }
];

// Subscription options: meals per week
const subscriptionPlans = [
  { id: 2, label: "2 meals / week" },
  { id: 3, label: "3 meals / week" },
  { id: 4, label: "4 meals / week" },
  { id: 5, label: "5 meals / week" },
  { id: 6, label: "6 meals / week" }
];

// Real LunaLunch menu (hot + cold)
const meals = [
  // HOT OPTIONS
  {
    id: "midnight-fiesta",
    name: "Midnight Fiesta Bowl",
    tag: "Hot · High protein",
    description:
      "Taco-seasoned lean ground beef, brown rice, roasted peppers, corn, black beans, and salsa.",
    calories: 650,
    protein: 35
  },
  {
    id: "med-shrimp",
    name: "Mediterranean Shrimp Bowl",
    tag: "Hot · Protein + fibre",
    description:
      "Shrimp, herbed quinoa, roasted vegetables, olives, and lemon-garlic yogurt sauce.",
    calories: 620,
    protein: 32
  },
  {
    id: "cilantro-lime",
    name: "Cilantro-Lime Sunrise Bowl",
    tag: "Hot · Plant-based",
    description:
      "Roasted sweet potato, charred corn, black beans, avocado crema, pickled red onion, and brown rice.",
    calories: 590,
    protein: 20
  },
  {
    id: "aloo-roti",
    name: "Golden Aloo & Roti",
    tag: "Hot · Indian-inspired comfort",
    description:
      "Spiced cauliflower and potatoes with turmeric and coriander, served with warm whole-wheat roti.",
    calories: 610,
    protein: 18
  },
  {
    id: "noodle-express",
    name: "Overnight Noodle Express",
    tag: "Hot · Asian-inspired",
    description:
      "Stir-fried noodles with bok choy, shredded cabbage, carrots, and soy-garlic sauce.",
    calories: 640,
    protein: 22
  },

  // COLD OPTIONS
  {
    id: "buffalo-break",
    name: "Buffalo Break Wrap",
    tag: "Cold · High protein",
    description:
      "Shredded chicken, Greek yogurt buffalo sauce, celery and carrot slaw in a whole-wheat wrap.",
    calories: 560,
    protein: 32
  },
  {
    id: "deli-wrap",
    name: "The Deli Wrap",
    tag: "Cold · Classic",
    description:
      "Turkey or deli protein, lettuce, tomato, cheese, and mustard in a whole-wheat tortilla.",
    calories: 540,
    protein: 28
  },
  {
    id: "zen-garden",
    name: "Zen Garden Veggie Roll",
    tag: "Cold · Vegetarian",
    description:
      "Fresh veggies, hummus, and greens wrapped in a whole-wheat tortilla.",
    calories: 480,
    protein: 16
  },
  {
    id: "metro-salad",
    name: "Metro Power Salad",
    tag: "Cold · Protein + greens",
    description:
      "Leafy greens, roasted chickpeas, grains, seeds, and a light vinaigrette.",
    calories: 520,
    protein: 20
  },
  {
    id: "crunch-booster",
    name: "Crunch Booster",
    tag: "Cold · Energy boost",
    description:
      "Yogurt, granola, nuts, and fruit in a ready-to-eat bowl.",
    calories: 500,
    protein: 18
  }
];

// Days of week for assignment
const daysOfWeek = [
  { id: "mon", label: "Monday" },
  { id: "tue", label: "Tuesday" },
  { id: "wed", label: "Wednesday" },
  { id: "thu", label: "Thursday" },
  { id: "fri", label: "Friday" },
  { id: "sat", label: "Saturday" },
  { id: "sun", label: "Sunday" }
];

function MealWizard() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState(subscriptionPlans[1]); // default: 3 meals/week
  const [selectedMeals, setSelectedMeals] = useState([meals[0]]);
  // { mon: "midnight-fiesta", ... }
  const [dayAssignments, setDayAssignments] = useState({});

  const isLastStep = currentStepIndex === steps.length - 1;
  const isSuccess = currentStepIndex >= steps.length;

  const maxMeals = selectedPlan.id;

  // If user drops plan size below current selected meals, trim the list
  useEffect(() => {
    setSelectedMeals((prev) =>
      prev.length > maxMeals ? prev.slice(0, maxMeals) : prev
    );
  }, [maxMeals]);

  // If selected meals change (or get trimmed), clean up any day assignments
  // that reference meals which are no longer in selectedMeals.
  useEffect(() => {
    setDayAssignments((prev) => {
      const selectedIds = new Set(selectedMeals.map((m) => m.id));
      const updated = {};
      for (const [day, mealId] of Object.entries(prev)) {
        if (selectedIds.has(mealId)) {
          updated[day] = mealId;
        }
      }
      return updated;
    });
  }, [selectedMeals]);

  function goNext() {
    setCurrentStepIndex((prev) => prev + 1);
  }

  function goBack() {
    if (currentStepIndex === 0) return;
    setCurrentStepIndex((prev) => prev - 1);
  }

  function toggleMeal(meal) {
    setSelectedMeals((prev) => {
      const exists = prev.some((m) => m.id === meal.id);
      if (exists) {
        // Unselect
        return prev.filter((m) => m.id !== meal.id);
      }
      // If already at max, do nothing
      if (prev.length >= maxMeals) {
        return prev;
      }
      return [...prev, meal];
    });
  }

  function handleDayAssignment(dayId, mealId) {
    setDayAssignments((prev) => {
      // If user chooses "No LunaLunch meal" → remove assignment
      if (!mealId) {
        const updated = { ...prev };
        delete updated[dayId];
        return updated;
      }

      // If this day already had a meal, just switch which meal — doesn't change count
      if (prev[dayId]) {
        return { ...prev, [dayId]: mealId };
      }

      // Count how many days currently have *any* LunaLunch meal assigned
      const assignedCount = Object.keys(prev).length;

      // If we've already assigned as many days as the subscription allows, block new ones
      if (assignedCount >= maxMeals) {
        return prev; // no change
      }

      // Otherwise, add this new day assignment
      return { ...prev, [dayId]: mealId };
    });
  }

  function getMealNameById(id) {
    const meal = meals.find((m) => m.id === id);
    return meal ? meal.name : "";
  }

  if (isSuccess) {
    return (
      <div className="page wizard-page">
        <div className="wizard-card">
          <h1>You're all set 🌙</h1>
          <p className="wizard-subtitle">
            This is a demo confirmation screen. In a real app, you’d see your
            active subscription and options to adjust meals and days for future weeks.
          </p>
          <div className="summary-card">
            <h2>Subscription preview</h2>
            <p>
              <strong>Plan:</strong> {selectedPlan.label}
            </p>
            <p>
              <strong>Meals in rotation:</strong>{" "}
              {selectedMeals.map((m) => m.name).join(", ")}
            </p>
            <h3>Weekly schedule</h3>
            <ul>
              {daysOfWeek.map((day) => {
                const assignedId = dayAssignments[day.id];
                return (
                  <li key={day.id}>
                    <strong>{day.label}:</strong>{" "}
                    {assignedId ? getMealNameById(assignedId) : "No LunaLunch meal"}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="wizard-actions">
            <Link to="/" className="secondary-button">
              Back to landing page
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const currentStep = steps[currentStepIndex];
  const assignedCount = Object.keys(dayAssignments).length;
  const limitReached = assignedCount >= maxMeals;

  return (
    <div className="page wizard-page">
      <div className="wizard-card">
        <StepProgress steps={steps} currentStepIndex={currentStepIndex} />

        {/* STEP 1 – SUBSCRIPTION PLAN */}
        {currentStep.id === "plan" && (
          <div className="wizard-section">
            <h1>Choose your subscription plan</h1>
            <p className="wizard-subtitle">
              Select how many LunaLunch meals you’d like per week for your night
              shifts this month.
            </p>
            <div className="chip-row">
              {subscriptionPlans.map((plan) => (
                <button
                  key={plan.id}
                  type="button"
                  className={
                    plan.id === selectedPlan.id ? "chip selected" : "chip"
                  }
                  onClick={() => setSelectedPlan(plan)}
                >
                  {plan.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2 – SELECT MEALS */}
        {currentStep.id === "meal" && (
          <div className="wizard-section">
            <h1>Select your meals</h1>
            <p className="wizard-subtitle">
              Choose up to {maxMeals} meals to rotate through your night shifts.
              In the full product, these would be mapped to specific workdays.
            </p>
            <div className="meal-grid">
              {meals.map((meal) => {
                const isSelected = selectedMeals.some(
                  (m) => m.id === meal.id
                );
                return (
                  <MealCard
                    key={meal.id}
                    meal={meal}
                    selected={isSelected}
                    onSelect={toggleMeal}
                  />
                );
              })}
            </div>
            <p className="wizard-helper-text">
              Selected: {selectedMeals.length} / {maxMeals}
            </p>
          </div>
        )}

        {/* STEP 3 – ASSIGN DAYS */}
        {currentStep.id === "schedule" && (
          <div className="wizard-section">
            <h1>Assign meals to days</h1>
            <p className="wizard-subtitle">
              Map your selected meals onto specific days. You can only assign
              meals to up to {maxMeals} days per week, based on your plan.
            </p>
            <div className="day-assignment-list">
              {daysOfWeek.map((day) => (
                <div key={day.id} className="day-assignment-row">
                  <span className="day-label">{day.label}</span>
                  <select
                    className="day-select"
                    value={dayAssignments[day.id] || ""}
                    onChange={(e) =>
                      handleDayAssignment(day.id, e.target.value || "")
                    }
                    // If this day is currently empty and the limit is already reached,
                    // prevent assigning a new meal to it.
                    disabled={!dayAssignments[day.id] && limitReached}
                  >
                    <option value="">No LunaLunch meal</option>
                    {selectedMeals.map((meal) => (
                      <option key={meal.id} value={meal.id}>
                        {meal.name}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
            <p className="wizard-helper-text">
              Days with LunaLunch meals: {assignedCount} / {maxMeals}
            </p>
          </div>
        )}

        {/* STEP 4 – REVIEW */}
        {currentStep.id === "review" && (
          <div className="wizard-section">
            <h1>Review your subscription preview</h1>
            <p className="wizard-subtitle">
              This is a conceptual example of how a weekly night-shift
              subscription could look for one staff member.
            </p>
            <div className="summary-card">
              <p>
                <strong>Plan:</strong> {selectedPlan.label}
              </p>
              <p>
                <strong>Meals in rotation:</strong>
              </p>
              <ul>
                {selectedMeals.map((meal) => (
                  <li key={meal.id}>
                    {meal.name}{" "}
                    <span className="meal-tag">({meal.tag})</span>
                  </li>
                ))}
              </ul>
              <h3>Weekly schedule</h3>
              <ul>
                {daysOfWeek.map((day) => {
                  const assignedId = dayAssignments[day.id];
                  return (
                    <li key={day.id}>
                      <strong>{day.label}:</strong>{" "}
                      {assignedId ? getMealNameById(assignedId) : "No LunaLunch meal"}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}

        <div className="wizard-nav">
          <button
            type="button"
            className="secondary-button"
            disabled={currentStepIndex === 0}
            onClick={goBack}
          >
            Back
          </button>
          <button type="button" className="primary-button" onClick={goNext}>
            {isLastStep ? "Confirm demo subscription" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MealWizard;
