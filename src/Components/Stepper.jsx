import "../Styles/Stepper.css";

const steps = [
    { id: 1, label: "Document Selection" },
    { id: 2, label: "Summary Report" },
    { id: 3, label: "Final Review" }
];

const Stepper = ({ step }) => {
    return (
        <div className="stepper-wrapper">
            {steps.map((s, index) => {
                const isActive = step === s.id;
                const isCompleted = step > s.id;

                return (
                    <div className="step-item" key={s.id}>
                        {index !== 0 && (
                            <div
                                className={`step-line ${isCompleted ? "completed" : ""
                                    }`}
                            />
                        )}

                        <div
                            className={`step-circle ${isActive ? "active" : ""
                                } ${isCompleted ? "completed" : ""}`}
                        >
                            {isCompleted ? "✓" : s.id}
                        </div>

                        <div
                            className={`step-label ${isActive ? "active" : ""
                                }`}
                        >
                            {s.label}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default Stepper;
