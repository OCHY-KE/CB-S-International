import { supabase } from '../supabaseClient';

const ADMIN_SESSION_KEY = 'cbsi_admin_session';

/**
 * Check if the currently active session belongs to an authorized administrator.
 */
export async function verifyAdminStatus() {
  try {
    // 1. Check Supabase session
    const { data: { session }, error } = await supabase.auth.getSession();
    
    if (error || !session?.user) {
      // Check if there is a local admin credential token
      const stored = localStorage.getItem(ADMIN_SESSION_KEY);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed && parsed.role === 'admin') {
            return { isAdmin: true, user: parsed };
          }
        } catch {
          localStorage.removeItem(ADMIN_SESSION_KEY);
        }
      }
      return { isAdmin: false, user: null };
    }

    const authUser = session.user;
    const userRole = authUser.user_metadata?.role || authUser.app_metadata?.role;
    const isEmailAdmin = authUser.email && (
      authUser.email.toLowerCase().includes('admin') ||
      authUser.email.toLowerCase().endsWith('@cb-safaris.com') ||
      authUser.email.toLowerCase().endsWith('@cbs-international.com')
    );

    const isAdmin = userRole === 'admin' || isEmailAdmin;

    if (isAdmin) {
      const adminData = {
        id: authUser.id,
        email: authUser.email,
        role: 'admin',
        lastVerified: new Date().toISOString()
      };
      localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(adminData));
      return { isAdmin: true, user: authUser };
    }

    // Check if localStorage admin token was previously established
    const stored = localStorage.getItem(ADMIN_SESSION_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed?.email === authUser.email && parsed?.role === 'admin') {
        return { isAdmin: true, user: authUser };
      }
    }

    return { isAdmin: false, user: authUser };
  } catch (err) {
    console.error('Error verifying admin status:', err);
    return { isAdmin: false, user: null };
  }
}

/**
 * Sign out administrator
 */
export async function adminSignOut() {
  try {
    localStorage.removeItem(ADMIN_SESSION_KEY);
    await supabase.auth.signOut();
  } catch (err) {
    console.error('Error signing out admin:', err);
  }
}

/**
 * Store admin authentication after successful login
 */
export function setAdminSession(user) {
  const adminData = {
    id: user.id || 'admin-root',
    email: user.email || 'admin@cb-safaris.com',
    role: 'admin',
    loginTime: new Date().toISOString()
  };
  localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(adminData));
}
