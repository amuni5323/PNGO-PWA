import React from 'react';
import Header from '../../component/layout/Header';
import Footer from '../../component/layout/Footer';

const Login = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-grow p-6 max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-4 text-center">Login</h1>
        <form className="flex flex-col gap-4">
          <input type="text" placeholder="Username" className="border rounded p-2" />
          <input type="password" placeholder="Password" className="border rounded p-2" />
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Login
          </button>
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default Login;
