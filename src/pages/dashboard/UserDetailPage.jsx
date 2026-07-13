import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShieldAlert, ShieldCheck } from 'lucide-react';

import Card from '../../components/Card/Card';
import Badge from '../../components/Badge/Badge';
import Avatar from '../../components/Avatar/Avatar';
import Button from '../../components/Button/Button';
import Skeleton from '../../components/Skeleton/Skeleton';
import EmptyState from '../../components/EmptyState/EmptyState';
import ErrorState from '../../components/ErrorState/ErrorState';
import ConfirmModal from '../../components/ConfirmModal/ConfirmModal';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageContainer from '../../components/PageContainer/PageContainer';

import { fetchUserById, updateUserStatus } from '../../services/userService';
import { getRole, getUserStatus } from '../../constants/users';
import { getPriority } from '../../constants/priority';
import { useFetch } from '../../hooks/useFetch';
import { useToast } from '../../hooks/useToast';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function UserDetailPage() {
  const { userId } = useParams();
  const { showToast } = useToast();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const { status, data: user, error, refetch } = useFetch((signal) => fetchUserById(userId, { signal }), [userId]);

  useDocumentTitle(user ? user.name : 'Team member');

  const isNotFound = status === 'error' && error?.toLowerCase().includes('no user found');
  const nextStatus = user?.status === 'suspended' ? 'active' : 'suspended';

  async function handleConfirmStatusChange() {
    setIsUpdating(true);
    await updateUserStatus(user.id, nextStatus);
    setIsUpdating(false);
    setIsConfirmOpen(false);
    showToast(nextStatus === 'suspended' ? `${user.name} was suspended` : `${user.name} was reactivated`, 'info');
    refetch();
  }

  return (
    <PageContainer className="max-w-xl">
      <Breadcrumbs
        items={[
          { label: 'Dashboard', to: '/dashboard' },
          { label: 'Users', to: '/dashboard/users' },
          { label: user ? user.name : 'Team member' },
        ]}
      />

      {status === 'loading' && (
        <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 shadow-soft">
          <div className="flex items-center gap-5">
            <Skeleton variant="circle" className="h-20 w-20" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-3 w-52" />
            </div>
          </div>
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-2/3" />
        </div>
      )}

      {status === 'error' && isNotFound && (
        <EmptyState icon="🙈" title="We couldn't find that person" description="They may no longer be on the team." />
      )}

      {status === 'error' && !isNotFound && <ErrorState description={error} onRetry={refetch} />}

      {status === 'success' && user && (
        <Card className="flex flex-col gap-4">
          <div className="flex items-center gap-5">
            <Avatar name={user.name} size="xl" />
            <div>
              <h1 className="text-[1.375rem] font-bold text-text">{user.name}</h1>
              <p className="mt-0.5 text-sm text-text-muted">{user.email}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <Badge variant={getRole(user.role)?.badgeVariant}>{getRole(user.role)?.label}</Badge>
                <Badge variant={getUserStatus(user.status)?.badgeVariant}>{getUserStatus(user.status)?.label}</Badge>
                <Badge variant={getPriority(user.priority)?.badgeVariant}>{getPriority(user.priority)?.label} priority</Badge>
              </div>
            </div>
          </div>

          <p className="text-[0.9375rem] leading-relaxed text-text-secondary">{user.bio}</p>
          <p className="text-[0.8125rem] text-text-muted">Joined {new Date(user.joinedAt).toLocaleDateString()}</p>

          <div className="mt-2">
            <Button
              variant={nextStatus === 'suspended' ? 'danger' : 'secondary'}
              leftIcon={nextStatus === 'suspended' ? <ShieldAlert size={15} /> : <ShieldCheck size={15} />}
              onClick={() => setIsConfirmOpen(true)}
            >
              {nextStatus === 'suspended' ? 'Suspend access' : 'Reactivate access'}
            </Button>
          </div>
        </Card>
      )}

      <ConfirmModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmStatusChange}
        isLoading={isUpdating}
        variant={nextStatus === 'suspended' ? 'danger' : 'primary'}
        title={nextStatus === 'suspended' ? 'Suspend this teammate?' : 'Reactivate this teammate?'}
        confirmLabel="Confirm"
        description={
          user && nextStatus === 'suspended' ? (
            <>
              <strong>{user.name}</strong> will immediately lose dashboard access.
            </>
          ) : (
            <>
              <strong>{user?.name}</strong> will regain dashboard access.
            </>
          )
        }
      />
    </PageContainer>
  );
}
