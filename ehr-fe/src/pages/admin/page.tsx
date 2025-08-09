import Layout from "../../components/Layout";
import { Outlet } from "react-router-dom";

export default function AdminPage() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}
