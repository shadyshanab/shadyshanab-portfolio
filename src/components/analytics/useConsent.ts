'use client';
import { useSyncExternalStore } from 'react';
import { onConsentChange, readConsent } from '@/lib/analytics';

/** 'unknown' on the server and during hydration; null when the visitor has not chosen yet. */
export const useConsent = () => useSyncExternalStore(onConsentChange, readConsent, () => 'unknown' as const);
