import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Spinner from 'react-bootstrap/Spinner';
import { MainLayout } from '@/layouts/MainLayout/MainLayout';
import { useUserForm } from '@/hooks/useUserForm';

const UserFormPage = () => {
  const { form, loading, isEdit, isValid, handleChange, handleSave, handleCancel } = useUserForm();

  return (
    <MainLayout>
      <div className="d-flex align-items-center gap-3 mb-4">
        <Button variant="outline-light" size="sm" onClick={handleCancel}>
          <i className="bi bi-arrow-left" />
        </Button>
        <h4 className="page-title mb-0">{isEdit ? 'Editar Usuario' : 'Nuevo Usuario'}</h4>
      </div>

      <Card style={{ maxWidth: 600 }}>
        <Card.Body>
          <Form.Group className="mb-3">
            <Form.Label>Nombre</Form.Label>
            <Form.Control value={form.name} onChange={handleChange('name')} placeholder="Nombre completo" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" value={form.email} onChange={handleChange('email')} placeholder="correo@ejemplo.com" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>{isEdit ? 'Nueva Contraseña (dejar vacío para no cambiar)' : 'Contraseña'}</Form.Label>
            <Form.Control type="password" value={form.password} onChange={handleChange('password')} placeholder="••••••••" />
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

export default UserFormPage;
