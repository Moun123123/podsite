import contentData from '@/data/content.json';
import { Host } from '@/types';

export function getHosts(): Host[] {
  return contentData.hosts as Host[];
}

export function getHostById(id: string): Host | undefined {
  return getHosts().find(host => host.id === id);
}