

// import React, { useState } from "react";
// import axios from "axios";

// const DatePage = () => {
//   const[loading,setLoading] =useState(false)
//   const [formData, setFormData] = useState({
//     name: "",
//     age: "",
//     mob: "",
//     date: "",
//     city: "",
//     Location: "",
//   });

//   const handleChanges = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     console.log(formData);
//     setLoading(true)

//     try {
//       const res = await axios.post(
//         "https://coaching-center-iek7.onrender.com/details",
//         formData
//       );
//       alert("Data sent successfully ✅");
//       console.log(res.data);
//     } catch (err) {
//       console.log(err);
//       alert("Error ❌");
//     } finally {
//       setLoading(false)
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-6 rounded shadow w-96"
//       >
//         <h2 className="text-xl font-bold mb-4 text-center">
//           Please Enter Details
//         </h2>

//         <input
//           type="text"
//           name="name"
//           placeholder="Name"
//           value={formData.name}
//           onChange={handleChanges}
//           className="w-full mb-3 px-3 py-2 border rounded"
//         />

//         <input
//           type="number"
//           name="age"
//           placeholder="Age"
//           value={formData.age}
//           onChange={handleChanges}
//           className="w-full mb-3 px-3 py-2 border rounded"
//         />

//         <input
//           type="text"
//           name="mob"
//           placeholder="Mobile Number"
//           value={formData.mob}
//           onChange={handleChanges}
//           className="w-full mb-3 px-3 py-2 border rounded"
//         />

//         <input
//           type="date"
//           name="date"
//            min={new Date().toISOString().split("T")[0]}
//           value={formData.date}
//           onChange={handleChanges}
//           className="w-full mb-3 px-3 py-2 border rounded"
//         />

//         <input
//           type="text"
//           name="city"
//           placeholder="City"
//           value={formData.city}
//           onChange={handleChanges}
//           className="w-full mb-3 px-3 py-2 border rounded"
//         />

//         <input
//           type="text"
//           name="Location"
//           placeholder="Current Location"
//           value={formData.Location}
//           onChange={handleChanges}
//           className="w-full mb-4 px-3 py-2 border rounded"
//         />

//         <button
//           type="submit"
//           className="w-full bg-blue-500 text-white py-2 rounded"
//         >{loading?"submitting...":"submit"}
        
//         </button>
//       </form>
//     </div>
//   );
// };

// export default DatePage;


import React, { useState } from "react";
import axios from "axios";

const DatePage = () => {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    mob: "",
    date: "",
    city: "",
    Location: "",
  });

  const handleChanges = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(
        "https://coaching-center-iek7.onrender.com/sm",
        formData
      );
      alert("Submitted ❤️");
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-500 animate-gradient-x">

      <form
        onSubmit={handleSubmit}
        className="bg-white/20 backdrop-blur-lg shadow-2xl rounded-2xl p-8 w-[350px] text-white border border-white/30"
      >
        <h2 className="text-2xl font-bold text-center mb-6">
          💖 Cute Details Form 💖
        </h2>

        {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="👤 Your Name"
          value={formData.name}
          onChange={handleChanges}
          className="w-full mb-3 px-4 py-2 rounded-lg bg-white/30 placeholder-white focus:outline-none focus:ring-2 focus:ring-pink-300"
        />

        {/* Age */}
        <input
          type="number"
          name="age"
          placeholder="🎂 Age"
          value={formData.age}
          onChange={handleChanges}
          className="w-full mb-3 px-4 py-2 rounded-lg bg-white/30 placeholder-white focus:outline-none focus:ring-2 focus:ring-purple-300"
        />

        {/* Mobile */}
        <input
          type="text"
          name="mob"
          placeholder="📱 Mobile"
          value={formData.mob}
          onChange={handleChanges}
          className="w-full mb-3 px-4 py-2 rounded-lg bg-white/30 placeholder-white focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />

        {/* Date */}
        <input
          type="date"
          name="date"
          min={new Date().toISOString().split("T")[0]}
          value={formData.date}
          onChange={handleChanges}
          className="w-full mb-3 px-4 py-2 rounded-lg bg-white/30 text-white focus:outline-none focus:ring-2 focus:ring-pink-300"
        />

        {/* City */}
        <input
          type="text"
          name="city"
          placeholder="🏙️ City"
          value={formData.city}
          onChange={handleChanges}
          className="w-full mb-3 px-4 py-2 rounded-lg bg-white/30 placeholder-white focus:outline-none focus:ring-2 focus:ring-purple-300"
        />

        {/* Location */}
        <input
          type="text"
          name="Location"
          placeholder="📍 Current Location"
          value={formData.Location}
          onChange={handleChanges}
          className="w-full mb-4 px-4 py-2 rounded-lg bg-white/30 placeholder-white focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-pink-500 hover:bg-pink-600 transition-all duration-300 text-white py-2 rounded-lg flex justify-center items-center gap-2"
        >
          {loading ? (
            <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <>Submit 💌</>
          )}
        </button>

        <p className="text-center mt-4 text-sm">
          Made with ❤️ for someone special 😘
        </p>
      </form>
    </div>
  );
};

export default DatePage;