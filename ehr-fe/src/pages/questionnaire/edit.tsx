import { Alert, CircularProgress, Box, Button } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { useApi } from '@/hooks/useApi';

import QuestionnaireForm from './components/QuestionnaireForm';
import type { QuestionnaireFormData } from './components/QuestionnaireForm';
import type { Questionnaire } from './types';

interface QuestionnaireCreateBody {
  ehr_mapping_key: string;
  data: Record<string, string>;
}

export default function QuestionnaireEditPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const {
    data: questionnaire,
    isLoading,
    hasErrors,
  } = useApi<Questionnaire>({
    endpointPath: `/questionnaires/${id}`,
    method: 'GET',
  });

  const { fetchData: updateQuestionnaire } = useApi<QuestionnaireCreateBody>({
    endpointPath: `/questionnaires/${id}`,
    method: 'PATCH',
    fetchOnLoad: false,
  });

  const handleSave = (data: QuestionnaireFormData) => {
    const questionnaireData: QuestionnaireCreateBody['data'] = data.questions.reduce(
      (acc, question) => {
        acc[question.key] = question.question;
        return acc;
      },
      {} as Record<string, string>
    );

    updateQuestionnaire({
      fetchBody: {
        ...questionnaire,
        name: data.name,
        ehr_mapping_key: data.ehr_mapping_key,
        data: questionnaireData,
      },
      onError: () => {
        const alertMessage = 'Failed to update questionnaire: ';
        alert(alertMessage);
      },
      onSuccess: () => {
        navigate('/admin/questionnaire');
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

  if (hasErrors || !questionnaire) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        Failed to load the questionnaire
      </Alert>
    );
  }

  return (
    <Box p={2}>
      {/* Link to /patient-form/questionnaire.questionnaire_key */}
      {Boolean(questionnaire?.questionnaire_key) && (
        <Box mb={2}>
          <Button
            variant="outlined"
            onClick={() =>
              navigate(`/patient-form/${questionnaire.questionnaire_key}`)
            }>
            View Questionnaire
          </Button>
        </Box>
      )}
      <QuestionnaireForm onSave={handleSave} initialValue={questionnaire} />
    </Box>
  );
}
