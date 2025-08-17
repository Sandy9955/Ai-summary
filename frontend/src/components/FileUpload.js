import React, { useState } from 'react';
import axios from 'axios';

const FileUpload = ({ onSummaryGenerated }) => {
    const [transcript, setTranscript] = useState('');
    const [prompt, setPrompt] = useState('');
    const [loading, setLoading] = useState(false);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onload = (event) => {
            setTranscript(event.target.result);
        };
        reader.readAsText(file);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post('/api/summaries', { transcript, prompt });
            onSummaryGenerated(response.data.summary);
        } catch (error) {
            console.error('Error generating summary:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="file" accept=".txt" onChange={handleFileChange} required />
            <textarea
                placeholder="Enter custom prompt..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
            />
            <button type="submit" disabled={loading}>
                {loading ? 'Generating...' : 'Generate Summary'}
            </button>
        </form>
    );
};

export default FileUpload;
