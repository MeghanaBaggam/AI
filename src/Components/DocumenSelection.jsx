import { useEffect, useState } from "react";
import { fetchEmails } from "../mock/api";
import EmailCard from "../Components/EmailCard";
import Attachment from "../Components/Attachment";
import Stepper from "../Components/Stepper";
import Module1Summary from "../Components/ModuleSummary";
import FinalReview from "../Components/FinalReview";
import LoadingPage from "./Loading";
import "../Styles/DocumentSelection.css";

const DocumentSelection = () => {
    const [step, setStep] = useState(1);
    const [emails, setEmails] = useState([]);
    const [processedEmails] = useState([]);
    const [selectedEmail, setSelectedEmail] = useState(null);
    const [openEmailId, setOpenEmailId] = useState(null);
    const [isGenerating, setIsGenerating] = useState(false);

    useEffect(() => {
        fetchEmails().then((res) => {
            setEmails(res.unprocessed_emails);
        });
    }, []);

    const handleGenerate = () => {
        setIsGenerating(true);
    };

    const handleLoadingComplete = () => {
        setIsGenerating(false);
        setStep(2);
    };

    if (isGenerating) {
        return <LoadingPage onLoaded={handleLoadingComplete} />;
    }
    if (step === 2) {
        return (
            <Module1Summary
                email={selectedEmail}
                onPrevious={() => setStep(1)}
                onNext={() => setStep(3)}
            />
        );
    }
    if (step === 3) {
        return (
            <div className="page-wrapper">
                <Stepper step={3} />
                <FinalReview
                    email={selectedEmail}
                    onPrevious={() => setStep(2)}
                />
            </div>
        );
    }
    return (
        <div className="page-container">
            <Stepper step={1} />

            <div className="content-layout">
                <div className="section-header">
                    <h2>Unprocessed Mails</h2>
                    <span className="email-count">{emails.length} items</span>
                </div>

                <div className="email-grid">
                    {emails.map((email) => (
                        <EmailCard
                            key={email.id}
                            email={email}
                            selected={selectedEmail?.id === email.id}
                            onSelect={() => setSelectedEmail(email)}
                            onView={setOpenEmailId}
                        />
                    ))}
                </div>
                <div className="section-header processed-section">
                    <h2>Processed Mails</h2>
                    <span className="email-count">{processedEmails.length} items</span>
                </div>

                <div className="processed-area">
                    {processedEmails.length === 0 ? (
                        <div className="empty-state">
                            <p>No processed emails yet</p>
                        </div>
                    ) : (
                        <div className="email-grid">
                            {processedEmails.map((email) => (
                                <EmailCard
                                    key={email.id}
                                    email={email}
                                    selected={false}
                                    onSelect={() => { }}
                                    onView={setOpenEmailId}
                                />
                            ))}
                        </div>
                    )}
                </div>

                <div className="button-container">
                    <button
                        className="generate-btn"
                        disabled={!selectedEmail}
                        onClick={handleGenerate}
                    >
                        Generate
                    </button>
                </div>
            </div>

            {openEmailId && (
                <Attachment
                    emailId={openEmailId}
                    onClose={() => setOpenEmailId(null)}
                />
            )}
        </div>
    );
};

export default DocumentSelection;