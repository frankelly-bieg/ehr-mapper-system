import { Alert, CircularProgress, Box, Button, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import QuestionnaireTable from './components/QuestionnaireTable';
import { useApi } from '@/hooks/useApi';
import type { Questionnaire } from './types';

export default function QuestionnaireIndexPage() {
  const navigate = useNavigate();

  const {
    data: questionnaires,
    isLoading,
    hasErrors,
  } = useApi<Questionnaire[]>({
    endpointPath: '/questionnaires',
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
        Failed to load Questionnaires
      </Alert>
    );
  }

  return (
    <Box p={2}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5">Questionnaires</Typography>
        <Button variant="contained" onClick={() => navigate('/admin/questionnaire/create')}>
          Create Questionnaire
        </Button>
      </Box>
      <QuestionnaireTable data={questionnaires || []} />
    </Box>
  );
}
