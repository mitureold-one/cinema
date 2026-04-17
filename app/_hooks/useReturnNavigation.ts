"use client";

import { useRouter } from 'next/navigation';

export function useReturnNavigation() {
  const router = useRouter();

  function handleReturn(): void {
    if (window.history.length > 1) {
      router.back();
      return;
    }

    router.push('/');
  }

  return { handleReturn };
}