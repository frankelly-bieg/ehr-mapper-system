import { Box } from "@mui/material";
import Sidebar from "../Sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  const sidebarItems = [
    { label: "EHR Mapping", path: "/admin/ehr-mapping" },
    { label: "Questionnaire", path: "/admin/questionnaire" },
  ];

  return (
    <Box display="flex">
      <Sidebar items={sidebarItems} />
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        {children}
      </Box>
    </Box>
  );
}
