'use client';
import Link from 'next/link'
import React, { Component } from 'react'
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';


export default function NotFound() {

    const router = useRouter();

    useEffect(() => {
        setTimeout(() => {
            router.push('/');
        }, 3000);
    },[]);

  return (
    <div className="not-found" style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #1e293b 0%, #64748b 100%)',
      color: '#fff',
      fontFamily: 'Inter, sans-serif',
      textAlign: 'center',
      padding: '2rem'
    }}>
      <h1 style={{
        fontSize: '4rem',
        fontWeight: 800,
        marginBottom: '0.5rem',
        letterSpacing: '-2px'
      }}>404</h1>
      <h2 style={{
        fontSize: '2rem',
        fontWeight: 600,
        marginBottom: '1rem'
      }}>Page Not Found</h2>
      <p style={{
        fontSize: '1.2rem',
        marginBottom: '2rem',
        color: '#cbd5e1'
      }}>
        Sorry, we couldn't find the page you're looking for.
      </p>
      <Link href="/" style={{
        display: 'inline-block',
        padding: '0.75rem 2rem',
        background: '#2563eb',
        color: '#fff',
        borderRadius: '999px',
        fontWeight: 600,
        textDecoration: 'none',
        boxShadow: '0 2px 8px rgba(30,41,59,0.15)',
        transition: 'background 0.2s'
      }}>
        Go Home
      </Link>
    </div>
  );
}
