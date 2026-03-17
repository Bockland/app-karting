import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Spinner from 'react-bootstrap/Spinner';
import { MainLayout } from '@/layouts/MainLayout/MainLayout';
import { useScoreConfigForm } from '@/hooks/useScoreConfigForm';

const POSITION_LABELS = { first: '1ro', second: '2do', third: '3ro', fourth: '4to', fifth: '5to', sixth: '6to', seventh: '7mo', eighth: '8vo', ninth: '9no', tenth: '10mo' };
const PODIUM_LABELS = { first: '1er lugar', second: '2do lugar', third: '3er lugar' };

const ScoreConfigFormPage = () => {
  const {
    form, setForm, loading, isEdit, isValid,
    handleChange, handlePositionPointsChange, handlePodiumBonusChange,
    handleSave, handleCancel,
  } = useScoreConfigForm();

  return (
    <MainLayout>
      <div className="d-flex align-items-center gap-3 mb-4">
        <Button variant="outline-light" size="sm" onClick={handleCancel}>
          <i className="bi bi-arrow-left" />
        </Button>
        <h4 className="page-title mb-0">{isEdit ? 'Editar Configuración' : 'Nueva Configuración'}</h4>
      </div>

      <Card style={{ maxWidth: 800 }}>
        <Card.Body>
          <Form.Group className="mb-3">
            <Form.Label>Nombre</Form.Label>
            <Form.Control value={form.name} onChange={handleChange('name')} placeholder="Nombre de la configuración" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Descripción</Form.Label>
            <Form.Control value={form.description} onChange={handleChange('description')} placeholder="Descripción (opcional)" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Sistema de Puntaje</Form.Label>
            <Form.Select value={form.scoringSystem} onChange={handleChange('scoringSystem')}>
              <option value="dynamic">Dinámico (puntos = participantes - posición + 1)</option>
              <option value="fixed">Fijo (tabla de puntos)</option>
            </Form.Select>
          </Form.Group>

          {form.scoringSystem === 'fixed' && (
            <div className="mb-3">
              <Form.Label className="d-block">Puntos por Posición</Form.Label>
              <Row className="g-2">
                {Object.entries(POSITION_LABELS).map(([key, label]) => (
                  <Col xs={6} sm={4} md={2} key={key}>
                    <Form.Group>
                      <Form.Label style={{ fontSize: '0.7rem' }}>{label}</Form.Label>
                      <Form.Control
                        type="number"
                        size="sm"
                        value={form.positionPoints[key]}
                        onChange={handlePositionPointsChange(key)}
                      />
                    </Form.Group>
                  </Col>
                ))}
              </Row>
            </div>
          )}

          <div className="mb-3">
            <Form.Label className="d-block">Bonos de Podio</Form.Label>
            <Row className="g-2">
              {Object.entries(PODIUM_LABELS).map(([key, label]) => (
                <Col xs={4} key={key}>
                  <Form.Group>
                    <Form.Label style={{ fontSize: '0.7rem' }}>{label}</Form.Label>
                    <Form.Control
                      type="number"
                      size="sm"
                      value={form.podiumBonuses[key]}
                      onChange={handlePodiumBonusChange(key)}
                    />
                  </Form.Group>
                </Col>
              ))}
            </Row>
          </div>

          <Row className="mb-3">
            <Col>
              <Form.Group>
                <Form.Label>Pts. Vuelta Rápida</Form.Label>
                <Form.Control
                  type="number"
                  value={form.fastestLapPoints}
                  onChange={(e) => setForm({ ...form, fastestLapPoints: Number(e.target.value) })}
                />
              </Form.Group>
            </Col>
            <Col>
              <Form.Group>
                <Form.Label>Pts. Mejor Promedio</Form.Label>
                <Form.Control
                  type="number"
                  value={form.bestAveragePoints}
                  onChange={(e) => setForm({ ...form, bestAveragePoints: Number(e.target.value) })}
                />
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label>Default</Form.Label>
            <Form.Select
              value={form.isDefault ? 'true' : 'false'}
              onChange={(e) => setForm({ ...form, isDefault: e.target.value === 'true' })}
            >
              <option value="false">No</option>
              <option value="true">Sí</option>
            </Form.Select>
          </Form.Group>

          <div className="d-flex gap-2 justify-content-end mt-4">
            <Button variant="outline-light" onClick={handleCancel}>Cancelar</Button>
            <Button variant="primary" onClick={handleSave} disabled={!isValid || loading}>
              {loading ? <Spinner size="sm" /> : <><i className="bi bi-check-lg me-1" /> Guardar</>}
            </Button>
          </div>
        </Card.Body>
      </Card>
    </MainLayout>
  );
};

export default ScoreConfigFormPage;
