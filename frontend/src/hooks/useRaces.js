import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchRaces, createRace, deleteRace } from '@/store/races/racesSlice';
import { fetchScoreConfigs } from '@/store/scoreConfigs/scoreConfigsSlice';

const EMPTY_FORM = { name: '', date: '', weather: 'sunny', totalLaps: 20, scoreConfig: '' };

export const useRaces = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: races, loading } = useSelector((s) => s.races);
  const { items: scoreConfigs } = useSelector((s) => s.scoreConfigs);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createForm, setCreateForm] = useState(EMPTY_FORM);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  useEffect(() => {
    dispatch(fetchRaces());
    dispatch(fetchScoreConfigs());
  }, [dispatch]);

  const handleCreateChange = (field) => (e) => setCreateForm({ ...createForm, [field]: e.target.value });

  const handleCreateSave = async () => {
    const data = { ...createForm, totalLaps: Number(createForm.totalLaps), scoreConfig: createForm.scoreConfig || undefined };
    await dispatch(createRace(data));
    setShowCreateModal(false);
    setCreateForm(EMPTY_FORM);
    dispatch(fetchRaces());
  };

  const handleRowClick = (race) => navigate(`/races/${race._id}`);

  const handleDelete = async () => {
    if (confirmDeleteId) {
      await dispatch(deleteRace(confirmDeleteId));
      setConfirmDeleteId(null);
    }
  };

  const isCreateValid = createForm.name.trim().length > 0 && createForm.date;

  return {
    races,
    scoreConfigs,
    loading,
    showCreateModal,
    setShowCreateModal,
    createForm,
    handleCreateChange,
    handleCreateSave,
    isCreateValid,
    confirmDeleteId,
    setConfirmDeleteId,
    handleRowClick,
    handleDelete,
  };
};
