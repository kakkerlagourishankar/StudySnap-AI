/*
  FileUpload.js
  -------------
  Drag-and-drop PDF upload component with file validation.
  Supports clicking to select a file as well.
*/

import React, { useState, useRef } from 'react';

const FileUpload = ({ onFileSelect, disabled = false }) => {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  // Max file size: 20MB
  const MAX_SIZE = 20 * 1024 * 1024;

  const validateFile = (file) => {
    if (file.type !== 'application/pdf') {
      return 'Only PDF files are allowed.';
    }
    if (file.size > MAX_SIZE) {
      return 'File size must be less than 20MB.';
    }
    return '';
  };

  const handleFile = (file) => {
    setError('');
    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }
    onFileSelect(file);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (disabled) return;

    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (disabled) return;

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleClick = () => {
    if (!disabled) inputRef.current.click();
  };

  return (
    <div className="file-upload-wrapper">
      <div
        className={`file-upload ${dragActive ? 'active' : ''} ${disabled ? 'disabled' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          onChange={handleChange}
          disabled={disabled}
          className="file-input"
        />
        <div className="upload-icon">📄</div>
        <p className="upload-title">
          {disabled ? 'Processing PDF...' : 'Drag & drop your PDF here'}
        </p>
        <p className="upload-subtitle">
          or click to browse. Max file size: 20MB
        </p>
      </div>
      {error && <p className="upload-error">{error}</p>}
    </div>
  );
};

export default FileUpload;
