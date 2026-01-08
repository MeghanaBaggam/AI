import { useState } from "react";
import Attachment from "../Components/Attachment";
import Stepper from "./Stepper";
import LoadingPage from "./Loading";
import "../Styles/ModuleSummary.css";

const ModuleSummary = ({ email, onPrevious, onNext }) => {
    const [openAttachment, setOpenAttachment] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerate = () => {
        setIsGenerating(true);
    };

    const handleLoadingComplete = () => {
        setIsGenerating(false);
        onNext();
    };

    if (isGenerating) {
        return <LoadingPage onLoaded={handleLoadingComplete} />;
    }

    return (
        <div className="page-wrapper">
            <Stepper step={2} />

            <div className="module1-container">
                <div className="module1-header">
                    <h2>{email.subject}</h2>

                    <div className="badges">
                        <span className="badge warning">Unprocessed</span>
                        <span className="badge success">Module 1 Complete</span>
                    </div>

                    <p className="meta">
                        From: {email.from} <br />
                        Policy: {email.policy_number} • Submission ID: 20251231_094818
                    </p>
                </div>

                <div className="module1-body">
                    <div className="module1-left">
                        <h4>Selected Documents (1)</h4>

                        <div className="selected-doc">
                            <strong>{email.subject}</strong>
                            <p>{email.from}</p>
                            <p>{email.policy_number} • 12/31/2025</p>

                            <span className="check">
                                ✔ Module 1 report generated
                            </span>

                            <button
                                className="link-btn"
                                onClick={() => setOpenAttachment(true)}
                            >
                                View Documents
                            </button>
                        </div>
                    </div>

                    <div className="module1-right">
                        <h3>Module 1 Summary Report</h3>

                        <div className="summary-box">
                            <ul>
                                <li>
                                    <b>Missing Mandatory Fields:</b> address, occupancy
                                </li>
                                <li>
                                    <b>Statement of Values (SOV)</b>
                                    <ul>
                                        <li>
                                            Missing Optional Fields: Flood Zone, Wind Zone
                                        </li>
                                    </ul>
                                </li>
                            </ul>

                            <h4>Submission Overview</h4>
                            <ul>
                                <li>
                                    <b>Insured Name:</b> Lone Star Builders, LLC
                                </li>
                                <li>
                                    <b>Address of Insured:</b>
                                    <ul>
                                        <li>
                                            61064 Commerce Dr, Austin, Travis, TX, 18834
                                        </li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="module1-footer">
                    <button className="btn secondary" onClick={onPrevious}>
                        ← Previous
                    </button>

                    <button className="btn primary" onClick={handleGenerate}>
                        Generate
                    </button>
                </div>
            </div>

            {openAttachment && (
                <Attachment
                    emailId={email.id}
                    onClose={() => setOpenAttachment(false)}
                />
            )}
        </div>
    );
};

export default ModuleSummary;