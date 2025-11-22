import React from 'react';

const DisplayTable = ({ accounts, onDelete }) => {
    // Helper to format date to DD-MM-YYYY
    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return `${String(date.getDate()).padStart(2, '0')}-${String(date.getMonth() + 1).padStart(2, '0')}-${date.getFullYear()}`;
    };

    return (
        <div className="display-table-container">
            <div className="table-header">
                <div className="sl-col">SL No</div>
                <div className="title-col">DEPOSITOR'S CARD REGISTER</div>
            </div>

            <table className="rd-table">
                <thead>
                    <tr>
                        <th className="sl-header"></th> {/* Empty for SL No column under header */}
                        <th>Name & Address</th>
                        <th>Date of A/C open</th>
                        <th>RD No:</th>
                        <th>Amount</th>
                        <th>Investors card number</th>
                        <th>Signature of agent</th>
                        <th>Remarks</th>
                    </tr>
                </thead>
                <tbody>
                    {accounts.map((account, index) => (
                        <tr key={account.id || index} className="account-row">
                            <td className="sl-cell">
                                <span className="sl-number">{index + 1}</span>
                                <button
                                    onClick={() => onDelete(index)}
                                    className="delete-btn-overlay no-print"
                                    title="Delete row"
                                >
                                    ×
                                </button>
                            </td>
                            <td className="address-cell">
                                <div className="name-bold">{account.name}</div>
                                <div className="address-text">{account.address}</div>
                            </td>
                            <td>{formatDate(account.dateOpen)}</td>
                            <td>{account.rdNo}</td>
                            <td>{account.amount}</td>
                            <td>{account.cardNo}</td>
                            <td></td> {/* Signature */}
                            <td></td> {/* Remarks */}
                        </tr>
                    ))}
                    {/* Add empty rows if needed to fill page, or just leave as is */}
                </tbody>
            </table>
        </div>
    );
};

export default DisplayTable;
