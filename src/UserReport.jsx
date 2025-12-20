






// // UserReport.js
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// const baseUrl = 'https://alerting911-bv66.onrender.com'; // change if needed

// const UserReport = () => {
//     const [owners, setOwners] = useState([]);
//     const [ownerId, setOwnerId] = useState('');
//     const [reporterName, setReporterName] = useState('');
//     const [reporterPhone, setReporterPhone] = useState('');
//     const [image, setImage] = useState(null);
//     const [lat, setLat] = useState('');
//     const [lng, setLng] = useState('');
//     const [accuracy, setAccuracy] = useState('');
//     const [message, setMessage] = useState('');

//     useEffect(() => {
//         async function fetchOwners() {
//             try {
//                 const res = await axios.get(`${baseUrl}/api/report/owners`);
//                 if (res.data.ok) setOwners(res.data.owners);
//                 console.log(res.data.owners);
// .
//             } catch (err) {
//     console.error('Failed to fetch owners', err);
// }
//         }
// fetchOwners();
//     }, []);

// // optional helper to auto-fill geolocation
// const fillGeolocation = () => {
//     if (!navigator.geolocation) return setMessage('Geolocation not supported');
//     navigator.geolocation.getCurrentPosition(pos => {
//         setLat(String(pos.coords.latitude));
//         setLng(String(pos.coords.longitude));
//         setAccuracy(String(pos.coords.accuracy));
//     }, err => setMessage('Geolocation error: ' + err.message));
// };
// // inside UserReport.js — replace your fillGeolocation with this
// // const fillGeolocation = async () => {
// //     setMessage('Requesting location…');
// //     if (!('geolocation' in navigator)) {
// //         setMessage('Geolocation not supported by this browser.');
// //         return;
// //     }

// //     // Check permission state (may be "granted", "prompt", or "denied")
// //     if (navigator.permissions) {
// //         try {
// //             const p = await navigator.permissions.query({ name: 'geolocation' });
// //             console.log('geolocation permission state =', p.state);
// //             // If denied, help the user
// //             if (p.state === 'denied') {
// //                 setMessage('Location permission is denied — enable it in your browser settings and try again.');
// //                 return;
// //             }
// //         } catch (err) {
// //             console.warn('Permissions API not available or failed', err);
// //         }
// //     }

// //     // Request current position with high accuracy
// //     navigator.geolocation.getCurrentPosition(
// //         (pos) => {
// //             console.log('getCurrentPosition success', pos);
// //             setLat(String(pos.coords.latitude));
// //             setLng(String(pos.coords.longitude));
// //             setAccuracy(String(pos.coords.accuracy));
// //             setMessage(`Location acquired (accuracy ${pos.coords.accuracy} m).`);
// //         },
// //         (err) => {
// //             console.warn('getCurrentPosition error', err);
// //             switch (err.code) {
// //                 case err.PERMISSION_DENIED:
// //                     setMessage('Permission denied. Allow location access and try again.');
// //                     break;
// //                 case err.POSITION_UNAVAILABLE:
// //                     setMessage('Position unavailable. Try outdoors or enable GPS.');
// //                     break;
// //                 case err.TIMEOUT:
// //                     setMessage('Location request timed out. Try again (increase timeout).');
// //                     break;
// //                 default:
// //                     setMessage('Geolocation error: ' + err.message);
// //             }

// //             // Optional fallback: start watchPosition for a few seconds to get a better fix
// //             // uncomment the block below if you want an automatic fallback:
// //             /*
// //             const watchId = navigator.geolocation.watchPosition(
// //               p => {
// //                 console.log('watchPosition got position', p);
// //                 setLat(String(p.coords.latitude));
// //                 setLng(String(p.coords.longitude));
// //                 setAccuracy(String(p.coords.accuracy));
// //                 setMessage(`Location acquired via watch (accuracy ${p.coords.accuracy} m).`);
// //                 navigator.geolocation.clearWatch(watchId);
// //               },
// //               e => {
// //                 console.warn('watchPosition error', e);
// //                 navigator.geolocation.clearWatch(watchId);
// //               },
// //               { enableHighAccuracy: true, timeout: 30000, maximumAge: 0 }
// //             );
// //             */
// //         },
// //         { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
// //     );
// // };

// const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!ownerId) return setMessage('Select an owner');
//     try {
//         const formData = new FormData();
//         formData.append('ownerId', ownerId);
//         formData.append('reporterName', reporterName);
//         formData.append('reporterPhone', reporterPhone);
//         formData.append('lat', lat);
//         formData.append('lng', lng);
//         formData.append('accuracy', accuracy);
//         if (image) formData.append('image', image);

