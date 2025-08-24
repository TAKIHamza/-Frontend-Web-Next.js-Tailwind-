'use client';
import React, { useState } from 'react';
import axios from 'axios';
import { useRouter } from "next/navigation";

function LoginForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const router = useRouter();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError('Veuillez remplir tous les champs.');
      return;
    }
    try {

      const response = await axios.post('http://192.168.234.163:8080/api/utilisateurs/login', formData);

      if (response.status == 200) {
        const { jwtToken,id,email, nom , zone , role } = response.data;

        localStorage.setItem('userToken', jwtToken);
        localStorage.setItem('id', id);
        localStorage.setItem('userName', nom);
        localStorage.setItem('email', email);
        localStorage.setItem('zone', zone);
        localStorage.setItem('userRole', role);

        // Redirection basée sur le rôle
        if (role === 'ADMIN') {
          router.push('backoffice'); 
        } else {
          router.push('dashboard'); 
        }
      } else {
        setError("Invalid email or password");
      }
    } catch (error) {
        if (error.response && error.response.status === 401) {
            setError("Invalid email or password");
          } else {
            setError('Erreur lors de la connexion.');
            console.error('Erreur lors de la soumission du formulaire :', error);
          }
        }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 dark:bg-gray-950">
      
      <svg className='w-8 top-4 left-4 absolute cursor-pointer  ' onClick={()=>{router.push('/'); }} viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" fill="#8b8989" stroke="#8b8989"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path fill="#000000" d="M224 480h640a32 32 0 1 1 0 64H224a32 32 0 0 1 0-64z"></path><path fill="#000000" d="m237.248 512 265.408 265.344a32 32 0 0 1-45.312 45.312l-288-288a32 32 0 0 1 0-45.312l288-288a32 32 0 1 1 45.312 45.312L237.248 512z"></path></g></svg>

      <div className="w-full max-w-md space-y-6">
        
        <form onSubmit={handleSubmit}>
          <div className="rounded-lg border bg-card bg-white py-14 text-card-foreground shadow-sm" data-v0-t="card">
          <div className="text-center">
          <h1 className='text-3xl font-bold'>Login</h1>
          {error && <p className="text-red-600 py-3 text-sm">{error}</p>}
          </div>
            <div className="p-6 space-y-4">
              <div className="space-y-2">
                <label
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor="email"
                >
                  Email
                </label>
                <input
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  id="email"
                  name="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  type="email"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    htmlFor="password"
                  >
                    Password
                  </label>
                 
                </div>
                <input
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  id="password"
                  name="password"
                  placeholder="*********"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  type="password"
                />
              </div>
            </div>
            <div className="flex items-center p-6">
              <button
                className="bg-cyan-700 text-white inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full"
                type="submit"
              >
                Sign in
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
