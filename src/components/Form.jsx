import React, { useContext, useState } from 'react';
import AppContext from '../context/AppContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Form = () => {
  let navigate = useNavigate();
  let [form, setForm] = useState({
    Name: '',
    Admission_No: '',
    Email: '',
  });

  const { setUserData } = useContext(AppContext);

  const submitHandler = (e) => {
    e.preventDefault();
    setUserData(form);
    console.log('User Data', form);
    console.log('User Name', form.Name);

    setForm({ Name: '', Admission_No: '', Email: '' });
    toast.success('Successfully submitted the form');
    navigate('/quiz');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100">
      <form
        onSubmit={submitHandler}
        className="bg-white shadow-lg rounded-xl px-10 py-8 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center text-purple-700 mb-6">
          Quiz Registration Form
        </h2>

        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-1">Name</label>
          <input
            type="text"
            required
            placeholder="Enter your Name"
            name="Name"
            value={form.Name}
            onChange={(e) => setForm({ ...form, Name: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-1">
            Admission Number
          </label>
          <input
            type="text"
            required
            placeholder="Enter your Admission No."
            name="Admission_No"
            value={form.Admission_No}
            onChange={(e) => setForm({ ...form, Admission_No: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-1">Email</label>
          <input
            type="email"
            required
            placeholder="Enter your E-mail"
            name="Email"
            value={form.Email}
            onChange={(e) => setForm({ ...form, Email: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-md transition duration-300"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Form;
