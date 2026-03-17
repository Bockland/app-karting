import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { MainLayout } from '@/layouts/MainLayout/MainLayout';
import { ActionBar } from '@/components/ActionBar/ActionBar';
import { DataTable } from '@/components/DataTable/DataTable';
import { ConfirmDialog } from '@/components/ConfirmDialog/ConfirmDialog';
import { LoadingSpinner } from '@/components/LoadingSpinner/LoadingSpinner';
import { useRaces } from '@/hooks/useRaces';
import { formatDate } from '@/utils/formatDate';

const WEATHER_LABELS = { sunny: 'Soleado', cloudy: 'Nublado', rainy: 'Lluvioso', night: 'Nocturno' };

const RacesPage = () => {
  const {
    races, scoreConfigs, loading,
    showCreateModal, setShowCreateModal,
    createForm, handleCreateChange, handleCreateSave, isCreateValid,
    confirmDeleteId, setConfirmDeleteId,
    handleRowClick, handleDelete,
  } = useRaces();

  const columns = [
    { key: 'name', label: 'Nombre', render: (row) => <strong>{row.name}</strong> },
    { key: 'date', label: 'Fecha', render: (row) => formatDate(row.date) },
    { key: 'weather', label: 'Clima', render: (row) => WEATHER_LABELS[row.weather] || row.weather },
    { key: 'totalLaps', label: 'Vueltas' },
    { key: 'participantCount', label: 'Participantes' },
    {
      key: 'status',
      label: 'Estado',
      render: (row) => (
        <span className={`badge ${row.status === 'completed' ? 'bg-success' : 'bg-warning text-dark'}`}>
          {row.status === 'completed' ? 'Finalizada' : 'Programada'}
        </span>
      ),
    },
  ];

  const actions = [
    { key: 'view', icon: 'bi-eye', variant: 'outline-light', label: 'Ver', onClick: handleRowClick },
    { key: 'delete', icon: 'bi-trash', variant: 'outline-danger', label: 'Eliminar', onClick: (row) => setConfirmDeleteId(row._id) },
  ];

  return (
    <MainLayout>
      <ActionBar title="Carreras" buttonLabel="Nueva Carrera" onButtonClick={() => setShowCreateModal(true)} />
      {loading ? <LoadingSpinner /> : (
        <DataTable
          columns={columns}
          data={races}
          actions={actions}
          onRowClick={handleRowClick}
          emptyMessage="No hay carreras registradas"
        />
      )}

      <Modal show={showCreateModal} onHide={() => setShowCreateModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Nueva Carrera</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Nombre</Form.Label>
            <Form.Control value={createForm.name} onChange={handleCreateChange('name')} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Fecha</Form.Label>
            <Form.Control type="date" value={createForm.date} onChange={handleCreateChange('date')} />
          </Form.Group>
          <Row>
            <Col>
              <Form.Group className="mb-3">
                <Form.Label>Clima</Form.Label>
                <Form.Select value={createForm.weather} onChange={handleCreateChange('weather')}>
                  <option value="sunny">Soleado</option>
                  <option value="cloudy">Nublado</option>
                  <option value="rainy">Lluvioso</option>
                  <option value="night">Nocturno</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col>
              <Form.Group className="mb-3">
                <Form.Label>Total de Vueltas</Form.Label>
                <Form.Control type="number" value={createForm.totalLaps} onChange={handleCreateChange('totalLaps')} />
              </Form.Group>
            </Col>
          </Row>
          <Form.Group className="mb-3">
            <Form.Label>Config. de Puntaje</Form.Label>
            <Form.Select value={createForm.scoreConfig} onChange={handleCreateChange('scoreConfig')}>
              <option value="">Default</option>
              {scoreConfigs.map((sc) => (
                <option key={sc._id} value={sc._id}>{sc.name}</option>
              ))}
            </Form.Select>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-light" onClick={() => setShowCreateModal(false)}>Cancelar</Button>
          <Button variant="primary" onClick={handleCreateSave} disabled={!isCreateValid}>Guardar</Button>
        </Modal.Footer>
      </Modal>

      <ConfirmDialog
        show={!!confirmDeleteId}
        onHide={() => setConfirmDeleteId(null)}
        onConfirm={handleDelete}
        message="¿Estás seguro de que deseas eliminar esta carrera?"
      />
    </MainLayout>
  );
};

export default RacesPage;
