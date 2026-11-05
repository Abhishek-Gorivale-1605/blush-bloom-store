import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() { 
    return <main className="page empty-cart">
        <div className="error-number">404</div>
        <h1>Page Not Found</h1>
        <p>The page you are looking for does not exist or may have moved.</p>
        <Link className="button" to="/">Go Back Home</Link></main>; 
        }
export default NotFound;
