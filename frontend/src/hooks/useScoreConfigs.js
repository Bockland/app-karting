import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchScoreConfigs, deleteScoreConfig } from '@/store/scoreConfigs/scoreConfigsSlice';

export const useScoreConfigs = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: configs, loading } = useSelector((s) => s.scoreConfigs);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  useEffect(() => { dispatch(fetchScoreConfigs()); }, [dispatch]);

  const handleEdit = (config) => navigate(`/score-configs/${config._id}/edit`);
  const handleCreate = () => navigate('/score-configs/new');

  const handleDelete = async () => {
    if (confirmDeleteId) {
      await dispatch(deleteScoreConfig(confirmDeleteId));
      setConfirmDeleteId(null);
    }
  };

  return {
    configs,
    loading,
    confirmDeleteId,
    setConfirmDeleteId,
    handleEdit,
    handleCreate,
    handleDelete,
  };
};
