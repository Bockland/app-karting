import Spinner from 'react-bootstrap/Spinner';
import { spinnerStyles } from './LoadingSpinner.styles';

export const LoadingSpinner = ({ text = 'Cargando...' }) => {
  return (
    <div style={spinnerStyles.container}>
      <Spinner animation="border" role="status" className="spinner-f1" />
      {text && <span style={spinnerStyles.text}>{text}</span>}
    </div>
  );
};
