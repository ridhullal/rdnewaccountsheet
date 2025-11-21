import React, { useState, useEffect } from 'react';
import DataEntryForm from './components/DataEntryForm';
import DisplayTable from './components/DisplayTable';
import './App.css'; // We'll use this for layout

function App() {
  const [accounts, setAccounts] = useState(() => {
    const saved = localStorage.getItem('rd_accounts');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('rd_accounts', JSON.stringify(accounts));
  }, [accounts]);

  const handleAdd = (newAccount) => {
    setAccounts(prev => [...prev, { ...newAccount, id: Date.now() }]);
  };

  const handleDelete = (index) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      setAccounts(prev => prev.filter((_, i) => i !== index));
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear ALL records? This cannot be undone.')) {
      setAccounts([]);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header no-print">
        <h1>RD Account Manager</h1>
        <div className="header-actions">
          <button onClick={handlePrint} className="primary-btn print-btn">
            🖨️ Print Sheet
          </button>
          {accounts.length > 0 && (
            <button onClick={handleClearAll} className="secondary-btn clear-btn">
              Clear All
            </button>
          )}
        </div>
      </header>

      <main>
        <DataEntryForm onAdd={handleAdd} />

        <div className="preview-section">
          <h3 className="no-print">Preview</h3>
          <DisplayTable accounts={accounts} onDelete={handleDelete} />
        </div>
      </main>

      <footer className="no-print">
        <p>Designed for easy printing. Use Landscape mode.</p>
      </footer>
    </div>
  );
}

export default App;
