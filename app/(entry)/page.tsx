import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
export default async function Index() {
 const lang=(await cookies()).get('eleraky_lang')?.value==='en'?'en':'ar';
 redirect('/'+lang);
}

