import MappingEditor from './components/MappingEditor';
import { DEFAULT_MAPPINGS } from '@/mocks/mapping';
import { useApi } from '@/hooks/useApi';
import type { MappingFieldObject } from '@/pages/ehrMapping/types';
import type { FormSubmitData } from './components/MappingEditor';
import { useNavigate } from 'react-router-dom';

interface EhrMappingToCreate {
  name: string;
  data: MappingFieldObject;
  client_id: number;
}

export default function EHRMappingCreate() {
  const navigate = useNavigate();
  const { fetchData: createMapping } = useApi<EhrMappingToCreate>({
    endpointPath: '/ehr-mappings',
    method: 'POST',
    fetchOnLoad: false,
  });

  const handleCreate = (data: FormSubmitData) => {
    createMapping({
      fetchBody: {
        name: data.name,
        data: data.mapping,
        client_id: data.client?.id,
      },
      onError: error => {
        const alertMessage =
          'Failed to create mapping: ' + (error instanceof Error ? error.message : 'Unknown error');

          alert(alertMessage);
      },
      onSuccess: () => {
        navigate('/admin/ehr-mapping');
      },
    });
  };

  return <MappingEditor initialValue={{ data: DEFAULT_MAPPINGS }} onSave={handleCreate} />;
}
