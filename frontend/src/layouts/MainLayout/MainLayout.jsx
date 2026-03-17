import { Box } from '@mui/material';
import { layoutStyles } from './MainLayout.styles';

export const MainLayout = ({ children }) => {
  return (
    <Box sx={layoutStyles.root}>
      <Box sx={layoutStyles.header}>Header</Box>
      <Box sx={layoutStyles.content}>{children}</Box>
      <Box sx={layoutStyles.footer}>Footer</Box>
    </Box>
  );
};
