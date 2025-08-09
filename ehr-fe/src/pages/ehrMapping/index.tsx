import { Alert, CircularProgress, Box, Button } from '@mui/material';
import MappingTable from './components/MappingTable';
import { useApi } from '@/hooks/useApi';
import type { EHRMapping } from './types';

export default function EHRMappingIndex() {
  const { isLoading, hasErrors, data } = useApi<EHRMapping[]>({
    endpointPath: '/ehr-mappings',
    method: 'GET',
  });

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (hasErrors) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        Failed to load EHR mappings
      </Alert>
    );
  }

  return (
    <>
      <Box mb={2}>
        <Button variant="contained" href="/admin/ehr-mapping/create">
          Create New Mapping
        </Button>
      </Box>
      <MappingTable data={data || []} />
    </>
  );
}
