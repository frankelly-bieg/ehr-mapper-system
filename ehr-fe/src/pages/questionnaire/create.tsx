import { Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useApi } from '@/hooks/useApi';

import QuestionnaireForm from './components/QuestionnaireForm';
import type { QuestionnaireFormData } from './components/QuestionnaireForm';

interface QuestionnaireCreateBody {
  ehr_mapping_key: string;
  data: Record<string, string>;
}

export default function QuestionnaireCreatePage() {
  const navigate = useNavigate();

  const { fetchData: createQuestionnaire } = useApi<QuestionnaireCreateBody>({
    endpointPath: '/questionnaires',
    method: 'POST',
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

    createQuestionnaire({
      fetchBody: {
        name: data.name,
        ehr_mapping_key: data.ehr_mapping_key,
        data: questionnaireData,
      },
      onError: () => {
        const alertMessage = 'Failed to create questionnaire: ';
        alert(alertMessage);
      },
      onSuccess: () => {
        navigate('/admin/questionnaire');
      },
    });
  };

  return (
    <Box p={2}>
      <QuestionnaireForm onSave={handleSave} />
    </Box>
  );
}
