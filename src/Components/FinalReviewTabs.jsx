import "../Styles/FinalReview.css";

const FinalReviewTabs = ({ activeTab, onChange, onAttachment }) => {
    return (
        <div className="tabs">
            <button
                className={activeTab === "main" ? "tab active" : "tab"}
                onClick={() => onChange("main")}
            >
                Main
            </button>

            <button
                className={activeTab === "osha" ? "tab active" : "tab"}
                onClick={() => onChange("osha")}
            >
                OSHA
            </button>

            <button
                className={activeTab === "noaa" ? "tab active" : "tab"}
                onClick={() => onChange("noaa")}
            >
                NOAA
            </button>

            <button className="tab" onClick={onAttachment}>
                Attachment
            </button>
        </div>
    );
};

export default FinalReviewTabs;
