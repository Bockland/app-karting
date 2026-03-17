import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Spinner from 'react-bootstrap/Spinner';
import { MainLayout } from '@/layouts/MainLayout/MainLayout';
import { useTeamForm } from '@/hooks/useTeamForm';

const TeamFormPage = () => {
  const { form, loading, isEdit, isValid, handleChange, handleSave, handleCancel } = useTeamForm();

  return (
    <MainLayout>
      <div className="d-flex align-items-center gap-3 mb-4">
        <Button variant="outline-light" size="sm" onClick={handleCancel}>
          <i className="bi bi-arrow-left" />
        </Button>
        <h4 className="page-title mb-0">{isEdit ? 'Editar Equipo' : 'Nuevo Equipo'}</h4>
      </div>

      <Card style={{ maxWidth: 600 }}>
        <Card.Body>
          <Form.Group className="mb-3">
            <Form.Label>Nombre del Equipo</Form.Label>
            <Form.Control value={form.name} onChange={handleChange('name')} placeholder="Nombre" />
          </Form.Group>

          <Row>
            <Col>
              <Form.Group className="mb-3">
                <Form.Label>Color Primario</Form.Label>
                <Form.Control type="color" value={form.primaryColor} onChange={handleChange('primaryColor')} />
              </Form.Group>
            </Col>
            <Col>
              <Form.Group className="mb-3">
                <Form.Label>Color Secundario</Form.Label>
                <Form.Control type="color" value={form.secondaryColor} onChange={handleChange('secondaryColor')} />
              </Form.Group>
            </Col>
            <Col>
              <Form.Group className="mb-3">
                <Form.Label>Color Terciario</Form.Label>
                <Form.Control type="color" value={form.tertiaryColor} onChange={handleChange('tertiaryColor')} />
              </Form.Group>
            </Col>
          </Row>

          <div className="d-flex gap-3 mt-2 mb-4">
            <div className="d-flex align-items-center gap-2">
              <span className="color-swatch" style={{ backgroundColor: form.primaryColor, width: 32, height: 32 }} />
              <small className="text-muted">Primario</small>
            </div>
            <div className="d-flex align-items-center gap-2">
              <span className="color-swatch" style={{ backgroundColor: form.secondaryColor, width: 32, height: 32 }} />
              <small className="text-muted">Secundario</small>
            </div>
            <div className="d-flex align-items-center gap-2">
              <span className="color-swatch" style={{ backgroundColor: form.tertiaryColor, width: 32, height: 32 }} />
              <small className="text-muted">Terciario</small>
            </div>
          </div>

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

export default TeamFormPage;