//         const res = await axios.post(`${baseUrl}/api/report/report`, formData, {
//             headers: { 'Content-Type': 'multipart/form-data' }
//         });

//         if (res.data.ok) {
//             setMessage('Report submitted successfully!');
//             // clear form partially
//             setReporterName('');
//             setReporterPhone('');
//             setImage(null);
//         } else {
//             setMessage('Submit failed: ' + (res.data.error || 'unknown'));
//         }
//     } catch (err) {
//         console.error(err);
//         setMessage('Failed to submit report: ' + (err.response?.data?.error || err.message));
//     }
// };

// // return (
// //     <div style={{ padding: 20 }}>
// //         <h2>User — Submit Report</h2>

// //         <button type="button" onClick={fillGeolocation}>Auto-fill location</button>

// //         <form onSubmit={handleSubmit} style={{ marginTop: 12 }}>
// //             <div>
// //                 <label>Owner: </label>
// //                 <select value={ownerId} onChange={e => setOwnerId(e.target.value)} required>
// //                     <option value="">Select Owner</option>
// //                     {owners.map(o => <option key={o._id} value={o._id}>{o.name}</option>)}
// //                 </select>
// //             </div>

// //             <div>
// //                 <label>Your name: </label>
// //                 <input value={reporterName} onChange={e => setReporterName(e.target.value)} />
// //             </div>

// //             <div>
// //                 <label>Phone: </label>
// //                 <input value={reporterPhone} onChange={e => setReporterPhone(e.target.value)} />
// //             </div>

// //             <div>
// //                 <label>Image: </label>
// //                 <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0])} />
// //             </div>

// //             <div>
// //                 <label>Lat: </label>
// //                 <input value={lat} onChange={e => setLat(e.target.value)} />
// //             </div>

// //             <div>
// //                 <label>Lng: </label>
// //                 <input value={lng} onChange={e => setLng(e.target.value)} />
// //             </div>

// //             <div>
// //                 <label>Accuracy: </label>
// //                 <input value={accuracy} onChange={e => setAccuracy(e.target.value)} />
// //             </div>

// //             <button type="submit">Submit Report</button>
// //         </form>

// //         <p style={{ color: 'green' }}>{message}</p>
// //     </div>
// // );



// return (
//     <div className="p-5 max-w-3xl mx-auto">
//         <h2 className="text-3xl font-bold mb-6 text-gray-800">User — Submit Report</h2>

//         <button
//             type="button"
//             onClick={fillGeolocation}
//             className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition mb-4"
//         >
//             Auto-fill location
//         </button>

//         <form onSubmit={handleSubmit} className="space-y-4">
//             <div className="flex flex-col">
//                 <label className="mb-1 font-medium text-gray-700">Owner:</label>
//                 <select
//                     value={ownerId}
//                     onChange={(e) => setOwnerId(e.target.value)}
//                     required
//                     className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 >
//                     <option value="">Select Owner</option>
//                     {owners.map((o) => (
//                         <option key={o._id} value={o._id}>
//                             {o.name}
//                         </option>
//                     ))}
//                 </select>
//             </div>

//             <div className="flex flex-col">
//                 <label className="mb-1 font-medium text-gray-700">Your name:</label>
//                 <input
//                     value={reporterName}
//                     onChange={(e) => setReporterName(e.target.value)}
//                     className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     placeholder="Enter your name"
//                 />
//             </div>

//             <div className="flex flex-col">
//                 <label className="mb-1 font-medium text-gray-700">Phone:</label>
//                 <input
//                     value={reporterPhone}
//                     onChange={(e) => setReporterPhone(e.target.value)}
//                     className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     placeholder="Enter your phone number"
//                 />
//             </div>

//             <div className="flex flex-col">
//                 <label className="mb-1 font-medium text-gray-700">Image:</label>
//                 <input
//                     type="file"
//                     accept="image/*"
//                     onChange={(e) => setImage(e.target.files[0])}
//                     className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                 <div className="flex flex-col">
//                     <label className="mb-1 font-medium text-gray-700">Lat:</label>
//                     <input
//                         value={lat}
//                         onChange={(e) => setLat(e.target.value)}
//                         className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         placeholder="Latitude"
//                     />
//                 </div>

//                 <div className="flex flex-col">
//                     <label className="mb-1 font-medium text-gray-700">Lng:</label>
//                     <input
//                         value={lng}
//                         onChange={(e) => setLng(e.target.value)}
//                         className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         placeholder="Longitude"
//                     />
//                 </div>

