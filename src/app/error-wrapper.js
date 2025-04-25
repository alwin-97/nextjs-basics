"use clinet";

import './global.css';

import { useState } from 'react';

const ErrorSimulator = ({ message }) => {
const [error, setError] = useState(false);

if (error) throw new Error(message);

return (
    <div className="error-wrapper">
      <h1>Something went wrong</h1>
      <p>{message}</p>
      <button onClick={() => setError(true)}>Throw Error</button>
    </div>
  );
}

export const ErrorWrapper = (Component) => {
  return function WrappedComponent(props) {
    return (
      <div className="error-wrapper">
        <h1>Something went wrong</h1>
        <p>{props.message}</p>
        <Component {...props} />
      </div>
    );
  };
}