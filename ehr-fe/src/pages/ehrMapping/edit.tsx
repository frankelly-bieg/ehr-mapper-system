import { useParams, useNavigate } from 'react-router-dom';
import MappingEditor from './components/MappingEditor';
import { Alert, CircularProgress, Box } from '@mui/material';
import { useApi } from '@/hooks/useApi';
import type { FormSubmitData } from './components/MappingEditor';
import type { MappingFieldObject, EHRMapping } from '@/pages/ehrMapping/types';

interface EhrMappingToUpdate {
  name: string;
  data: MappingFieldObject;
  client_id: number | null;
}

export default function EHRMappingEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data: ehrMapping,
    isLoading,
    hasErrors,
  } = useApi<EHRMapping>({
    endpointPath: `/ehr-mappings/${id}`,
    method: 'GET',
  });

  const { fetchData: updateMapping } = useApi<EhrMappingToUpdate>({
    endpointPath: `/ehr-mappings/${id}`,
    method: 'PATCH',
    fetchOnLoad: false,
  });

  const handleUpdate = (data: FormSubmitData) => {
    updateMapping({
      fetchBody: {
        ...ehrMapping,
        name: data.name,
        data: data.mapping,
        client_id: data.client?.id,
      },
      onError: error => {
        const alertMessage =
          'Failed to update mapping: ' + (error instanceof Error ? error.message : 'Unknown error');

        alert(alertMessage);
      },
      onSuccess: () => {
        navigate('/admin/ehr-mapping');
      },
    });
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (hasErrors || !ehrMapping) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        Failed to load the EHR mapping
      </Alert>
    );
  }

  return <MappingEditor initialValue={ehrMapping} onSave={handleUpdate} />;
}
