import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from '../pages/login/page';
import AdminPage from '../pages/admin/page';
import EHRMappingIndex from '../pages/ehrMapping/index';
import EHRMappingEdit from '../pages/ehrMapping/edit';
import EHRMappingCreate from '../pages/ehrMapping/create';
import QuestionnaireIndex from '../pages/questionnaire';
import QuestionnaireEdit from '../pages/questionnaire/edit';
import QuestionnaireCreate from '../pages/questionnaire/create';
import PatientForm from '../pages/patientForm';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<LoginPage />} />

        <Route path="/admin" element={<AdminPage />}>
          <Route index element={<Navigate to="ehr-mapping" replace />} />
          <Route path="ehr-mapping/create" element={<EHRMappingCreate />} />
          <Route path="ehr-mapping" element={<EHRMappingIndex />} />
          <Route path="ehr-mapping/edit/:id" element={<EHRMappingEdit />} />
          <Route path="questionnaire" element={<QuestionnaireIndex />} />
          <Route path="questionnaire/edit/:id" element={<QuestionnaireEdit />} />
          <Route path="questionnaire/create" element={<QuestionnaireCreate />} />
        </Route>

        <Route
          path="/patient-form/:questionnaire_key"
          element={<PatientForm />}
        />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
