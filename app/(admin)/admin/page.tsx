import { currentAdmin } from '@/lib/auth';
import { configured } from '@/lib/db';
import { AdminApp } from '@/components/admin/AdminApp';
export default async function AdminPage() {
 const admin=await currentAdmin();
 return <AdminApp admin={admin} configured={configured()}/>;
}

