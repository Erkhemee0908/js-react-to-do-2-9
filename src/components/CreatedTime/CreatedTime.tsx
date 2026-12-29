import { useTimeAgo } from '@/hooks/useTimeAgo';

export function CreatedTime({ createdAt }: { createdAt: Date }) {
  const createdAgo = useTimeAgo(createdAt);

  return <span className="created">created {createdAgo}</span>;
}
