import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import Spinner from 'react-bootstrap/Spinner';
import Nav from 'react-bootstrap/Nav';
import { useAuth } from '@/hooks/useAuth';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, register, loading, error, clearError } = useAuth();
  const [tab, setTab] = useState('login');
  const [form, setForm] = useState({ email: '', password: '', name: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();
    let result;
    if (tab === 'login') {
      result = await login({ email: form.email, password: form.password });
    } else {
      result = await register({ email: form.email, password: form.password, name: form.name });
    }
    if (!result.error) navigate('/');
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <div className="text-center mb-4">
          <i className="bi bi-speedometer2" style={styles.icon} />
          <h2 className="text-racing mt-2" style={{ color: 'var(--accent-red)' }}>KARTING</h2>
        </div>

        <Nav variant="pills" className="justify-content-center mb-4" activeKey={tab} onSelect={(k) => { setTab(k); clearError(); }}>
          <Nav.Item>
            <Nav.Link eventKey="login" style={tab === 'login' ? styles.activeTab : styles.tab}>Iniciar Sesión</Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link eventKey="register" style={tab === 'register' ? styles.activeTab : styles.tab}>Registrarse</Nav.Link>
          </Nav.Item>
        </Nav>

        {error && <Alert variant="danger" className="py-2">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          {tab === 'register' && (
            <Form.Group className="mb-3">
              <Form.Label>Nombre</Form.Label>
              <Form.Control
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Tu nombre"
                required
              />
            </Form.Group>
          )}
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="correo@ejemplo.com"
              required
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
              required
            />
          </Form.Group>
          <Button type="submit" variant="primary" size="lg" disabled={loading} className="w-100">
            {loading ? <Spinner size="sm" /> : (tab === 'login' ? 'ENTRAR' : 'CREAR CUENTA')}
          </Button>
        </Form>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'var(--bg-primary)',
    padding: '1rem',
  },
  card: {
    backgroundColor: 'var(--bg-card)',
    border: '1px solid var(--border-color)',
    borderRadius: 'var(--border-radius)',
    padding: '2.5rem 2rem',
    maxWidth: '420px',
    width: '100%',
  },
  icon: {
    fontSize: '3rem',
    color: 'var(--accent-red)',
  },
  tab: {
    color: 'var(--text-secondary)',
    cursor: 'pointer',
  },
  activeTab: {
    backgroundColor: 'var(--accent-red)',
    color: '#fff',
  },
};

export default LoginPage;
