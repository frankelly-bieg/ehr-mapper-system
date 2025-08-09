export interface MappingFieldObject {
  [key: string]: string | MappingFieldObject;
}


export interface EHRMapping {
  id: number;
  name: string;
  mapping_key: string;
  document_version: number;
  data: MappingFieldObject;
  client_id: number;
  variables: string[];
}
