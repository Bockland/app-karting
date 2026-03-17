import { MainLayout } from '@/layouts/MainLayout/MainLayout';
import { ActionBar } from '@/components/ActionBar/ActionBar';
import { DataTable } from '@/components/DataTable/DataTable';
import { ConfirmDialog } from '@/components/ConfirmDialog/ConfirmDialog';
import { LoadingSpinner } from '@/components/LoadingSpinner/LoadingSpinner';
import { useUsers } from '@/hooks/useUsers';

const UsersPage = () => {
  const {
    users, loading, confirmDeleteId, setConfirmDeleteId,
    handleEdit, handleCreate, handleDelete,
  } = useUsers();

  const columns = [
    { key: 'name', label: 'Nombre', render: (row) => <strong>{row.name}</strong> },
    { key: 'email', label: 'Email' },
    {
      key: 'createdAt',
      label: 'Registrado',
      render: (row) => row.createdAt ? new Date(row.createdAt).toLocaleDateString('es-MX') : '—',
    },
  ];

  const actions = [
    { key: 'edit', icon: 'bi-pencil', variant: 'outline-light', label: 'Editar', onClick: handleEdit },
    { key: 'delete', icon: 'bi-trash', variant: 'outline-danger', label: 'Eliminar', onClick: (row) => setConfirmDeleteId(row._id) },
  ];

  return (
    <MainLayout>
      <ActionBar title="Usuarios" buttonLabel="Nuevo Usuario" onButtonClick={handleCreate} />
      {loading ? <LoadingSpinner /> : (
        <DataTable columns={columns} data={users} actions={actions} emptyMessage="No hay usuarios registrados" />
      )}
      <ConfirmDialog
        show={!!confirmDeleteId}
        onHide={() => setConfirmDeleteId(null)}
        onConfirm={handleDelete}
        message="¿Estás seguro de que deseas eliminar este usuario?"
      />
    </MainLayout>
  );
};

export default UsersPage;
