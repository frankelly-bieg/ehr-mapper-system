import { DataGrid } from '@mui/x-data-grid';
import { useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import type { GridColDef } from '@mui/x-data-grid';
import type { EHRMapping } from '../types';

export default function MappingTable({ data }: { data: EHRMapping[] }) {
  const navigate = useNavigate();
  const columns: GridColDef[] = [
    { field: 'mapping_key', headerName: 'ID', flex: 1 },
    { field: 'name', headerName: 'Name', flex: 1 },
    { field: 'document_version', headerName: 'Document Version', flex: 1 },
    {
      field: 'actions',
      headerName: 'Actions',
      renderCell: params => (
        <Button onClick={() => navigate(`/admin/ehr-mapping/edit/${params.row.id}`)}>Edit</Button>
      ),
    },
  ];
  return <DataGrid rows={data} columns={columns} autoHeight getRowId={row => row.id} />;
}
