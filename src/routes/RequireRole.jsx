import { useAuth } from '../context/AuthContext';
import EmptyState from '../components/EmptyState/EmptyState';
import PageContainer from '../components/PageContainer/PageContainer';

/**
 * RequireRole — gates a route to specific roles, in-place. Unlike
 * <RequireAuth /> (which redirects an unauthenticated visitor to /login,
 * since they genuinely can't be shown anything), a signed-in user who
 * just lacks the right role isn't sent away — they see an explicit
 * "you don't have access" screen instead, which is both more honest about
 * why the page didn't load and avoids the confusing loop of being bounced
 * to a login page while already logged in.
 *
 * Usage: wrap a dashboard route's element in <RequireRole allow={['admin']}>.
 * Must be nested inside <RequireAuth /> — it assumes `user` already exists.
 */
export default function RequireRole({ allow, children }) {
  const { user } = useAuth();

  if (!allow.includes(user.role)) {
    return (
      <PageContainer>
        <EmptyState
          variant="unauthorized"
          description={`This page is only available to ${allow.join(' or ')} accounts. You're signed in as ${user.role}.`}
        />
      </PageContainer>
    );
  }

  return children;
}
