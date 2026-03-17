import { useState, useEffect } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Alert from 'react-bootstrap/Alert';
import { lapTimesModalStyles } from './LapTimesModal.styles';

const FULL_TIME_REGEX = /^\d+:\d{2}\.\d{1,3}$/;
const SECONDS_ONLY_REGEX = /^\d+\.\d{1,3}$/;

const normalizeTime = (raw) => {
  if (FULL_TIME_REGEX.test(raw)) {
    const [minPart, rest] = raw.split(':');
    const [sec, ms] = rest.split('.');
    return `${minPart}:${sec.padStart(2, '0')}.${ms.padEnd(3, '0')}`;
  }
  if (SECONDS_ONLY_REGEX.test(raw)) {
    const [secStr, msStr] = raw.split('.');
    const totalSec = parseInt(secStr, 10);
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    return `${min}:${sec.toString().padStart(2, '0')}.${msStr.padEnd(3, '0')}`;
  }
  return null;
};

export const LapTimesModal = ({ show, onHide, onSave, pilotName, existingLaps = [] }) => {
  const [text, setText] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    if (show) {
      const existing = existingLaps
        .filter((lap) => lap.time && lap.time !== '0:00.000')
        .map((lap) => lap.time)
        .join('\n');
      setText(existing);
      setError(null);
    }
  }, [show, existingLaps]);

  const handleSave = () => {
    const lines = text.split('\n')
      .map((l) => l.trim().replace(/,+$/, '').trim())
      .filter((l) => l.length > 0);

    if (lines.length === 0) {
      setError('Ingresa al menos un tiempo de vuelta.');
      return;
    }

    const normalized = [];
    const invalid = [];
    for (const line of lines) {
      const result = normalizeTime(line);
      if (result) {
        normalized.push(result);
      } else {
        invalid.push(line);
      }
    }

    if (invalid.length > 0) {
      setError(`Formato inválido en: ${invalid.join(', ')}. Usa 0:00.000 o 00.000`);
      return;
    }

    const laps = normalized.map((time, idx) => ({
      number: idx + 1,
      time,
    }));

    onSave(laps);
    onHide();
  };

  return (
    <Modal show={show} onHide={onHide} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>
          <i className="bi bi-stopwatch me-2" />
          Tiempos de Vuelta — {pilotName}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p style={lapTimesModalStyles.hint}>
          Ingresa un tiempo por línea con el formato <code>0:00.000</code> o <code>00.000</code>
        </p>
        {error && <Alert variant="danger" className="py-2">{error}</Alert>}
        <Form.Control
          as="textarea"
          rows={12}
          value={text}
          onChange={(e) => { setText(e.target.value); setError(null); }}
          placeholder={"1:23.456\n49.428\n48.738\n1:02.012"}
          className="lap-time-input"
          style={lapTimesModalStyles.textarea}
        />
        <div style={lapTimesModalStyles.counter}>
          {text.split('\n').filter((l) => l.trim()).length} vueltas ingresadas
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="outline-light" onClick={onHide}>Cancelar</Button>
        <Button variant="primary" onClick={handleSave}>
          <i className="bi bi-check-lg me-1" />
          Guardar Tiempos
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
