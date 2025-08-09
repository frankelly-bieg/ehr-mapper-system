export interface Question {
  key: string;
  question: string;
}

export interface Questionnaire {
  id: number;
  name: string;
  ehr_mapping_key: string;
  document_version: number;
  data: Record<string, string>;
  questionnaire_key: string;
}
