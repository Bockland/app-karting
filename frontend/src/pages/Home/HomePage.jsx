import { Typography } from '@mui/material';
import { MainLayout } from '@/layouts/MainLayout/MainLayout';

const HomePage = () => {
  return (
    <MainLayout>
      <Typography variant="h3" gutterBottom>
        Bienvenido
      </Typography>
      <Typography variant="body1">
        Tu proyecto esta listo para desarrollar.
      </Typography>
    </MainLayout>
  );
};

export default HomePage;
