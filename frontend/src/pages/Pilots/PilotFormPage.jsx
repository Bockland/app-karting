import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Spinner from 'react-bootstrap/Spinner';
import { MainLayout } from '@/layouts/MainLayout/MainLayout';
import { LoadingSpinner } from '@/components/LoadingSpinner/LoadingSpinner';
import { usePilotForm } from '@/hooks/usePilotForm';
import { formatDate } from '@/utils/formatDate';

const PilotFormPage = () => {
  const {
    form, teams, loading, isEdit, isValid,
    pilotResults, loadingResults,
    handleChange, handleSave, handleCancel,
  } = usePilotForm();

  return (
    <MainLayout>
      <div className="d-flex align-items-center gap-3 mb-4">
        <Button variant="outline-light" size="sm" onClick={handleCancel}>
          <i className="bi bi-arrow-left" />
        </Button>
        <h4 className="page-title mb-0">{isEdit ? 'Editar Piloto' : 'Nuevo Piloto'}</h4>
      </div>

      <Card style={{ maxWidth: 600 }} className="mb-4">
        <Card.Body>
          <Form.Group className="mb-3">
            <Form.Label>Nombre Completo</Form.Label>
            <Form.Control value={form.fullName} onChange={handleChange('fullName')} placeholder="Nombre del piloto" />
          </Form.Group>

          <Row>
            <Col>
              <Form.Group className="mb-3">
                <Form.Label>Apodo</Form.Label>
                <Form.Control value={form.nickname} onChange={handleChange('nickname')} placeholder="Apodo" />
              </Form.Group>
            </Col>
            <Col>
              <Form.Group className="mb-3">
                <Form.Label>Edad</Form.Label>
                <Form.Control type="number" value={form.age} onChange={handleChange('age')} />
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label>Equipo</Form.Label>
            <Form.Select value={form.team} onChange={handleChange('team')}>
              <option value="">Sin equipo</option>
              {teams.map((t) => (
                <option key={t._id} value={t._id}>{t.name}</option>
              ))}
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

      {isEdit && (
        <Card>
          <Card.Body>
            <h6 className="font-display text-uppercase mb-3" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <i className="bi bi-flag-fill me-2" style={{ color: 'var(--color-races)' }} />
              Resultados por Carrera
            </h6>

            {loadingResults ? (
              <LoadingSpinner text="Cargando resultados..." />
            ) : pilotResults.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>
                Este piloto aún no tiene resultados registrados.
              </p>
            ) : (
              <div style={{ borderRadius: 'var(--border-radius)', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                <Table hover responsive size="sm" className="mb-0">
                  <thead>
                    <tr>
                      <th>Carrera</th>
                      <th>Fecha</th>
                      <th>Pos.</th>
                      <th>Puntos</th>
                      <th>Mejor Vuelta</th>
                      <th>Promedio</th>
                      <th>Vueltas</th>
                      <th>Especial</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pilotResults.map((r) => (
                      <tr key={r._id}>
                        <td><strong>{r.race?.name || '—'}</strong></td>
                        <td>{r.race?.date ? formatDate(r.race.date) : '—'}</td>
                        <td>
                          <span className={`badge ${r.position <= 3 ? 'bg-primary' : 'bg-secondary'}`}>
                            {r.position}
                          </span>
                        </td>
                        <td><strong style={{ color: 'var(--accent-red)' }}>{r.points}</strong></td>
                        <td className="monospace">{r.bestLap !== '0:00.000' ? r.bestLap : '—'}</td>
                        <td className="monospace">{r.averageLap !== '0:00.000' ? r.averageLap : '—'}</td>
                        <td>{r.completedLaps}</td>
                        <td>
                          {r.hasFastestLap && <span className="badge bg-danger me-1" style={{ fontSize: '0.65rem' }}>VR</span>}
                          {r.hasBestAverage && <span className="badge bg-info" style={{ fontSize: '0.65rem' }}>MP</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr style={{ borderTop: '2px solid var(--accent-red)' }}>
                      <td colSpan={3} className="text-end"><strong>Total</strong></td>
                      <td><strong style={{ color: 'var(--accent-red)' }}>{pilotResults.reduce((sum, r) => sum + (r.points || 0), 0)}</strong></td>
                      <td colSpan={4}></td>
                    </tr>
                  </tfoot>
                </Table>
              </div>
            )}
          </Card.Body>
        </Card>
      )}
    </MainLayout>
  );
};

export default PilotFormPage;
