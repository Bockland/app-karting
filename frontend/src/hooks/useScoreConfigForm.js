import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { createScoreConfig, updateScoreConfig, fetchScoreConfigs } from '@/store/scoreConfigs/scoreConfigsSlice';

const EMPTY_FORM = {
  name: '', description: '', scoringSystem: 'dynamic',
  positionPoints: { first: 25, second: 18, third: 15, fourth: 12, fifth: 10, sixth: 8, seventh: 6, eighth: 4, ninth: 2, tenth: 1 },
  fastestLapPoints: 1, bestAveragePoints: 1, isDefault: false,
  podiumBonuses: { first: 5, second: 3, third: 1 },
};

export const useScoreConfigForm = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: configs } = useSelector((s) => s.scoreConfigs);
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const isEdit = !!id;

  useEffect(() => {
    if (isEdit && configs.length === 0) dispatch(fetchScoreConfigs());
  }, [dispatch, isEdit, configs.length]);

  useEffect(() => {
    if (isEdit && configs.length > 0) {
      const config = configs.find((c) => c._id === id);
      if (config) {
        setForm({
          name: config.name,
          description: config.description || '',
          scoringSystem: config.scoringSystem,
          positionPoints: { ...EMPTY_FORM.positionPoints, ...config.positionPoints },
          fastestLapPoints: config.fastestLapPoints,
          bestAveragePoints: config.bestAveragePoints,
          isDefault: config.isDefault,
          podiumBonuses: { ...EMPTY_FORM.podiumBonuses, ...config.podiumBonuses },
        });
      }
    }
  }, [isEdit, id, configs]);

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handlePositionPointsChange = (key) => (e) =>
    setForm({ ...form, positionPoints: { ...form.positionPoints, [key]: Number(e.target.value) } });

  const handlePodiumBonusChange = (key) => (e) =>
    setForm({ ...form, podiumBonuses: { ...form.podiumBonuses, [key]: Number(e.target.value) } });

  const handleSave = async () => {
    setLoading(true);
    if (isEdit) {
      await dispatch(updateScoreConfig({ id, data: form }));
    } else {
      await dispatch(createScoreConfig(form));
    }
    setLoading(false);
    navigate('/score-configs');
  };

  const handleCancel = () => navigate('/score-configs');
  const isValid = form.name.trim().length > 0;

  return {
    form, setForm, loading, isEdit, isValid,
    handleChange, handlePositionPointsChange, handlePodiumBonusChange,
    handleSave, handleCancel,
  };
};
