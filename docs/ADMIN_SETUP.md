# Admin User Setup Instructions

## Method 1: Using Admin Setup Page (Recommended)

1. Navigate to: `http://your-app-url/admin-setup`
2. Click "एडमिन खाता बनाएं" (Create Admin Account)
3. Check email `prasadsarkate9699@gmail.com` for verification link
4. Click the verification link in email
5. Return to `/admin-setup` page
6. Click "एडमिन भूमिका असाइन करें" (Assign Admin Role)
7. Done! You can now access `/admin` dashboard

## Method 2: Manual SQL (If Method 1 fails)

If you already have an account with email `prasadsarkate9699@gmail.com`:

```sql
-- Update existing user to admin
UPDATE profiles 
SET role = 'admin' 
WHERE email = 'prasadsarkate9699@gmail.com';
```

## Method 3: Supabase Dashboard

1. Go to Supabase Dashboard
2. Navigate to Authentication > Users
3. Click "Add User"
4. Email: `prasadsarkate9699@gmail.com`
5. Password: `Prasad@9765`
6. Confirm email automatically: Yes
7. After user is created, go to Table Editor > profiles
8. Find the user by email
9. Edit the row and set `role` = `admin`
10. Save changes

## Verification

After setup, verify admin access:

1. Login with credentials:
   - Email: prasadsarkate9699@gmail.com
   - Password: Prasad@9765

2. Navigate to `/admin` - you should see the admin dashboard

3. Check that you can access:
   - `/admin/users` - User Management
   - `/admin/creator-applications` - Creator Applications
   - Other admin pages

## Troubleshooting

**If you can't access /admin:**
- Check that you're logged in
- Verify role is set to 'admin' in profiles table
- Clear browser cache and try again
- Check browser console for errors

**If signup fails:**
- User might already exist - try Method 2 or 3
- Check Supabase email settings
- Verify email confirmation is enabled

**If role update fails:**
- Check RLS policies allow updates
- Try running SQL directly in Supabase SQL Editor
- Verify you're updating the correct user ID
