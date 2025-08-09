import { DataGrid } from "@mui/x-data-grid";
import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";
import type { GridColDef } from "@mui/x-data-grid";
import type { Questionnaire } from "../types";

export default function QuestionnaireTable({ data }: { data: Questionnaire[] }) {
  const navigate = useNavigate();
  const columns: GridColDef[] = [
    { field: "name", headerName: "Name", flex: 1 },
    { field: "document_version", headerName: "Document Version", flex: 1 },
    { field: "ehr_mapping_key", headerName: "EHR Mapping Key", flex: 1 },
    {
      field: "actions",
      headerName: "Actions",
      renderCell: (params) => (
        <Button onClick={() => navigate(`/admin/questionnaire/edit/${params.row.id}`)}>
          Edit
        </Button>
      ),
    },
  ];
  return <DataGrid rows={data} columns={columns} autoHeight getRowId={(row) => row.id} />;
}
