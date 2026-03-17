import { MainLayout } from '@/layouts/MainLayout/MainLayout';
import { ActionBar } from '@/components/ActionBar/ActionBar';
import { DataTable } from '@/components/DataTable/DataTable';
import { ConfirmDialog } from '@/components/ConfirmDialog/ConfirmDialog';
import { LoadingSpinner } from '@/components/LoadingSpinner/LoadingSpinner';
import { useScoreConfigs } from '@/hooks/useScoreConfigs';

const ScoreConfigsPage = () => {
  const {
    configs, loading, confirmDeleteId, setConfirmDeleteId,
    handleEdit, handleCreate, handleDelete,
  } = useScoreConfigs();

  const columns = [
    { key: 'name', label: 'Nombre', render: (row) => <strong>{row.name}</strong> },
    {
      key: 'scoringSystem',
      label: 'Sistema',
      render: (row) => (
        <span className={`badge ${row.scoringSystem === 'dynamic' ? 'bg-primary' : 'bg-secondary'}`}>
          {row.scoringSystem === 'dynamic' ? 'Dinámico' : 'Fijo'}
        </span>
      ),
    },
    { key: 'fastestLapPoints', label: 'Vuelta Rápida', render: (row) => `${row.fastestLapPoints} pts` },
    { key: 'bestAveragePoints', label: 'Mejor Promedio', render: (row) => `${row.bestAveragePoints} pts` },
    {
      key: 'isDefault',
      label: 'Default',
      render: (row) => row.isDefault ? <span className="badge bg-success">Default</span> : '—',
    },
  ];

  const actions = [
    { key: 'edit', icon: 'bi-pencil', variant: 'outline-light', label: 'Editar', onClick: handleEdit },
    { key: 'delete', icon: 'bi-trash', variant: 'outline-danger', label: 'Eliminar', onClick: (row) => setConfirmDeleteId(row._id) },
  ];

  return (
    <MainLayout>
      <ActionBar title="Configuraciones de Puntaje" buttonLabel="Nueva Config." onButtonClick={handleCreate} />
      {loading ? <LoadingSpinner /> : (
        <DataTable columns={columns} data={configs} actions={actions} emptyMessage="No hay configuraciones registradas" />
      )}
      <ConfirmDialog
        show={!!confirmDeleteId}
        onHide={() => setConfirmDeleteId(null)}
        onConfirm={handleDelete}
        message="¿Estás seguro de que deseas eliminar esta configuración?"
      />
    </MainLayout>
  );
};

export default ScoreConfigsPage;
