import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, File, X, AlertCircle } from 'lucide-react';

const FileUpload = ({ onFileSelect, selectedFile, onClear, label = "Upload Document" }) => {
  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      onFileSelect(acceptedFiles[0]);
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
    onDrop,
    accept: {
      'text/plain': ['.txt'],
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxFiles: 1,
    multiple: false
  });

  return (
    <div className="w-full">
      {selectedFile ? (
        <div className="relative flex items-center gap-3 p-3 bg-background border border-primary/30 rounded-lg animate-in fade-in zoom-in duration-200">
          <div className="bg-primary/10 p-2 rounded-lg">
            <File className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-grow min-w-0">
            <p className="text-sm font-medium text-text truncate">{selectedFile.name}</p>
            <p className="text-xs text-muted">{(selectedFile.size / 1024).toFixed(1)} KB</p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClear();
            }}
            className="p-1.5 rounded-full hover:bg-panelHover text-muted hover:text-accent transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div
          {...getRootProps()}
          className={`relative border-2 border-dashed rounded-xl p-6 transition-all cursor-pointer text-center
            ${isDragActive 
              ? 'border-primary bg-primary/5 scale-[0.99]' 
              : 'border-panelHover hover:border-muted/50 bg-background/50'
            }`}
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center gap-2">
            <div className={`p-3 rounded-full ${isDragActive ? 'bg-primary/20 text-primary' : 'bg-panelHover text-muted'} transition-colors`}>
              <Upload className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-text">{label}</p>
              <p className="text-xs text-muted mt-1">PDF, TXT, or DOCX (max 10MB)</p>
            </div>
          </div>
        </div>
      )}

      {fileRejections.length > 0 && (
        <div className="mt-2 flex items-center gap-2 text-xs text-accent animate-in slide-in-from-top-1">
          <AlertCircle className="w-3 h-3" />
          <span>Unsupported file type. Use PDF, TXT, or DOCX.</span>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
