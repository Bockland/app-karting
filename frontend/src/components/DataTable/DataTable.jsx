import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import { dataTableStyles } from './DataTable.styles';

export const DataTable = ({ columns, data, actions, onRowClick, emptyMessage = 'No hay registros' }) => {
  return (
    <div style={dataTableStyles.wrapper}>
      <Table hover responsive>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} style={col.headerStyle} className={col.headerClass}>
                {col.label}
              </th>
            ))}
            {actions && <th className="text-end">Acciones</th>}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (actions ? 1 : 0)} className="text-center py-4" style={dataTableStyles.empty}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, idx) => (
              <tr
                key={row._id || idx}
                onClick={() => onRowClick?.(row)}
                style={onRowClick ? dataTableStyles.clickableRow : undefined}
              >
                {columns.map((col) => (
                  <td key={col.key} style={col.cellStyle} className={col.cellClass}>
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
                {actions && (
                  <td className="text-end" onClick={(e) => e.stopPropagation()}>
                    <div className="d-flex gap-1 justify-content-end">
                      {actions.map((action) => (
                        <Button
                          key={action.key}
                          variant={action.variant || 'outline-light'}
                          size="sm"
                          onClick={() => action.onClick(row)}
                          title={action.label}
                        >
                          <i className={`bi ${action.icon}`} />
                        </Button>
                      ))}
                    </div>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  );
};
