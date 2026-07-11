"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";

interface FileUploadProps {
  onFileSelect: (file: File) => void;
}

export default function FileUpload({
  onFileSelect,
}: FileUploadProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onFileSelect(acceptedFiles[0]);
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive } =
    useDropzone({
      accept: {
        "text/csv": [".csv"],
      },
      multiple: false,
      onDrop,
    });

  return (
    <div
      {...getRootProps()}
      className="border-2 border-dashed border-blue-500 rounded-xl p-10 text-center cursor-pointer hover:bg-blue-50 transition"
    >
      <input {...getInputProps()} />

      {isDragActive ? (
        <p className="text-blue-600 text-lg">
          Drop the CSV file here...
        </p>
      ) : (
        <>
          <h2 className="text-2xl font-bold">
            Upload CSV
          </h2>

          <p className="mt-2 text-gray-500">
            Drag & Drop or Click to Select
          </p>
        </>
      )}
    </div>
  );
}