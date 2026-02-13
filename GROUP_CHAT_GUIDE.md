# RandomChat - Group Video Chat Guide

## Understanding Peer IDs

RandomChat uses **two separate peer systems**:

1. **Duo Peer ID** - For 1-on-1 random matching
   - Used when you click "Connect" or "Skip" buttons
   - Automatically matches you with random users
   - Changes each session

2. **Group Peer ID** - For multi-user group calls
   - Used when you click "Group Chat" button
   - Requires manual ID sharing with friends
   - Different from your Duo ID
   - Changes each session

## How to Start a Group Video Call (Simplified with Auto-Mesh)

### Method 1: One Person Shares ID (Recommended)

**Step 1: Host Setup**
1. Click the **"Group Chat"** button in the header
2. The dialog will open and initialize your Group Peer
3. Wait for your **Group ID** to appear (replaces "Initializing...")
4. Click the **Copy button** to copy your Group ID
5. Share this ID with all friends you want in the call
6. **Keep the dialog open** - this allows you to receive incoming connections

**Step 2: All Participants Join**
Each participant should:
1. Click the **"Group Chat"** button
2. Wait for their Group Peer to initialize
3. In the "Participants' IDs" text area, enter **ONLY the host's Group ID**
4. Click **"Start Group Call"**
5. Connection will be established!

**Step 3: Automatic Full Mesh**
- Once connected to the host, you'll automatically connect to all other participants
- The system exchanges peer IDs and creates connections between everyone
- Everyone will see everyone else in the grid
- No need to manually enter all IDs!

### Method 2: Everyone Enters All IDs (Alternative)

If you prefer manual control:
1. Everyone opens the Group Chat dialog
2. Everyone shares their Group ID with everyone else
3. Each person enters all other participants' IDs (one per line or comma-separated)
4. Everyone clicks "Start Group Call"
5. Full mesh network is established

## How the Auto-Mesh Works

When you connect to someone:
1. You establish a direct connection with them
2. They send you a list of everyone they're connected to
3. You automatically connect to those people too
4. They announce you to their connections
5. Everyone connects to everyone = Full Mesh Network!

**Example:**
- User A connects to User B
- User B is already connected to User C
- User A automatically connects to User C
- Now all three are connected to each other!

## Important Tips

✅ **DO:**
- Keep the Group Chat dialog open when waiting for connections
- Share your Group ID (not your Duo ID) for group calls
- Make sure camera/microphone permissions are granted
- Wait a few seconds for automatic connections to establish
- Only need to enter ONE person's ID (the host)

❌ **DON'T:**
- Don't close the dialog immediately after sharing your ID
- Don't mix Duo IDs and Group IDs
- Don't use the Skip button in group mode (it's for duo only)
- Don't worry if you don't see everyone immediately (auto-mesh takes a few seconds)

## Troubleshooting

**Problem: I can't see all participants**
- Solution: Wait 5-10 seconds for auto-mesh to complete
- Solution: Check browser console (F12) for connection logs
- Solution: Make sure everyone has stable internet

**Problem: Friends can't connect to me**
- Solution: Make sure you have the Group Chat dialog open
- Solution: Verify you shared your Group ID (not Duo ID)
- Solution: Check that camera/microphone permissions are granted

**Problem: I can't see my Group ID**
- Solution: Wait a few seconds for initialization
- Solution: Refresh the page and try again
- Solution: Check browser console for errors

**Problem: Connection drops**
- Solution: Check your internet connection
- Solution: Refresh and reconnect
- Solution: Make sure all participants have stable connections

**Problem: Only seeing some participants**
- Solution: Wait for auto-mesh to complete (can take 10-15 seconds)
- Solution: Check if those participants have their dialog open
- Solution: Try refreshing and reconnecting

## Features in Group Mode

- ✨ Unlimited participants
- 🔄 Automatic mesh networking (everyone connects to everyone)
- 📹 Dynamic video grid layout (responsive to screen size)
- 💬 Group text chat
- 🎤 Audio/Video controls
- 🔒 Privacy blur option
- 📱 Mobile responsive
- 🚀 Only need to share ONE ID (host's ID)

## Responsive Layout

The video grid automatically adjusts:
- **1-2 users**: Large video tiles
- **3-4 users**: 2x2 grid
- **5-6 users**: 2x3 grid
- **7-9 users**: 3x3 grid
- **10+ users**: 4x4 grid (scrollable)

## Switching Between Modes

- **Duo Mode**: Click "Connect" or "Skip" for 1-on-1 chats
- **Group Mode**: Click "Group Chat" for multi-user calls
- You can switch modes anytime by clicking "Leave Group"

---

**Need Help?** Check the browser console (F12) for detailed connection logs showing auto-mesh progress.
