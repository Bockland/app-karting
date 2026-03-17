import Button from 'react-bootstrap/Button';
import { actionBarStyles } from './ActionBar.styles';

export const ActionBar = ({ title, buttonLabel, onButtonClick, buttonIcon = 'bi-plus-lg', variant = 'primary' }) => {
  return (
    <div style={actionBarStyles.container}>
      <h4 className="page-title mb-0">{title}</h4>
      {buttonLabel && (
        <Button variant={variant} onClick={onButtonClick} className="d-flex align-items-center gap-2">
          <i className={`bi ${buttonIcon}`} />
          {buttonLabel}
        </Button>
      )}
    </div>
  );
};
