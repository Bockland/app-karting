import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchUsers, deleteUser } from '@/store/users/usersSlice';

export const useUsers = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: users, loading } = useSelector((s) => s.users);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  useEffect(() => { dispatch(fetchUsers()); }, [dispatch]);

  const handleEdit = (user) => navigate(`/users/${user._id}/edit`);
  const handleCreate = () => navigate('/users/new');

  const handleDelete = async () => {
    if (confirmDeleteId) {
      await dispatch(deleteUser(confirmDeleteId));
      setConfirmDeleteId(null);
    }
  };

  return {
    users,
    loading,
    confirmDeleteId,
    setConfirmDeleteId,
    handleEdit,
    handleCreate,
    handleDelete,
  };
};
