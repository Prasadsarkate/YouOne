import { supabase } from '@/lib/supabase';

// Admin Dashboard Stats
export async function getAdminDashboardStats() {
  try {
    // Total users
    const { count: totalUsers } = await supabase
      .from('profiles')
      .select('*', { count: 'exact', head: true });

    // Active premium members
    const { count: premiumMembers } = await supabase
      .from('premium_purchases')
      .select('*', { count: 'exact', head: true })
      .eq('is_active', true);

    // Total revenue
    const { data: revenueData } = await supabase
      .from('transactions')
      .select('amount')
      .eq('status', 'completed');

    const totalRevenue = revenueData?.reduce((sum, t) => sum + Number(t.amount), 0) || 0;

    // Pending creator applications
    const { count: pendingApplications } = await supabase
      .from('creator_applications')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'pending');

    // Platform commission (10% of all subscriptions)
    const { data: commissionData } = await supabase
      .from('transactions')
      .select('platform_commission')
      .eq('transaction_type', 'subscription')
      .eq('status', 'completed');

    const platformEarnings = commissionData?.reduce((sum, t) => sum + Number(t.platform_commission), 0) || 0;

    return {
      totalUsers: totalUsers || 0,
      premiumMembers: premiumMembers || 0,
      totalRevenue,
      pendingApplications: pendingApplications || 0,
      platformEarnings,
    };
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    throw error;
  }
}

// User Management
export async function getAllUsers() {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function updateUserRole(userId: string, role: 'user' | 'creator' | 'admin') {
  const { data, error } = await supabase
    .from('profiles')
    .update({ role })
    .eq('id', userId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function banUser(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ is_banned: true })
    .eq('id', userId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function unbanUser(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ is_banned: false })
    .eq('id', userId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function suspendUser(userId: string, until: Date) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ 
      is_suspended: true,
      suspended_until: until.toISOString()
    })
    .eq('id', userId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function unsuspendUser(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ 
      is_suspended: false,
      suspended_until: null
    })
    .eq('id', userId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Premium Management
export async function getAllPremiumPurchases() {
  const { data, error } = await supabase
    .from('premium_purchases')
    .select(`
      *,
      profiles:user_id (
        nickname,
        email
      )
    `)
    .order('purchased_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function updatePremiumExpiry(purchaseId: string, expiresAt: Date) {
  const { data, error } = await supabase
    .from('premium_purchases')
    .update({ expires_at: expiresAt.toISOString() })
    .eq('id', purchaseId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Creator Applications
export async function getPendingCreatorApplications() {
  const { data, error } = await supabase
    .from('creator_applications')
    .select(`
      *,
      profiles:user_id (
        nickname,
        email,
        avatar_url
      )
    `)
    .eq('status', 'pending')
    .order('applied_at', { ascending: true });

  if (error) throw error;
  return data;
}

export async function getAllCreatorApplications() {
  const { data, error } = await supabase
    .from('creator_applications')
    .select(`
      *,
      profiles:user_id (
        nickname,
        email,
        avatar_url
      )
    `)
    .order('applied_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function approveCreatorApplication(applicationId: string, adminId: string) {
  try {
    // Get application details
    const { data: application, error: appError } = await supabase
      .from('creator_applications')
      .select('user_id')
      .eq('id', applicationId)
      .single();

    if (appError) throw appError;

    // Update application status
    const { error: updateError } = await supabase
      .from('creator_applications')
      .update({
        status: 'approved',
        reviewed_at: new Date().toISOString(),
        reviewed_by: adminId
      })
      .eq('id', applicationId);

    if (updateError) throw updateError;

    // Update user role to creator
    const { error: roleError } = await supabase
      .from('profiles')
      .update({ role: 'creator' })
      .eq('id', application.user_id);

    if (roleError) throw roleError;

    // Create creator profile
    const { error: profileError } = await supabase
      .from('creator_profiles')
      .insert({
        user_id: application.user_id,
        is_verified: true
      });

    if (profileError && profileError.code !== '23505') { // Ignore duplicate key error
      throw profileError;
    }

    return { success: true };
  } catch (error) {
    console.error('Error approving creator application:', error);
    throw error;
  }
}

export async function rejectCreatorApplication(
  applicationId: string,
  adminId: string,
  reason: string
) {
  const { data, error } = await supabase
    .from('creator_applications')
    .update({
      status: 'rejected',
      reviewed_at: new Date().toISOString(),
      reviewed_by: adminId,
      rejection_reason: reason
    })
    .eq('id', applicationId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Transactions
export async function getAllTransactions() {
  const { data, error } = await supabase
    .from('transactions')
    .select(`
      *,
      profiles:user_id (
        nickname,
        email
      ),
      creator:creator_id (
        nickname,
        email
      )
    `)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

// Payout Requests
export async function getPendingPayoutRequests() {
  const { data, error } = await supabase
    .from('payout_requests')
    .select(`
      *,
      profiles:creator_id (
        nickname,
        email,
        avatar_url
      )
    `)
    .eq('status', 'pending')
    .order('requested_at', { ascending: true });

  if (error) throw error;
  return data;
}

export async function approvePayoutRequest(requestId: string, adminId: string) {
  try {
    // Get payout request details
    const { data: request, error: requestError } = await supabase
      .from('payout_requests')
      .select('creator_id, amount')
      .eq('id', requestId)
      .single();

    if (requestError) throw requestError;

    // Update payout request status
    const { error: updateError } = await supabase
      .from('payout_requests')
      .update({
        status: 'completed',
        processed_at: new Date().toISOString(),
        processed_by: adminId
      })
      .eq('id', requestId);

    if (updateError) throw updateError;

    // Update creator profile - move pending to paid_out
    const { data: creatorProfile, error: profileError } = await supabase
      .from('creator_profiles')
      .select('pending_payout, paid_out')
      .eq('user_id', request.creator_id)
      .single();

    if (profileError) throw profileError;

    const newPendingPayout = Number(creatorProfile.pending_payout) - Number(request.amount);
    const newPaidOut = Number(creatorProfile.paid_out) + Number(request.amount);

    const { error: updateProfileError } = await supabase
      .from('creator_profiles')
      .update({
        pending_payout: Math.max(0, newPendingPayout),
        paid_out: newPaidOut
      })
      .eq('user_id', request.creator_id);

    if (updateProfileError) throw updateProfileError;

    // Create transaction record
    const { error: transactionError } = await supabase
      .from('transactions')
      .insert({
        user_id: request.creator_id,
        transaction_type: 'payout',
        amount: request.amount,
        status: 'completed',
        related_id: requestId
      });

    if (transactionError) throw transactionError;

    return { success: true };
  } catch (error) {
    console.error('Error approving payout request:', error);
    throw error;
  }
}

export async function rejectPayoutRequest(requestId: string, adminId: string, notes: string) {
  const { data, error } = await supabase
    .from('payout_requests')
    .update({
      status: 'rejected',
      processed_at: new Date().toISOString(),
      processed_by: adminId,
      notes
    })
    .eq('id', requestId)
    .select()
    .single();

  if (error) throw error;
  return data;
}
