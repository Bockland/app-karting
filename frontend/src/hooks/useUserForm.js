import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { createUser, updateUser, fetchUsers } from '@/store/users/usersSlice';

const EMPTY_FORM = { name: '', email: '', password: '' };

export const useUserForm = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: users } = useSelector((s) => s.users);
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const isEdit = !!id;

  useEffect(() => {
    if (isEdit && users.length === 0) dispatch(fetchUsers());
  }, [dispatch, isEdit, users.length]);

  useEffect(() => {
    if (isEdit && users.length > 0) {
      const user = users.find((u) => u._id === id);
      if (user) {
        setForm({ name: user.name, email: user.email, password: '' });
      }
    }
  }, [isEdit, id, users]);

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSave = async () => {
    setLoading(true);
    if (isEdit) {
      const data = { name: form.name, email: form.email };
      if (form.password) data.password = form.password;
      await dispatch(updateUser({ id, data }));
    } else {
      await dispatch(createUser(form));
    }
    setLoading(false);
    navigate('/users');
  };

  const handleCancel = () => navigate('/users');
  const isValid = form.name.trim().length > 0 && form.email.trim().length > 0 && (isEdit || form.password.length > 0);

  return { form, loading, isEdit, isValid, handleChange, handleSave, handleCancel };
};
