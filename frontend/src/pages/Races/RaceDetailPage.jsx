import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import Modal from 'react-bootstrap/Modal';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Spinner from 'react-bootstrap/Spinner';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { MainLayout } from '@/layouts/MainLayout/MainLayout';
import { LoadingSpinner } from '@/components/LoadingSpinner/LoadingSpinner';
import { LapTimesModal } from '@/components/LapTimesModal/LapTimesModal';
import { ConfirmDialog } from '@/components/ConfirmDialog/ConfirmDialog';
import { useRaceDetail } from '@/hooks/useRaceDetail';

const RaceDetailPage = () => {
  const {
    race, results, loading, editForm, localParticipants,
    addPilotOpen, setAddPilotOpen, selectedPilot, setSelectedPilot,
    confirmFinalize, setConfirmFinalize,
    confirmDelete, setConfirmDelete,
    saving, isCompleted,
    availablePilots, scoreConfigs,
    lapModalPilotIdx, setLapModalPilotIdx,
    viewLapsPilotIdx, setViewLapsPilotIdx,
    WEATHER_LABELS, handleEditFormChange, handleSaveRaceInfo,
    handleAddPilot, handleRemovePilot, handleLapsSave,
    handleDragEnd, handleSaveParticipants, handleFinalize,
    handleDeleteRace, getPilotName, getPilotTeamColor, navigate,
  } = useRaceDetail();

  if (loading || !race || !editForm) {
    return <MainLayout><LoadingSpinner /></MainLayout>;
  }

  return (
    <MainLayout>
      <div className="d-flex align-items-center gap-3 mb-4">
        <Button variant="outline-light" size="sm" onClick={() => navigate('/races')}>
          <i className="bi bi-arrow-left" />
        </Button>
        <h4 className="page-title mb-0 flex-grow-1">{race.name}</h4>
        <span className={`badge ${isCompleted ? 'bg-success' : 'bg-warning text-dark'}`}>
          {isCompleted ? 'Finalizada' : 'Programada'}
        </span>
        <Button variant="outline-danger" size="sm" onClick={() => setConfirmDelete(true)} title="Eliminar carrera">
          <i className="bi bi-trash me-1" /> Eliminar
        </Button>
      </div>

      <Card className="mb-4">
        <Card.Body>
          <h6 className="font-display text-uppercase mb-3" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Información de la Carrera
          </h6>
          <Row className="g-3">
            <Col xs={12} sm={6} md={3}>
              <Form.Group>
                <Form.Label>Nombre</Form.Label>
                <Form.Control size="sm" value={editForm.name} disabled={isCompleted} onChange={handleEditFormChange('name')} />
              </Form.Group>
            </Col>
            <Col xs={12} sm={6} md={3}>
              <Form.Group>
                <Form.Label>Fecha</Form.Label>
                <Form.Control size="sm" type="date" value={editForm.date} disabled={isCompleted} onChange={handleEditFormChange('date')} />
              </Form.Group>
            </Col>
            <Col xs={12} sm={6} md={2}>
              <Form.Group>
                <Form.Label>Clima</Form.Label>
                <Form.Select size="sm" value={editForm.weather} disabled={isCompleted} onChange={handleEditFormChange('weather')}>
                  {Object.entries(WEATHER_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col xs={12} sm={6} md={2}>
              <Form.Group>
                <Form.Label>Vueltas</Form.Label>
                <Form.Control size="sm" type="number" value={editForm.totalLaps} disabled={isCompleted} onChange={handleEditFormChange('totalLaps')} />
              </Form.Group>
            </Col>
            <Col xs={12} sm={6} md={2}>
              <Form.Group>
                <Form.Label>Config. Puntaje</Form.Label>
                <Form.Select size="sm" value={editForm.scoreConfig} disabled={isCompleted} onChange={handleEditFormChange('scoreConfig')}>
                  <option value="">Default</option>
                  {scoreConfigs.map((sc) => <option key={sc._id} value={sc._id}>{sc.name}</option>)}
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
          {!isCompleted && (
            <div className="d-flex justify-content-end mt-3">
              <Button variant="outline-primary" size="sm" onClick={handleSaveRaceInfo} disabled={saving}>
                <i className="bi bi-save me-1" /> Guardar Info
              </Button>
            </div>
          )}
        </Card.Body>
      </Card>

      <Card className="mb-4">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h6 className="font-display text-uppercase mb-0" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Participantes ({localParticipants.length})
            </h6>
            {!isCompleted && (
              <div className="d-flex gap-2">
                <Button variant="outline-light" size="sm" onClick={() => setAddPilotOpen(true)} disabled={availablePilots.length === 0}>
                  <i className="bi bi-plus-lg me-1" /> Agregar
                </Button>
                <Button variant="outline-primary" size="sm" onClick={handleSaveParticipants} disabled={saving}>
                  <i className="bi bi-save me-1" /> Guardar
                </Button>
                <Button variant="success" size="sm" onClick={() => setConfirmFinalize(true)} disabled={localParticipants.length === 0}>
                  <i className="bi bi-flag-fill me-1" /> Finalizar
                </Button>
              </div>
            )}
          </div>

          <div style={{ borderRadius: 'var(--border-radius)', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
            <Table hover responsive size="sm" className="mb-0">
              <thead>
                <tr>
                  {!isCompleted && <th style={{ width: 40 }}></th>}
                  <th style={{ width: 60 }}>Pos.</th>
                  <th>Piloto</th>
                  <th>Equipo</th>
                  <th>Vueltas</th>
                  <th>Mejor</th>
                  <th>Total</th>
                  <th>Promedio</th>
                  {isCompleted && <th>Puntos</th>}
                  <th style={{ width: 100 }}></th>
                </tr>
              </thead>
              <DragDropContext onDragEnd={handleDragEnd}>
                <Droppable droppableId="participants">
                  {(provided) => (
                    <tbody ref={provided.innerRef} {...provided.droppableProps}>
                      {localParticipants.map((p, idx) => {
                        const pilotId = p.pilot?._id || p.pilot;
                        const resultData = results.find((r) => (r.pilot?._id || r.pilot) === pilotId);
                        return (
                          <Draggable key={pilotId} draggableId={pilotId} index={idx} isDragDisabled={isCompleted}>
                            {(provided, snapshot) => (
                              <tr
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                style={{
                                  ...provided.draggableProps.style,
                                  borderLeft: `4px solid ${getPilotTeamColor(p)}`,
                                  backgroundColor: snapshot.isDragging ? 'rgba(255,255,255,0.04)' : undefined,
                                }}
                              >
                                {!isCompleted && (
                                  <td {...provided.dragHandleProps} style={{ cursor: 'grab', color: 'var(--text-muted)' }}>
                                    <i className="bi bi-grip-vertical" />
                                  </td>
                                )}
                                <td>
                                  <span className={`badge ${p.position <= 3 ? 'bg-primary' : 'bg-secondary'}`} style={{ minWidth: 28 }}>
                                    {p.position}
                                  </span>
                                </td>
                                <td><strong>{getPilotName(p)}</strong></td>
                                <td>
                                  {p.pilot?.team ? (
                                    <span className="badge badge-module" style={{ backgroundColor: p.pilot.team.primaryColor }}>
                                      {p.pilot.team.name}
                                    </span>
                                  ) : '—'}
                                </td>
                                <td>{p.completedLaps || p.laps?.filter((l) => l.time !== '0:00.000').length || 0}</td>
                                <td className="monospace">{p.bestLap !== '0:00.000' ? p.bestLap : '—'}</td>
                                <td className="monospace">{p.totalTime !== '0:00.000' ? p.totalTime : '—'}</td>
                                <td className="monospace">{p.averageLap !== '0:00.000' ? p.averageLap : '—'}</td>
                                {isCompleted && (
                                  <td>
                                    <strong>{resultData?.points || 0}</strong>
                                    {resultData?.hasFastestLap && <span className="badge bg-danger ms-1" style={{ fontSize: '0.6rem' }}>VR</span>}
                                    {resultData?.hasBestAverage && <span className="badge bg-info ms-1" style={{ fontSize: '0.6rem' }}>MP</span>}
                                  </td>
                                )}
                                <td>
                                  <div className="d-flex gap-1">
                                    <Button variant="outline-light" size="sm" onClick={() => setViewLapsPilotIdx(idx)} title="Ver vueltas">
                                      <i className="bi bi-list-ol" />
                                    </Button>
                                    {!isCompleted && (
                                      <>
                                        <Button variant="outline-light" size="sm" onClick={() => setLapModalPilotIdx(idx)} title="Cargar tiempos">
                                          <i className="bi bi-stopwatch" />
                                        </Button>
                                        <Button variant="outline-danger" size="sm" onClick={() => handleRemovePilot(pilotId)} title="Remover">
                                          <i className="bi bi-x-lg" />
                                        </Button>
                                      </>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            )}
                          </Draggable>
                        );
                      })}
                      {provided.placeholder}
                      {localParticipants.length === 0 && (
                        <tr><td colSpan={10} className="text-center py-4" style={{ color: 'var(--text-muted)' }}>No hay participantes</td></tr>
                      )}
                    </tbody>
                  )}
                </Droppable>
              </DragDropContext>
            </Table>
          </div>
        </Card.Body>
      </Card>

      <Modal show={addPilotOpen} onHide={() => setAddPilotOpen(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Agregar Piloto</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Select value={selectedPilot} onChange={(e) => setSelectedPilot(e.target.value)}>
            <option value="">Seleccionar piloto...</option>
            {availablePilots.map((p) => (
              <option key={p._id} value={p._id}>
                {p.fullName} {p.nickname ? `(${p.nickname})` : ''} — {p.team?.name || 'Sin equipo'}
              </option>
            ))}
          </Form.Select>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-light" onClick={() => setAddPilotOpen(false)}>Cancelar</Button>
          <Button variant="primary" onClick={handleAddPilot} disabled={!selectedPilot}>Agregar</Button>
        </Modal.Footer>
      </Modal>

      {lapModalPilotIdx !== null && (
        <LapTimesModal
          show={lapModalPilotIdx !== null}
          onHide={() => setLapModalPilotIdx(null)}
          onSave={(laps) => handleLapsSave(lapModalPilotIdx, laps)}
          pilotName={getPilotName(localParticipants[lapModalPilotIdx])}
          existingLaps={localParticipants[lapModalPilotIdx]?.laps || []}
        />
      )}

      {viewLapsPilotIdx !== null && (() => {
        const participant = localParticipants[viewLapsPilotIdx];
        const laps = participant?.laps || [];
        const validLaps = laps.filter((l) => l.time && l.time !== '0:00.000');
        const totalLaps = editForm?.totalLaps || race?.totalLaps || 0;
        return (
          <Modal show centered size="lg" onHide={() => setViewLapsPilotIdx(null)}>
            <Modal.Header closeButton>
              <Modal.Title>
                <i className="bi bi-list-ol me-2" />
                Vueltas — {getPilotName(participant)}
              </Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <div className="d-flex justify-content-between mb-3">
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                  {validLaps.length} de {totalLaps} vueltas completadas
                </span>
                {validLaps.length < totalLaps && (
                  <span className="badge bg-warning text-dark">
                    {totalLaps - validLaps.length} vueltas sin registrar
                  </span>
                )}
              </div>
              {validLaps.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>No hay tiempos cargados para este participante.</p>
              ) : (
                <Row className="g-2">
                  {[0, 1, 2].map((col) => {
                    const colSize = Math.ceil(validLaps.length / 3);
                    const colLaps = validLaps.slice(col * colSize, (col + 1) * colSize);
                    if (colLaps.length === 0) return null;
                    return (
                      <Col xs={4} key={col}>
                        <div style={{ borderRadius: 'var(--border-radius)', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                          <Table hover size="sm" className="mb-0">
                            <thead>
                              <tr>
                                <th style={{ width: 50 }}>#</th>
                                <th>Tiempo</th>
                              </tr>
                            </thead>
                            <tbody>
                              {colLaps.map((lap) => (
                                <tr key={lap.number}>
                                  <td><span className="badge bg-secondary">{lap.number}</span></td>
                                  <td className="monospace">{lap.time}</td>
                                </tr>
                              ))}
                            </tbody>
                          </Table>
                        </div>
                      </Col>
                    );
                  })}
                </Row>
              )}
            </Modal.Body>
            <Modal.Footer>
              <Button variant="outline-light" onClick={() => setViewLapsPilotIdx(null)}>Cerrar</Button>
            </Modal.Footer>
          </Modal>
        );
      })()}

      <ConfirmDialog
        show={confirmFinalize}
        onHide={() => setConfirmFinalize(false)}
        onConfirm={handleFinalize}
        title="Finalizar Carrera"
        message="¿Estás seguro de que deseas finalizar la carrera? Se calcularán los puntos y no se podrán modificar después."
        confirmLabel={saving ? 'Finalizando...' : 'Finalizar'}
        confirmVariant="success"
      />

      <ConfirmDialog
        show={confirmDelete}
        onHide={() => setConfirmDelete(false)}
        onConfirm={handleDeleteRace}
        title="Eliminar Carrera"
        message="¿Estás seguro de que deseas eliminar esta carrera? Se eliminarán también todos los resultados asociados. Esta acción no se puede deshacer."
        confirmLabel="Eliminar"
        confirmVariant="danger"
      />
    </MainLayout>
  );
};

export default RaceDetailPage;
