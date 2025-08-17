import React, { useState } from 'react';
import FileUpload from './components/FileUpload';
import SummaryDisplay from './components/SummaryDisplay';
import EmailShare from './components/EmailShare';

const App = () => {
    const [summary, setSummary] = useState(null);

    const handleSummaryGenerated = (newSummary) => {
        setSummary(newSummary);
    };

    return (
        <div className="app">
            <h1>AI Meeting Notes Summarizer</h1>
            <FileUpload onSummaryGenerated={handleSummaryGenerated} />
            {summary && <SummaryDisplay summary={summary} />}
            {summary && <EmailShare summary={summary} />}
        </div>
    );
};

export default App;