//                 <div className="flex flex-col">
//                     <label className="mb-1 font-medium text-gray-700">Accuracy:</label>
//                     <input
//                         value={accuracy}
//                         onChange={(e) => setAccuracy(e.target.value)}
//                         className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         placeholder="Accuracy in meters"
//                     />
//                 </div>
//             </div>

//             <button
//                 type="submit"
//                 className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
//             >
//                 Submit Report
//             </button>
//         </form>

//         {message && <p className="mt-4 text-green-600 font-medium">{message}</p>}
//     </div>
// );

// };

// export default UserReport;









// UserReport.js
import React, { useState, useEffect } from "react";
import axios from "axios";

const baseUrl = "https://alerting911-bv66.onrender.com"; // change if needed

const UserReport = () => {
  const [owners, setOwners] = useState([]);
  const [ownerId, setOwnerId] = useState("");
  const [reporterName, setReporterName] = useState("");
  const [reporterPhone, setReporterPhone] = useState("");
  const [image, setImage] = useState(null);
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");
  const [accuracy, setAccuracy] = useState("");
  const [message, setMessage] = useState("");

  // Fetch owners on mount
  useEffect(() => {
    async function fetchOwners() {
      try {
        const res = await axios.get(`${baseUrl}/api/report/owners`);
        if (res.data.ok) setOwners(res.data.owners);
      } catch (err) {
        console.error("Failed to fetch owners", err);
      }
    }
    fetchOwners();
  }, []);

  // Auto-fill geolocation
  const fillGeolocation = () => {
    if (!navigator.geolocation) {
      setMessage("Geolocation not supported by this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLat(String(pos.coords.latitude));
        setLng(String(pos.coords.longitude));
        setAccuracy(String(pos.coords.accuracy));
        setMessage(`Location acquired (accuracy ${pos.coords.accuracy} m).`);
      },
      (err) => {
        switch (err.code) {
          case err.PERMISSION_DENIED:
            setMessage(
              "Permission denied. Allow location access and try again."
            );
            break;
          case err.POSITION_UNAVAILABLE:
            setMessage("Position unavailable. Try outdoors or enable GPS.");
            break;
          case err.TIMEOUT:
            setMessage("Location request timed out. Try again.");
            break;
          default:
            setMessage("Geolocation error: " + err.message);
        }
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!ownerId) return setMessage("Select an owner");

    try {
      const formData = new FormData();
      formData.append("ownerId", ownerId);
      formData.append("reporterName", reporterName);
      formData.append("reporterPhone", reporterPhone);
      formData.append("lat", lat);
      formData.append("lng", lng);
      formData.append("accuracy", accuracy);
      if (image) formData.append("image", image);

      const res = await axios.post(`${baseUrl}/api/report/report`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.ok) {
        setMessage("Report submitted successfully!");
        setReporterName("");
        setReporterPhone("");
        setImage(null);
      } else {
        setMessage("Submit failed: " + (res.data.error || "unknown error"));
      }
    } catch (err) {
      console.error(err);
      setMessage(
        "Failed to submit report: " + (err.response?.data?.error || err.message)
      );
    }
  };

  return (
    <div className="p-5 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        User — Submit Report
      </h2>

      <button
        type="button"
        onClick={fillGeolocation}
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition mb-4"
      >
        Auto-fill location
      </button>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Owner selection */}
        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Owner:</label>
          <select
            value={ownerId}
            onChange={(e) => setOwnerId(e.target.value)}
            required
            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Owner</option>
            {owners.map((o) => (
              <option key={o._id} value={o._id}>
                {o.name}
              </option>
            ))}
          </select>
        </div>

        {/* Reporter Name */}
        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Your name:</label>
          <input
            value={reporterName}
            onChange={(e) => setReporterName(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your name"
          />
        </div>

        {/* Reporter Phone */}
        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Phone:</label>
          <input
            value={reporterPhone}
            onChange={(e) => setReporterPhone(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your phone number"
          />
        </div>

        {/* Image Upload */}
        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-700">Image:</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0] || null)}
            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Geolocation inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex flex-col">
            <label className="mb-1 font-medium text-gray-700">Lat:</label>
            <input
              value={lat}
              onChange={(e) => setLat(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Latitude"
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-1 font-medium text-gray-700">Lng:</label>
            <input
              value={lng}
              onChange={(e) => setLng(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Longitude"
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-1 font-medium text-gray-700">Accuracy:</label>
            <input
              value={accuracy}
              onChange={(e) => setAccuracy(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Accuracy in meters"
            />
          </div>
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Submit Report
        </button>
      </form>

      {message && (
        <p className="mt-4 text-green-600 font-medium break-words">{message}</p>
      )}
    </div>
  );
};

export default UserReport;


