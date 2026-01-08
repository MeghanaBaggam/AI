import { useState } from "react";
import FinalReviewTabs from "./FinalReviewTabs";
import Attachment from "./Attachment";
import "../Styles/FinalReview.css";

const FinalReview = ({ email, onPrevious }) => {
    const [activeTab, setActiveTab] = useState("main");
    const [openAttachment, setOpenAttachment] = useState(false);

    return (
        <div className="final-review-container">
            <div className="final-review-header">
                <h2>Final Review</h2>
            </div>

            <div className="final-review-body">
                <div className="final-left">
                    <h4>Documents with Reports (1)</h4>

                    <div className="doc-card active">
                        <strong>{email.subject}</strong>
                        <p>{email.from}</p>
                        <p>{email.policy_number} • 12/31/2025</p>

                        <p className="success">✔ 4 reports available</p>
                        <p className="success">✔ Compliance data available</p>
                    </div>
                </div>

                <div className="final-right">
                    <FinalReviewTabs
                        activeTab={activeTab}
                        onChange={setActiveTab}
                        onAttachment={() => setOpenAttachment(true)}
                    />

                    <div className="final-content">
                        {activeTab === "main" && (
                            <>
                                <h3>Main Summary Report</h3>
                                <p className="muted">
                                    Comprehensive risk assessment report
                                </p>

                                <h4>Commercial Property Insurance Summary Report</h4>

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
                            </>
                        )}

                        {activeTab === "osha" && (
                            <>
                                <h3>OSHA Violations Report</h3>
                                <p>
                                    Establishment Name: <b>Lone Star Builders, LLC</b>
                                </p>
                                <p>Total Violation Activities: 1</p>
                                <p>Date Range: 01/01/2021 – 12/31/2025</p>
                            </>
                        )}

                        {activeTab === "noaa" && (
                            <>
                                <h3>NOAA Storm Events Report</h3>
                                <p>Location: Texas, Travis, Austin</p>
                                <p>Total Events Count: 50</p>

                                <p>
                                    Hail (29) | Thunderstorm Wind (12) | Flash Flood (9)
                                </p>
                            </>
                        )}
                    </div>
                </div>
            </div>

            <div className="final-review-footer">
                <button className="btn secondary" onClick={onPrevious}>
                    ← Previous
                </button>

                <button className="btn primary">
                    Submit Review
                </button>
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

export default FinalReview;