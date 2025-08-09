import { useState, useEffect } from 'react';
import {
  Button,
  Typography,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Autocomplete,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { parseAndFormatMapping, validateMapping, formatZodError } from '@/pages/ehrMapping/helpers';
import { useClients } from '@/hooks/useClients';
import { ZodError } from 'zod';
import type { Client } from '@/hooks/useClients';
import type { MappingFieldObject, EHRMapping } from '@/pages/ehrMapping/types';
import { useNavigate } from 'react-router-dom';
import JsonEditor from '@/components/JsonEditor';

interface FormData {
  name: string;
  client: Client | null;
  mapping: string;
}

export interface FormSubmitData {
  name: string;
  client: Client | null;
  mapping: MappingFieldObject;
}

interface MappingEditorProps {
  initialValue: Partial<EHRMapping>;
  onSave?: (data: FormSubmitData) => void;
}

export default function MappingEditor({ initialValue, onSave }: MappingEditorProps) {
  const [error, setError] = useState<string>('');
  const [isErrorDialogOpen, setErrorDialogOpen] = useState(false);
  const navigate = useNavigate();

  const { data: clients } = useClients();

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      name: initialValue.name,
      client: null,
      mapping: JSON.stringify(initialValue.data, null, 2),
    },
  });

  useEffect(() => {
    if (initialValue?.client_id && clients) {
      const client = clients.find(c => c.id === initialValue.client_id);
      setValue('client', client || null);
    }
  }, [initialValue.client_id, clients, setValue]);

  const handleSetError = (err: unknown) => {
    if (err instanceof ZodError) {
      setError(formatZodError(err).join('\n'));
    } else if (err instanceof Error) {
      setError(err.message);
    } else {
      setError('Unknown error');
    }
  };

  const onMappingChange = (val: string) => {
    try {
      const pretty = parseAndFormatMapping(val);
      setValue('mapping', pretty, { shouldValidate: false, shouldDirty: true });
      setError('');
    } catch (err: unknown) {
      setValue('mapping', val, { shouldValidate: false, shouldDirty: true });
      handleSetError(err);
    }
  };

  const onSubmit = (data: FormData) => {
    try {
      const parsed = validateMapping(data.mapping);
      setError('');

      if (onSave) {
        onSave({
          ...data,
          mapping: parsed,
        });
      }
    } catch (err: unknown) {
      handleSetError(err);
    }
  };

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', p: 2, gap: 2 }}>
        <Button variant="outlined" size="small" onClick={() => navigate('/admin/ehr-mapping')}>
          Back
        </Button>
        <Typography variant="h6">EHR Mapping Editor</Typography>
        {error && (
          <Button
            variant="outlined"
            size="small"
            color="error"
            onClick={() => setErrorDialogOpen(true)}>
            Show Errors
          </Button>
        )}
      </Box>

      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Controller
          name="name"
          control={control}
          rules={{ required: 'Name is required' }}
          render={({ field }) => (
            <TextField
              {...field}
              label="Name"
              variant="outlined"
              margin="normal"
              error={!!errors.name}
              helperText={errors.name?.message}
              fullWidth
            />
          )}
        />

        <Controller
          name="client"
          control={control}
          rules={{ required: 'Client is required' }}
          render={({ field }) => (
            <Autocomplete
              options={clients || []}
              getOptionLabel={option => option.name}
              value={field.value || null}
              onChange={(_, data) => field.onChange(data)}
              renderInput={params => (
                <TextField
                  {...params}
                  label="Select Client"
                  margin="normal"
                  error={!!errors.client}
                  helperText={errors.client ? (errors.client.message as string) : ''}
                  fullWidth
                />
              )}
              isOptionEqualToValue={(option, value) => option.id === value.id}
            />
          )}
        />

        <Controller
          name="mapping"
          control={control}
          render={({ field }) => (
            <JsonEditor
              value={field.value}
              onChange={val => {
                field.onChange(val);
                onMappingChange(val);
              }}
            />
          )}
        />

        <Box
          sx={{
            p: 2,
            borderTop: '1px solid #ddd',
            backgroundColor: '#fff',
            position: 'sticky',
            bottom: 0,
            zIndex: 1000,
            mt: 2,
          }}>
          <Button variant="contained" type="submit" fullWidth>
            Save
          </Button>
        </Box>
      </Box>

      {/* Error Modal */}
      <Dialog
        open={isErrorDialogOpen}
        onClose={() => setErrorDialogOpen(false)}
        maxWidth="sm"
        fullWidth>
        <DialogTitle>Error Details</DialogTitle>
        <DialogContent>
          <Typography color="error" sx={{ whiteSpace: 'pre-wrap' }}>
            {error}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setErrorDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
