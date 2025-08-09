import { Alert, CircularProgress, Box, Button, Typography, TextField } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { useApi } from '@/hooks/useApi';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { buildSchemaFromData } from './helper';
import JsonEditor from '@/components/JsonEditor';
import type { Questionnaire } from '@/pages/questionnaire/types';
import type { SubmitHandler } from 'react-hook-form';

interface EhrMappingRequest {
  questionnaire_key: string;
  data: Record<string, string>;
}

export default function QuestionnaireIndexPage() {
  const navigate = useNavigate();
  const { questionnaire_key } = useParams();

  const { data: ehrMappingRequest, fetchData: submitForm } = useApi<EhrMappingRequest>({
    endpointPath: '/patient-forms',
    method: 'POST',
    fetchOnLoad: false,
  });

  const {
    data: questionnaire,
    isLoading,
    hasErrors,
  } = useApi<Questionnaire>({
    endpointPath: `/questionnaires/form/${questionnaire_key}`,
    method: 'GET',
  });

  const schema = buildSchemaFromData(questionnaire?.data || {});
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Record<string, string>>({
    resolver: zodResolver(schema),
  });

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (hasErrors || !questionnaire) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        Failed to load Questionnaire
      </Alert>
    );
  }

  const onSubmit: SubmitHandler<Record<string, string>> = async formData => {
    submitForm({
      fetchBody: {
        questionnaire_id: questionnaire.id,
        data: formData,
      },
      onError: () => {
        alert('Failed to submit form');
      },
    });
  };

  if (ehrMappingRequest) {
    return (
      <Box p={2} maxWidth={600} mx="auto">
        <Alert severity="success" sx={{ mt: 2 }}>
          Form submitted successfully!
        </Alert>
        <Box mt={2} sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', height: 400 }}>
          <JsonEditor value={JSON.stringify(ehrMappingRequest, null, 2)} onChange={() => {}} />
        </Box>
        <Box mt={2}>
          <Button variant="contained" onClick={() => navigate(`/admin/questionnaire/edit/${questionnaire.id}`)}>
            Back to questionnaire
          </Button>
        </Box>
      </Box>
    );
  }

  return (
    <Box p={2} maxWidth={600} mx="auto">
      <Typography variant="h4" gutterBottom>
        {questionnaire.name}
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {Object.entries(questionnaire.data).map(([key, questionText]) => (
          <Controller
            key={key}
            name={key}
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label={questionText}
                margin="normal"
                fullWidth
                error={!!errors[key]}
                helperText={errors[key]?.message}
              />
            )}
          />
        ))}

        <Box mt={3} display="flex" justifyContent="space-between" alignItems="center">
          <Button type="submit" variant="contained" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </Button>
          <Button variant="outlined" onClick={() => navigate('/login')}>
            Cancel
          </Button>
        </Box>
      </form>
    </Box>
  );
}
