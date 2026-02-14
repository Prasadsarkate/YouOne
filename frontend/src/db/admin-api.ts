import api from '@/lib/api-client';

// Admin Dashboard Stats
export async function getAdminDashboardStats() {
  try {
    const { data } = await api.get('/admin/stats.php');
    return data;
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    return {
      totalUsers: 0,
      premiumMembers: 0,
      totalRevenue: 0,
      pendingApplications: 0,
      platformEarnings: 0,
    };
  }
}

// User Management
export async function getAllUsers() {
  const { data } = await api.get('/admin/users.php');
  return data;
}

export async function updateUserRole(userId: string, role: 'user' | 'creator' | 'admin') {
  const { data } = await api.post('/admin/users.php', { action: 'update_role', userId, role });
  return data;
}

export async function banUser(userId: string) {
  const { data } = await api.post('/admin/users.php', { action: 'ban', userId });
  return data;
}

export async function unbanUser(userId: string) {
  const { data } = await api.post('/admin/users.php', { action: 'unban', userId });
  return data;
}

export async function suspendUser(userId: string, until: Date) {
  const { data } = await api.post('/admin/users.php', { action: 'suspend', userId, until: until.toISOString() });
  return data;
}

export async function unsuspendUser(userId: string) {
  const { data } = await api.post('/admin/users.php', { action: 'unsuspend', userId });
  return data;
}

// Premium Management
export async function getAllPremiumPurchases() {
  const { data } = await api.get('/admin/subscriptions.php');
  return data;
}

export async function updatePremiumExpiry(purchaseId: string, expiresAt: Date) {
  // Not implemented in backend yet
  return {};
}

// Creator Applications
export async function getPendingCreatorApplications() {
  const { data } = await api.get('/admin/creator_applications.php?status=pending');
  return data;
}

export async function getAllCreatorApplications() {
  const { data } = await api.get('/admin/creator_applications.php');
  return data;
}

export async function approveCreatorApplication(applicationId: string, adminId: string) {
  const { data } = await api.post('/admin/approve_creator.php', { applicationId, action: 'approve' });
  return data;
}

export async function rejectCreatorApplication(
  applicationId: string,
  adminId: string,
  reason: string
) {
  const { data } = await api.post('/admin/approve_creator.php', { applicationId, action: 'reject', reason });
  return data;
}

// Transactions
export async function getAllTransactions() {
  // Not implemented in backend yet
  return [];
}

// Payout Requests
export async function getPendingPayoutRequests() {
  // Not implemented in backend yet
  return [];
}

export async function approvePayoutRequest(requestId: string, adminId: string) {
  // Not implemented in backend yet
  return { success: true };
}

export async function rejectPayoutRequest(requestId: string, adminId: string, notes: string) {
  // Not implemented in backend yet
  return { success: true };
}
