import "../Styles/EmailCard.css";

const EmailCard = ({ email, selected, onSelect, onView }) => {
    return (
        <div className="email-card" onClick={() => onView(email.id)}>

            <input
                type="radio"
                name="emailSelection"
                checked={selected}
                onClick={(e) => e.stopPropagation()}
                onChange={() => onSelect(email.id)}
            />

            <h4>{email.subject}</h4>
            <p><b>From:</b> {email.from}</p>
            <p><b>Policy:</b> {email.policy_number}</p>
            <p><b>Date:</b> {email.receivedDateTime}</p>

            <span className="badge">Unprocessed</span>

            
            <button
                className="view-doc-btn"
                onClick={(e) => {
                    e.stopPropagation();
                    onView(email.id);
                }}
            >
                View Documents
            </button>
        </div>
    );
};

export default EmailCard;
