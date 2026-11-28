import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Sprout } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';
import './Login.css';

function Login() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const nextErrors = {};
    if (!identifier.trim()) {
      nextErrors.identifier = 'Email or mobile number is required.';
    }
    if (!password) {
      nextErrors.password = 'Password is required.';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    setSuccessMsg('');

    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      const result = loginUser(identifier, password);
      setLoading(false);

      if (!result.success) {
        setAuthError(result.error);
        return;
      }

      setSuccessMsg('Login successful! Redirecting to your dashboard...');
      setTimeout(() => {
        navigate(result.redirectPath);
      }, 600);
    }, 350);
  };

  return (
    <motion.div
      className="ks-auth-page"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="ks-login-card">
        <div className="ks-login-visual">
          <div className="ks-login-visual__brand">
            <span className="ks-login-visual__icon" aria-hidden="true">
              <Sprout size={20} />
            </span>
            <span>KisanSetu</span>
          </div>
          <h1 className="ks-login-visual__title">Welcome Back to KisanSetu</h1>
          <p className="ks-login-visual__subtitle">
            Connecting India&apos;s farmers and consumers.
          </p>
        </div>

        <div className="ks-login-form-wrap">
          <div className="ks-login-form__header">
            <h2>Sign In</h2>
            <p className="ks-section__subtitle">
              Demo login using your registered email or mobile number.
            </p>
          </div>

          <form className="ks-login-form" onSubmit={handleSubmit} noValidate>
            {authError && (
              <div className="ks-auth-alert ks-auth-alert--error" role="alert">
                {authError}
              </div>
            )}
            {successMsg && (
              <div className="ks-auth-alert ks-auth-alert--success" role="status">
                {successMsg}
              </div>
            )}

            <Input
              id="login-identifier"
              label="Email or Mobile Number"
              type="text"
              placeholder="e.g. ramesh@example.com or 9876543210"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              error={errors.identifier}
            />

            <div className="ks-password-wrap">
              <Input
                id="login-password"
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={errors.password}
              />
              <button
                type="button"
                className="ks-password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="ks-login-options">
              <label className="ks-checkbox-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="ks-forgot-link"
                onClick={() =>
                  setAuthError(
                    'Demo mode: Please register a new account if you forgot your password.'
                  )
                }
              >
                Forgot password?
              </button>
            </div>

            <Button type="submit" variant="primary" loading={loading}>
              Login
            </Button>
          </form>

          <div className="ks-login-footer">
            New to KisanSetu? <Link to="/register">Create an account</Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default Login;
