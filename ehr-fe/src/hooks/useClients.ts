import { useApi } from './useApi';
import type { UseApiReturn as OriginalUseApiReturn } from './useApi';

export type Client = {
  id: number;
  name: string;
  client_key: string;
};

export function useClients(): OriginalUseApiReturn<Client[]> {
  const clientApiRequest = useApi<Client[]>({
    endpointPath: '/clients',
    method: 'GET',
  });

  return clientApiRequest;
}
