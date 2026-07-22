import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('http://localhost:4000/api/message')
      .then(res => res.json())
      .then((data: { message: string }) => {
        setMessage(data.message);
      })
      .catch(err => console.log('Error::::', err));
  }, []);

  return (
    <>
      <h1>Welcome Sam !!!</h1>
      <p>{message}</p>
    </>
  );
}

export default App;
