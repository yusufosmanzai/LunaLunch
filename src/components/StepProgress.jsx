import React from "react";

function StepProgress({ steps, currentStepIndex }) {
  return (
    <div className="step-progress">
      {steps.map((step, index) => {
        const isActive = index === currentStepIndex;
        const isCompleted = index < currentStepIndex;

        return (
          <div key={step.id} className="step-item">
            <div
              className={
                isCompleted
                  ? "step-circle completed"
                  : isActive
                  ? "step-circle active"
                  : "step-circle"
              }
            >
              {index + 1}
            </div>
            <div className="step-label">{step.label}</div>
            {index !== steps.length - 1 && <div className="step-line" />}
          </div>
        );
      })}
    </div>
  );
}

export default StepProgress;