import { useNavigate } from 'react-router-dom';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import { MainLayout } from '@/layouts/MainLayout/MainLayout';

const MODULES = [
  { label: 'Pilotos', path: '/pilots', icon: 'bi-person-fill', color: 'var(--color-pilots)' },
  { label: 'Equipos', path: '/teams', icon: 'bi-people-fill', color: 'var(--color-teams)' },
  { label: 'Carreras', path: '/races', icon: 'bi-flag-fill', color: 'var(--color-races)' },
  { label: 'Puntaje', path: '/score-configs', icon: 'bi-trophy-fill', color: 'var(--color-score)' },
  { label: 'Usuarios', path: '/users', icon: 'bi-shield-lock-fill', color: 'var(--color-users)' },
];

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <MainLayout>
      <div className="mb-4">
        <h4 className="page-title">Sistema de Karting</h4>
        <p style={{ color: 'var(--text-secondary)' }}>
          Gestiona pilotos, equipos, carreras y resultados de tus competencias de karting.
        </p>
      </div>
      <Row xs={1} sm={2} md={3} lg={5} className="g-3">
        {MODULES.map((m) => (
          <Col key={m.path}>
            <Card
              onClick={() => navigate(m.path)}
              style={{ cursor: 'pointer', borderTop: `3px solid ${m.color}` }}
              className="text-center py-4"
            >
              <Card.Body>
                <i className={`bi ${m.icon}`} style={{ fontSize: '2.5rem', color: m.color }} />
                <h6 className="font-display mt-3 mb-0">{m.label}</h6>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </MainLayout>
  );
};

export default HomePage;
