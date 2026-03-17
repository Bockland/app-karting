import { MainLayout } from '@/layouts/MainLayout/MainLayout';
import { ActionBar } from '@/components/ActionBar/ActionBar';
import { DataTable } from '@/components/DataTable/DataTable';
import { ConfirmDialog } from '@/components/ConfirmDialog/ConfirmDialog';
import { LoadingSpinner } from '@/components/LoadingSpinner/LoadingSpinner';
import { useTeams } from '@/hooks/useTeams';

const TeamsPage = () => {
  const {
    teams, loading, confirmDeleteId, setConfirmDeleteId,
    handleEdit, handleCreate, handleDelete,
  } = useTeams();

  const columns = [
    { key: 'name', label: 'Nombre', render: (row) => <strong>{row.name}</strong> },
    {
      key: 'colors',
      label: 'Colores',
      render: (row) => (
        <div className="d-flex gap-2">
          <span className="color-swatch" style={{ backgroundColor: row.primaryColor }} title="Primario" />
          <span className="color-swatch" style={{ backgroundColor: row.secondaryColor }} title="Secundario" />
          <span className="color-swatch" style={{ backgroundColor: row.tertiaryColor }} title="Terciario" />
        </div>
      ),
    },
  ];

  const actions = [
    { key: 'edit', icon: 'bi-pencil', variant: 'outline-light', label: 'Editar', onClick: handleEdit },
    { key: 'delete', icon: 'bi-trash', variant: 'outline-danger', label: 'Eliminar', onClick: (row) => setConfirmDeleteId(row._id) },
  ];

  return (
    <MainLayout>
      <ActionBar title="Equipos" buttonLabel="Nuevo Equipo" onButtonClick={handleCreate} />
      {loading ? <LoadingSpinner /> : (
        <DataTable columns={columns} data={teams} actions={actions} emptyMessage="No hay equipos registrados" />
      )}
      <ConfirmDialog
        show={!!confirmDeleteId}
        onHide={() => setConfirmDeleteId(null)}
        onConfirm={handleDelete}
        message="¿Estás seguro de que deseas eliminar este equipo?"
      />
    </MainLayout>
  );
};

export default TeamsPage;
