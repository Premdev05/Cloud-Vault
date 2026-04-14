import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { isAuthenticated, logout } from "../services/auth";
import { storage } from "../services/appwrite";
import { ID, Query } from "appwrite";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";


const DashboardPage = () => {
  const [imageUpload, setImageUpload] = useState(null);
  const [imageList, setImageList] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const notify = ()=> toast.error("Please select an image to upload!",{
    theme:"colored",
  });
  const success = ()=> toast.success("Image uploaded successfully!",{
    theme:"colored",
  });

  const BUCKET_ID = "69d715bb000d646ccbf1";

  const listImages = async () => {
    try {
      const response = await storage.listFiles(BUCKET_ID, [
        Query.orderDesc("$createdAt"),
      ]);
      setImageList(response.files);
    } catch (error) {
      console.log("Error fetching Files", error.message);
    }
  };

  useEffect(() => {
    listImages();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!imageUpload) return notify();
    setLoading(true);
    try {
      const response = await storage.createFile(
        BUCKET_ID,
        ID.unique(),
        imageUpload,
      );
      success();
    } catch (error) {
      console.error("Error uploading file:", error);
    } finally {
      setLoading(false);
      listImages();
    }
  };

  if (!isAuthenticated()) {
    navigate("/signin");
  }

  const logoutUser = () => {
    logout();
    navigate("/signin");
  };

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold">Cloud-Vault</h1>
        <button
          onClick={logoutUser}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      

      <div className="bg-white p-6 rounded shadow-md mb-10">
        <input
          type="file"
          className="mb-4 block w-full text-sm text-slate-500 border p-2"
          onChange={(e) => setImageUpload(e.target.files[0])}
        />
        <button
          disabled={loading}
          onClick={handleUpload}
          className="bg-blue-600 text-white px-6 py-2 rounde"
        >
          {loading ? "Uploading..." : "Upload Image"}
          <ToastContainer position="top-center" autoClose={3000}/>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {imageList.map((image) => (
          <div
            key={image.$id}
            className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col items-center"
          >
            <img
              src={storage.getFilePreview(BUCKET_ID, image.$id)}
              alt={image.name}
              className="w-full h32 object-cover rounded-md b-3"
            />
            <p className="text-sm font-medium text-slate-700 truncate w-full text-center">
              {image.name}
            </p>
            <a
              href={storage.getFileDownload(BUCKET_ID, image.$id)}
              className="mt-3 text-xs text-blue-600 font-bold hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              Download
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardPage;
