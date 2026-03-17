import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchRaceById, updateRace, updateParticipants,
  finalizeRace, fetchRaceResults, clearCurrent, deleteRace,
} from '@/store/races/racesSlice';
import { fetchPilots } from '@/store/pilots/pilotsSlice';
import { fetchScoreConfigs } from '@/store/scoreConfigs/scoreConfigsSlice';

const WEATHER_LABELS = { sunny: 'Soleado', cloudy: 'Nublado', rainy: 'Lluvioso', night: 'Nocturno' };

export const useRaceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { current: race, results, loading } = useSelector((s) => s.races);
  const { items: allPilots } = useSelector((s) => s.pilots);
  const { items: scoreConfigs } = useSelector((s) => s.scoreConfigs);

  const [editForm, setEditForm] = useState(null);
  const [localParticipants, setLocalParticipants] = useState([]);
  const [addPilotOpen, setAddPilotOpen] = useState(false);
  const [selectedPilot, setSelectedPilot] = useState('');
  const [confirmFinalize, setConfirmFinalize] = useState(false);
  const [saving, setSaving] = useState(false);
  const [lapModalPilotIdx, setLapModalPilotIdx] = useState(null);
  const [viewLapsPilotIdx, setViewLapsPilotIdx] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    dispatch(fetchRaceById(id));
    dispatch(fetchPilots());
    dispatch(fetchScoreConfigs());
    return () => dispatch(clearCurrent());
  }, [dispatch, id]);

  useEffect(() => {
    if (race) {
      setEditForm({
        name: race.name, date: race.date?.split('T')[0] || '',
        weather: race.weather, totalLaps: race.totalLaps,
        scoreConfig: race.scoreConfig?._id || '',
      });
      setLocalParticipants(race.participants || []);
      if (race.status === 'completed') dispatch(fetchRaceResults(id));
    }
  }, [race, dispatch, id]);

  const isCompleted = race?.status === 'completed';

  const availablePilots = allPilots.filter(
    (p) => !localParticipants.some((lp) => (lp.pilot?._id || lp.pilot) === p._id)
  );

  const handleEditFormChange = (field) => (e) => setEditForm({ ...editForm, [field]: e.target.value });

  const handleSaveRaceInfo = async () => {
    setSaving(true);
    const data = { ...editForm, totalLaps: Number(editForm.totalLaps), scoreConfig: editForm.scoreConfig || undefined };
    await dispatch(updateRace({ id, data }));
    setSaving(false);
  };

  const handleAddPilot = () => {
    if (!selectedPilot) return;
    const pilot = allPilots.find((p) => p._id === selectedPilot);
    const totalLaps = editForm?.totalLaps || race?.totalLaps || 20;
    const laps = Array.from({ length: totalLaps }, (_, i) => ({ number: i + 1, time: '0:00.000' }));
    const newParticipant = {
      pilot,
      position: localParticipants.length + 1,
      laps,
      bestLap: '0:00.000', totalTime: '0:00.000', averageLap: '0:00.000', completedLaps: 0,
    };
    setLocalParticipants([...localParticipants, newParticipant]);
    setSelectedPilot('');
    setAddPilotOpen(false);
  };

  const handleRemovePilot = (pilotId) => {
    const updated = localParticipants
      .filter((p) => (p.pilot?._id || p.pilot) !== pilotId)
      .map((p, i) => ({ ...p, position: i + 1 }));
    setLocalParticipants(updated);
  };

  const parseTime = (timeStr) => {
    if (!timeStr || timeStr === '0:00.000') return 0;
    const parts = timeStr.split(':');
    if (parts.length === 2) {
      const min = parseInt(parts[0], 10);
      const [sec, ms] = parts[1].split('.');
      return (min * 60 * 1000) + (parseInt(sec, 10) * 1000) + parseInt((ms || '0').padEnd(3, '0'), 10);
    }
    return 0;
  };

  const formatTime = (ms) => {
    if (ms <= 0) return '0:00.000';
    const min = Math.floor(ms / 60000);
    const sec = Math.floor((ms % 60000) / 1000);
    const millis = ms % 1000;
    return `${min}:${sec.toString().padStart(2, '0')}.${millis.toString().padStart(3, '0')}`;
  };

  const handleLapsSave = (participantIdx, laps) => {
    const updated = [...localParticipants];
    const participant = { ...updated[participantIdx] };
    participant.laps = laps;

    const validTimes = laps.map((l) => parseTime(l.time)).filter((t) => t > 0);
    participant.completedLaps = validTimes.length;
    participant.bestLap = validTimes.length > 0 ? formatTime(Math.min(...validTimes)) : '0:00.000';
    participant.totalTime = validTimes.length > 0 ? formatTime(validTimes.reduce((a, b) => a + b, 0)) : '0:00.000';
    participant.averageLap = validTimes.length > 0 ? formatTime(Math.round(validTimes.reduce((a, b) => a + b, 0) / validTimes.length)) : '0:00.000';

    updated[participantIdx] = participant;
    setLocalParticipants(updated);
  };

  const handleDragEnd = useCallback((result) => {
    if (!result.destination) return;
    const items = Array.from(localParticipants);
    const [reordered] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reordered);
    setLocalParticipants(items.map((p, i) => ({ ...p, position: i + 1 })));
  }, [localParticipants]);

  const handleSaveParticipants = async () => {
    setSaving(true);
    const participantsData = localParticipants.map((p) => ({
      pilot: p.pilot?._id || p.pilot,
      position: p.position,
      laps: p.laps,
      bestLap: p.bestLap,
      totalTime: p.totalTime,
      averageLap: p.averageLap,
      completedLaps: p.completedLaps,
    }));
    await dispatch(updateParticipants({ id, participants: participantsData }));
    setSaving(false);
  };

  const handleFinalize = async () => {
    setSaving(true);
    await handleSaveParticipants();
    await dispatch(finalizeRace(id));
    setConfirmFinalize(false);
    setSaving(false);
  };

  const handleDeleteRace = async () => {
    await dispatch(deleteRace(id));
    setConfirmDelete(false);
    navigate('/races');
  };

  const getPilotName = (p) => p.pilot?.fullName || p.pilot?.nickname || 'Piloto';
  const getPilotTeamColor = (p) => p.pilot?.team?.primaryColor || '#666';

  return {
    race,
    results,
    loading,
    editForm,
    localParticipants,
    addPilotOpen,
    setAddPilotOpen,
    selectedPilot,
    setSelectedPilot,
    confirmFinalize,
    setConfirmFinalize,
    confirmDelete,
    setConfirmDelete,
    saving,
    isCompleted,
    availablePilots,
    scoreConfigs,
    lapModalPilotIdx,
    setLapModalPilotIdx,
    viewLapsPilotIdx,
    setViewLapsPilotIdx,
    WEATHER_LABELS,
    handleEditFormChange,
    handleSaveRaceInfo,
    handleAddPilot,
    handleRemovePilot,
    handleLapsSave,
    handleDragEnd,
    handleSaveParticipants,
    handleFinalize,
    handleDeleteRace,
    getPilotName,
    getPilotTeamColor,
    navigate,
  };
};
