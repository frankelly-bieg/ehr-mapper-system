import { useState, useMemo, useEffect } from 'react';
import { Autocomplete, Button, TextField, Typography, Box, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import { useApi } from '@/hooks/useApi';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import type { EHRMapping } from '@/pages/ehrMapping/types';
import type { Question, Questionnaire } from '../types';
export interface MappingFieldObject {
  [key: string]: string | MappingFieldObject;
}

interface QuestionnaireFormProps {
  initialQuestions?: Question[];
  initialValue?: Questionnaire;
  onSave?: (data: QuestionnaireFormData) => void;
}

const questionSchema = z.object({
  key: z.string().min(1, 'Key is required'),
  question: z.string().min(1, 'Question is required'),
});

const formSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  ehr_mapping_key: z.string().optional(),
  questions: z.array(questionSchema),
});

export type QuestionnaireFormData = z.infer<typeof formSchema>;

export default function QuestionnaireForm({ initialValue, onSave }: QuestionnaireFormProps) {
  const navigate = useNavigate();
  const { data: mappings } = useApi<EHRMapping[]>({
    endpointPath: '/ehr-mappings',
    method: 'GET',
  });

  const [selectedMapping, setSelectedMapping] = useState<EHRMapping | null>(null);

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<QuestionnaireFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      ehr_mapping_key: undefined,
      questions: [],
    },
  });

  useEffect(() => {
    if (initialValue) {
      setValue('name', initialValue.name);
      setValue('ehr_mapping_key', initialValue.ehr_mapping_key);
      setSelectedMapping(
        mappings?.find(m => m.mapping_key === initialValue.ehr_mapping_key) || null
      );
      setValue(
        'questions',
        initialValue.data
          ? Object.entries(initialValue.data).map(([key, question]) => ({ key, question }))
          : []
      );
    }
  }, [initialValue, mappings, setValue]);

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'questions',
  });

  const selectedKeys = watch('questions').map(q => q.key);

  const availableVariables = useMemo(() => {
    if (!selectedMapping) return [];
    return selectedMapping.variables.filter(v => !selectedKeys.includes(v));
  }, [selectedMapping, selectedKeys]);

  const onSubmit = (data: QuestionnaireFormData) => {
    if (onSave) {
      onSave(data);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Box>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Questionnaire Editor
        </Typography>

        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Name"
              error={!!errors.name}
              helperText={errors.name?.message}
              sx={{ mb: 2, width: 300 }}
            />
          )}
        />

        <Autocomplete<EHRMapping>
          options={Array.isArray(mappings) ? mappings : []}
          getOptionLabel={m => m.name}
          getOptionKey={opt => String(opt.id)}
          value={selectedMapping}
          onChange={(_, value) => {
            setSelectedMapping(value);
            setValue('ehr_mapping_key', value?.mapping_key as string);
            setValue('questions', []);
          }}
          renderInput={params => <TextField {...params} label="Select Mapping" />}
          sx={{ mb: 2, width: 300 }}
        />

        {selectedMapping && (
          <>
            {fields.map((field, idx) => (
              <Box key={field.id} display="flex" gap={2} alignItems="center" mb={1}>
                <Controller
                  name={`questions.${idx}.key`}
                  control={control}
                  render={({ field }) => (
                    <Autocomplete<string>
                      options={[...(field.value ? [field.value] : []), ...availableVariables]}
                      value={field.value || ''}
                      onChange={(_, value) => field.onChange(value || '')}
                      renderInput={params => (
                        <TextField
                          {...params}
                          label="Key"
                          error={!!errors.questions?.[idx]?.key}
                          helperText={errors.questions?.[idx]?.key?.message}
                          sx={{ width: 200 }}
                        />
                      )}
                    />
                  )}
                />

                <Controller
                  name={`questions.${idx}.question`}
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Question"
                      error={!!errors.questions?.[idx]?.question}
                      helperText={errors.questions?.[idx]?.question?.message}
                      sx={{ flex: 1 }}
                    />
                  )}
                />

                <IconButton onClick={() => remove(idx)}>
                  <DeleteIcon />
                </IconButton>
              </Box>
            ))}

            <Button startIcon={<AddIcon />} onClick={() => append({ key: '', question: '' })}>
              Add Question
            </Button>
          </>
        )}
      </Box>

      <Box mt={2}>
        <Button variant="contained" color="primary" type="submit">
          Save
        </Button>
        <Button variant="outlined" sx={{ ml: 2 }} onClick={() => navigate('/admin/questionnaire')}>
          Cancel
        </Button>
      </Box>
    </form>
  );
}
