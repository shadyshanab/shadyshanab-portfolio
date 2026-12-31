'use client';
import { useSyncExternalStore } from 'react';
import { onConsentChange, readConsent } from '@/lib/analytics';

/** 'unknown' on the server, during hydration and until the region is known; null when the visitor has to be asked. */
export const useConsent = () => useSyncExternalStore(onConsentChange, readConsent, () => 'unknown' as const);
