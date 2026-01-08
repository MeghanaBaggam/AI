
export const fetchEmails = () => {
  return Promise.resolve({
    unprocessed_emails: [
      {
        id: "AAMk-001",
        from: "broker@example.com",
        policy_number: "SUBM-2025-0007",
        subject: "Loan Star builders commercial Property Insurance",
        receivedDateTime: "2025-12-31"
      },
      {
        id: "AAMk-002",
        from: "broker2@example.com",
        policy_number: "SUBM-2025-0010",
        subject: "E.C. Phillips & Son Inc commercial",
        receivedDateTime: "2025-12-31"
      }
    ],
    processed_emails: []
  });
};

export const getEmailDetails = (id) => {
  return Promise.resolve({
    id,
    attachments: {
      "acord.pdf": "mock-pdf-data",
      "loss_runs.xlsx": "mock-excel-data",
      "broker_cover_letter.xlsx": "mock-excel-data",
      "sov.xlsx": "mock-excel-data"
    }
  });
};
