import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { createPilot, updatePilot, fetchPilots } from '@/store/pilots/pilotsSlice';
import { fetchTeams } from '@/store/teams/teamsSlice';
import { ApiClient } from '@/backend/ApiClient';

const EMPTY_FORM = { fullName: '', nickname: '', age: '', team: '' };
const api = new ApiClient();

export const usePilotForm = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: pilots } = useSelector((s) => s.pilots);
  const { items: teams } = useSelector((s) => s.teams);
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [pilotResults, setPilotResults] = useState([]);
  const [loadingResults, setLoadingResults] = useState(false);
  const isEdit = !!id;

  useEffect(() => {
    dispatch(fetchTeams());
    if (isEdit && pilots.length === 0) dispatch(fetchPilots());
  }, [dispatch, isEdit, pilots.length]);

  useEffect(() => {
    if (isEdit && pilots.length > 0) {
      const pilot = pilots.find((p) => p._id === id);
      if (pilot) {
        setForm({
          fullName: pilot.fullName,
          nickname: pilot.nickname || '',
          age: pilot.age || '',
          team: pilot.team?._id || '',
        });
      }
    }
  }, [isEdit, id, pilots]);

  useEffect(() => {
    if (isEdit && id) {
      setLoadingResults(true);
      api.get(`/race-results/pilot/${id}`)
        .then((res) => setPilotResults(res.data || []))
        .catch(() => setPilotResults([]))
        .finally(() => setLoadingResults(false));
    }
  }, [isEdit, id]);

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSave = async () => {
    setLoading(true);
    const data = { ...form, age: Number(form.age) || 0, team: form.team || null };
    if (isEdit) {
      await dispatch(updatePilot({ id, data }));
    } else {
      await dispatch(createPilot(data));
    }
    setLoading(false);
    navigate('/pilots');
  };

  const handleCancel = () => navigate('/pilots');

  const isValid = form.fullName.trim().length > 0;

  return {
    form,
    teams,
    loading,
    isEdit,
    isValid,
    pilotResults,
    loadingResults,
    handleChange,
    handleSave,
    handleCancel,
  };
};
