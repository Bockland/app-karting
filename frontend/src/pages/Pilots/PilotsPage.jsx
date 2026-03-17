import { MainLayout } from '@/layouts/MainLayout/MainLayout';
import { ActionBar } from '@/components/ActionBar/ActionBar';
import { DataTable } from '@/components/DataTable/DataTable';
import { ConfirmDialog } from '@/components/ConfirmDialog/ConfirmDialog';
import { LoadingSpinner } from '@/components/LoadingSpinner/LoadingSpinner';
import { usePilots } from '@/hooks/usePilots';

const PilotsPage = () => {
  const {
    pilots, loading, confirmDeleteId, setConfirmDeleteId,
    handleEdit, handleCreate, handleDelete,
  } = usePilots();

  const columns = [
    { key: 'fullName', label: 'Nombre', render: (row) => <strong>{row.fullName}</strong> },
    { key: 'nickname', label: 'Apodo' },
    { key: 'age', label: 'Edad' },
    {
      key: 'team',
      label: 'Equipo',
      render: (row) => row.team ? (
        <span
          className="badge badge-module"
          style={{ backgroundColor: row.team.primaryColor }}
        >
          {row.team.name}
        </span>
      ) : '—',
    },
  ];

  const actions = [
    { key: 'edit', icon: 'bi-pencil', variant: 'outline-light', label: 'Editar', onClick: handleEdit },
    { key: 'delete', icon: 'bi-trash', variant: 'outline-danger', label: 'Eliminar', onClick: (row) => setConfirmDeleteId(row._id) },
  ];

  return (
    <MainLayout>
      <ActionBar title="Pilotos" buttonLabel="Nuevo Piloto" onButtonClick={handleCreate} />
      {loading ? <LoadingSpinner /> : (
        <DataTable columns={columns} data={pilots} actions={actions} emptyMessage="No hay pilotos registrados" />
      )}
      <ConfirmDialog
        show={!!confirmDeleteId}
        onHide={() => setConfirmDeleteId(null)}
        onConfirm={handleDelete}
        message="¿Estás seguro de que deseas eliminar este piloto?"
      />
    </MainLayout>
  );
};

export default PilotsPage;
