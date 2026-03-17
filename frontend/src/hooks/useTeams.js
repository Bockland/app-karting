import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchTeams, deleteTeam } from '@/store/teams/teamsSlice';

export const useTeams = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: teams, loading } = useSelector((s) => s.teams);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  useEffect(() => { dispatch(fetchTeams()); }, [dispatch]);

  const handleEdit = (team) => navigate(`/teams/${team._id}/edit`);
  const handleCreate = () => navigate('/teams/new');

  const handleDelete = async () => {
    if (confirmDeleteId) {
      await dispatch(deleteTeam(confirmDeleteId));
      setConfirmDeleteId(null);
    }
  };

  return {
    teams,
    loading,
    confirmDeleteId,
    setConfirmDeleteId,
    handleEdit,
    handleCreate,
    handleDelete,
  };
};
