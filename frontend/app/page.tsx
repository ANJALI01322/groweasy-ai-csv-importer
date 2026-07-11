"use client";

import { useState } from "react";
import Papa from "papaparse";
import FileUpload from "@/components/FileUpload";

export default function Home() {
  const [preview, setPreview] = useState<any[]>([]);
  const [file, setFile] = useState<File | null>(null);

  const [result, setResult] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<any>(null);

  const handleFile = (selectedFile: File) => {
    setFile(selectedFile);
    setResult([]);
    setStats(null);

    Papa.parse(selectedFile, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        setPreview(results.data as any[]);
      },
    });
  };


  const handleImport = async () => {

    if (!file) return;

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);


    try {

      const response = await fetch(
        "https://groweasy-ai-csv-backend-v44s.onrender.com/upload",
        {
          method: "POST",
          body: formData,
        }
      );


      const data = await response.json();

      console.log(data);


      if(data.success){

        setResult(data.records);

        setStats({
          imported:data.totalImported,
          skipped:data.totalSkipped
        });

      }
      else{
        alert(data.message);
      }


    } catch(error){

      console.log(error);
      alert("Something went wrong");

    }
    finally{
      setLoading(false);
    }

  };


  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow p-8">


        <h1 className="text-4xl font-bold text-center text-blue-600">
          GrowEasy AI CSV Importer
        </h1>


        <p className="text-center mt-2 text-gray-500">
          Upload any CSV and preview before importing.
        </p>


        <div className="mt-8">
          <FileUpload onFileSelect={handleFile}/>
        </div>


        {file && (
          <div className="mt-6 text-green-600 font-semibold">
            Selected File: {file.name}
          </div>
        )}



        {preview.length > 0 && (

          <>

          <h2 className="mt-8 text-2xl font-bold">
            CSV Preview
          </h2>


          <div className="overflow-auto max-h-[500px] mt-4 border rounded-lg">

          <table className="min-w-full">

          <thead className="bg-blue-600 text-white sticky top-0">

          <tr>

          {Object.keys(preview[0]).map((key)=>(

          <th key={key}
          className="px-4 py-2 border">

          {key}

          </th>

          ))}

          </tr>

          </thead>


          <tbody>

          {preview.slice(0,20).map((row:any,index)=>(

          <tr key={index}>

          {Object.values(row).map((cell:any,i)=>(

          <td key={i}
          className="border px-4 py-2">

          {String(cell)}

          </td>

          ))}

          </tr>

          ))}

          </tbody>

          </table>

          </div>



          <button

          onClick={handleImport}

          disabled={loading}

          className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">

          {loading ? "AI Processing..." : "Confirm Import"}

          </button>


          </>

        )}



        {stats && (

          <div className="mt-6 p-4 bg-green-100 rounded">

            <p>Total Imported: {stats.imported}</p>

            <p>Total Skipped: {stats.skipped}</p>

          </div>

        )}



        {result.length > 0 && (

          <>

          <h2 className="mt-8 text-2xl font-bold">
            AI Parsed CRM Records
          </h2>


          <div className="overflow-auto max-h-[500px] mt-4 border">


          <table className="min-w-full">


          <thead className="bg-gray-800 text-white">

          <tr>

          {Object.keys(result[0]).map((key)=>(

          <th key={key}
          className="px-4 py-2 border">

          {key}

          </th>

          ))}

          </tr>

          </thead>



          <tbody>

          {result.map((row,index)=>(

          <tr key={index}>

          {Object.values(row).map((cell:any,i)=>(

          <td key={i}
          className="border px-4 py-2">

          {String(cell)}

          </td>

          ))}

          </tr>

          ))}

          </tbody>


          </table>


          </div>

          </>

        )}


      </div>

    </main>
  );
}