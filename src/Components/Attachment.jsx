import { useEffect, useState } from "react";
import { getEmailDetails } from "../mock/api";
import "../Styles/Attachment.css";

const Attachment = ({ emailId, onClose }) => {
    const [attachments, setAttachments] = useState({});
    const [activeFile, setActiveFile] = useState(null);

    useEffect(() => {
        if (!emailId) return;

        getEmailDetails(emailId).then((res) => {
            setAttachments(res.attachments);
            setActiveFile(Object.keys(res.attachments)[0]);
        });
    }, [emailId]);

    return (
        <div className="attachment-overlay">
            <div className="attachment-modal">

                <div className="attachment-header">
                    <div>
                        <h3>Loan Star builders commercial Property Insurance</h3>
                        <p>
                            From: broker@example.com • Policy: SUBM-2025-0007 • Status:
                            <span className="status"> Unprocessed</span>
                        </p>
                    </div>

                    <button className="close-btn" onClick={onClose}>✕</button>
                </div>
                <div className="attachment-body">

                    <div className="attachment-left">
                        <h4>Documents ({Object.keys(attachments).length})</h4>

                        {Object.keys(attachments).map((file) => (
                            <div
                                key={file}
                                className={`doc-item ${file === activeFile ? "active" : ""}`}
                                onClick={() => setActiveFile(file)}
                            >
                                <span className="doc-name">{file}</span>
                                <span className="doc-status">Available</span>
                            </div>
                        ))}
                    </div>

                 
                    <div className="attachment-right">
                        <div className="preview-header">
                            <strong>{activeFile}</strong>
                            <span className="data-loaded">Data loaded</span>
                        </div>

                        <div className="preview-box">
                            <p>Excel / PDF Preview Area (mock)</p>
                        </div>
                    </div>
                </div>

                <div className="attachment-footer">
                    <button className="download-btn">Download</button>
                </div>

            </div>
        </div>
    );
};

export default Attachment;
