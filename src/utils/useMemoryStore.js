import { useSyncExternalStore } from 'react';
import { getMemory, subscribeMemory } from '@/utils/memory';

// 把默写记录(memory.js 的 pub/sub store)接入 React
export const useMemoryState = () => useSyncExternalStore(subscribeMemory, getMemory);
