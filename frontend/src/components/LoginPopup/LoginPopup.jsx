import React, { useState } from 'react';
import './LoginPopup.css';
import { assets } from '../../assets/assets';
import { auth } from '../../firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  updateProfile
} from 'firebase/auth';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const LoginPopup = ({ setShowLogin }) => {
  const [currState, setCurrState] = useState('Login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  const [agree, setAgree] = useState(false);

  const handleAuth = async (e) => {
    e.preventDefault();
    setError('');
    if (!agree) {
      setError('You must agree to the terms.');
      return;
    }
    try {
      if (currState === 'Sign Up') {
        const userCred = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCred.user, { displayName: name });
        toast.success('Registration successful! Please login.');
        setCurrState('Login');
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        toast.success('Login successful!');
        setShowLogin(false);
      }
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      toast.success('Google login successful!');
      setShowLogin(false);
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    }
  };

  const handlePasswordReset = async () => {
    setError('');
    if (!email) {
      setError('Please enter your email to reset password.');
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email);
      toast.info('Password reset email sent!');
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    }
  };

  return (
    <div className='login-popup'>
      <form className='login-popup-container' onSubmit={handleAuth}>
        <div className='login-popup-title'>
          <h2>{currState}</h2>
          <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt='' />
        </div>
        <div className='login-popup-inputs'>
          {currState === 'Sign Up' && (
            <input
              type='text'
              placeholder='Your name'
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          )}
          <input
            type='email'
            placeholder='Your email'
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <input
            type='password'
            placeholder='Password'
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </div>
        <button type='submit'>{currState === 'Sign Up' ? 'Create account' : 'Login'}</button>
        <button type='button' onClick={handleGoogleLogin} style={{ marginTop: 8 }}>Sign in with Google </button>
        <button type='button' onClick={handlePasswordReset} style={{ marginTop: 8 }}>Forgot Password?</button>
        <div className='login-popup-condition'>
          <input type='checkbox' checked={agree} onChange={e => setAgree(e.target.checked)} required />
          <p>By continuing, I agree to the terms of use & privacy policy.</p>
        </div>
        {currState === 'Login' ? (
          <p>
            Create a new account?{' '}
            <span onClick={() => { setCurrState('Sign Up'); setError(''); }}>Click here</span>
          </p>
        ) : (
          <p>
            Already have an account?{' '}
            <span onClick={() => { setCurrState('Login'); setError(''); }}>Login here</span>
          </p>
        )}
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </form>
    </div>
  );
};

export default LoginPopup;
