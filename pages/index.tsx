import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { ROUTES } from '../config/routes';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    router.push(ROUTES.AUTH.LOGIN);
  }, [router]);

  return null;
}