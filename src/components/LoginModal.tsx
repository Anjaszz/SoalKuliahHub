import { useState } from 'react';
import './LoginModal.css';

interface LoginModalProps {
  onLogin: (password: string) => void;
}

const LoginModal = ({ onLogin }: LoginModalProps) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim()) {
      onLogin(password);
    } else {
      setError('Password tidak boleh kosong');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content retro-card">
        <h2>🔒 Admin Login</h2>
        <p className="modal-subtitle">Masukkan password untuk mengakses admin panel</p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <input
              type="password"
              className="retro-input"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              placeholder="Masukkan password..."
              autoFocus
            />
          </div>

          {error && <p className="error-message">{error}</p>}

          <button type="submit" className="retro-button-primary login-button">
            Masuk
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
