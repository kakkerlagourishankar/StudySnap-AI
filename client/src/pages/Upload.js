/*
  Upload.js
  ---------
  Page where users upload a PDF and see upload/processing progress.
  After successful processing, the user is redirected to the results page.
*/

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { summaryApi } from '../services/summary';
import FileUpload from '../components/FileUpload';
import ProgressBar from '../components/ProgressBar';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

const Upload = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setError('');
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setError('');
    setUploadProgress(0);
    setProcessing(true);

    const formData = new FormData();
    formData.append('pdf', selectedFile);

    try {
      const response = await summaryApi.uploadPdf(formData, setUploadProgress);

      if (response.data.success && response.data.summary?._id) {
        navigate(`/results/${response.data.summary._id}`);
      } else {
        setError('Unexpected response from server. Please try again.');
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Upload failed. Please check your file and try again.'
      );
    } finally {
      setProcessing(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setUploadProgress(0);
    setError('');
  };

  return (
    <div className="upload-page">
      <div className="upload-card">
        <h1>Upload PDF 📄</h1>
        <p className="upload-description">
          Upload a PDF up to 20MB. StudySnap will extract the text and generate a summary, key points, MCQs, and flashcards.
        </p>

        <FileUpload
          onFileSelect={handleFileSelect}
          disabled={processing}
        />

        {selectedFile && (
          <div className="selected-file">
            <div className="file-info">
              <span className="file-icon">📑</span>
              <div>
                <p className="file-name">{selectedFile.name}</p>
                <p className="file-size">
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>
            </div>
            {!processing && (
              <button className="btn btn-remove" onClick={handleReset}>
                Remove
              </button>
            )}
          </div>
        )}

        {processing && uploadProgress < 100 && (
          <ProgressBar progress={uploadProgress} label="Uploading PDF..." />
        )}

        {processing && uploadProgress === 100 && (
          <div className="processing-state">
            <Loading message="AI is reading your PDF..." />
            <p className="processing-note">This may take a few seconds.</p>
          </div>
        )}

        <ErrorMessage message={error} onRetry={handleUpload} />

        <button
          className="btn btn-primary btn-full btn-upload"
          onClick={handleUpload}
          disabled={!selectedFile || processing}
        >
          {processing ? 'Processing...' : 'Generate Notes'}
        </button>
      </div>
    </div>
  );
};

export default Upload;
