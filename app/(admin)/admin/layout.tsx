import '../../globals.css';
import '../../identity.css';
import './admin.css';
export const dynamic='force-dynamic';
export const metadata={robots:{index:false,follow:false},title:'لوحة إدارة صيدلية العراقي'};
export default function AdminLayout({children}:{children:React.ReactNode}) {return <html lang="ar" dir="rtl"><body className="admin-body">{children}</body></html>;}

