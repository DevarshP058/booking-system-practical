import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const VerifyEmail: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token');
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (token) {
      axios.get(`http://localhost:3000/api/auth/verify/${token}`)
        .then(response => {
          setStatus('success');
          setMessage(response.data.message + ' Redirecting to login...');
          setTimeout(() => navigate('/login'), 2000);
        })
        .catch(error => {
          setStatus('error');
          setMessage(error.response?.data?.message || 'Verification failed');
        });
    } else {
      setStatus('error');
      setMessage('No verification token provided.');
    }
  }, [token, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md text-center">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Email Verification</h2>
        {status === 'loading' && <p className="text-gray-700">Verifying your email...</p>}
        {status === 'success' && <p className="text-green-700">{message}</p>}
        {status === 'error' && <p className="text-red-700">{message}</p>}
      </div>
    </div>
  );
};

export default VerifyEmail;
