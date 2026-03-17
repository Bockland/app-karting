import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchPilots, deletePilot } from '@/store/pilots/pilotsSlice';
import { fetchTeams } from '@/store/teams/teamsSlice';

export const usePilots = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: pilots, loading } = useSelector((s) => s.pilots);
  const { items: teams } = useSelector((s) => s.teams);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  useEffect(() => {
    dispatch(fetchPilots());
    dispatch(fetchTeams());
  }, [dispatch]);

  const handleEdit = (pilot) => navigate(`/pilots/${pilot._id}/edit`);
  const handleCreate = () => navigate('/pilots/new');

  const handleDelete = async () => {
    if (confirmDeleteId) {
      await dispatch(deletePilot(confirmDeleteId));
      setConfirmDeleteId(null);
    }
  };

  return {
    pilots,
    teams,
    loading,
    confirmDeleteId,
    setConfirmDeleteId,
    handleEdit,
    handleCreate,
    handleDelete,
  };
};
