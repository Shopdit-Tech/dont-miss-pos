'use client';

import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getCategories, getActiveMenuItems } from '@/features/menu/services/menu.service';

export const useMenu = (orgId: string, merchantId: string) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const categoriesQuery = useQuery({
    queryKey: ['menu-categories', orgId, merchantId],
    queryFn: () => getCategories(orgId, merchantId),
    enabled: isClient && !!orgId && !!merchantId,
    staleTime: 5 * 60 * 1000,
  });

  const itemsQuery = useQuery({
    queryKey: ['menu-items', orgId, merchantId],
    queryFn: () => getActiveMenuItems(orgId, merchantId),
    enabled: isClient && !!orgId && !!merchantId,
    staleTime: 2 * 60 * 1000,
  });

  return {
    categories: categoriesQuery.data ?? [],
    items: itemsQuery.data ?? [],
    isLoading: categoriesQuery.isLoading || itemsQuery.isLoading,
    error: categoriesQuery.error || itemsQuery.error,
    refetch: () => {
      categoriesQuery.refetch();
      itemsQuery.refetch();
    },
  };
};
