import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { createTeam, updateTeam, fetchTeams } from '@/store/teams/teamsSlice';

const EMPTY_FORM = { name: '', primaryColor: '#000000', secondaryColor: '#ffffff', tertiaryColor: '#cccccc' };

export const useTeamForm = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: teams } = useSelector((s) => s.teams);
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const isEdit = !!id;

  useEffect(() => {
    if (isEdit && teams.length === 0) dispatch(fetchTeams());
  }, [dispatch, isEdit, teams.length]);

  useEffect(() => {
    if (isEdit && teams.length > 0) {
      const team = teams.find((t) => t._id === id);
      if (team) {
        setForm({
          name: team.name,
          primaryColor: team.primaryColor || '#000000',
          secondaryColor: team.secondaryColor || '#ffffff',
          tertiaryColor: team.tertiaryColor || '#cccccc',
        });
      }
    }
  }, [isEdit, id, teams]);

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSave = async () => {
    setLoading(true);
    if (isEdit) {
      await dispatch(updateTeam({ id, data: form }));
    } else {
      await dispatch(createTeam(form));
    }
    setLoading(false);
    navigate('/teams');
  };

  const handleCancel = () => navigate('/teams');
  const isValid = form.name.trim().length > 0;

  return { form, loading, isEdit, isValid, handleChange, handleSave, handleCancel };
};
