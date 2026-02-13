# Random Video Chat Web Application Requirements Document

## 1. Application Overview

### 1.1 Application Name
Random Video Chat

### 1.2 Application Description
A modern, privacy-first random video chat web application that enables anonymous peer-to-peer video conversations. Users can create profiles, join instantly, and engage in video/audio communication with built-in privacy and safety controls. The application supports both one-on-one random chat and group chat modes, with a complete multi-page structure including user accounts, creator accounts, premium subscription features, comprehensive admin panel, and creator program with verification system. New users can chat freely for 20 minutes or 5-10 matches before mandatory login is required.

## 2. Application Pages Structure

### 2.1 Home Page
- Welcome section with application introduction
- Main navigation menu
- Interests input field for keyword entry (e.g., Gaming, Music)
- Language dropdown selector for language preference matching
- Quick access buttons:
  - Join Call (redirects to Chat Page)
  - Create Profile
  - Login/Signup
  - Explore Features
- Feature highlights section
- Active user count display
- Call-to-action for premium membership
- Professional footer with links to Privacy Policy, Terms of Service, and Safety Guidelines
- Safety First banner (auto-dismiss after 5-6 seconds)

### 2.2 Profile Creation Page
- Name input field (required before joining calls)
- Gender selection (Male/Female options)
- Avatar selection or upload option
- Bio/description field (optional)
- Save Profile button
- Skip and Join as Guest option
- Professional footer with links to Privacy Policy, Terms of Service, and Safety Guidelines
- Safety First banner (auto-dismiss after 5-6 seconds)

### 2.3 Login/Signup Page
- User Account registration and login
- Login with Google button (OSS Google login)
- Email Login option with email and password fields
- Creator Account registration and login
- Forgot password link
- Toggle between Login and Signup forms
- Professional footer with links to Privacy Policy, Terms of Service, and Safety Guidelines
- Safety First banner (auto-dismiss after 5-6 seconds)

### 2.4 Chat Page
- Main video chat interface
- Video display area with local and remote feeds
- Interest tags display below user's video during chat
- Verified Creator badge display (blue/gold badge) during video chats for approved creators
- Side-chat overlay panel with interactive GIF actions
- Gender Filter section positioned above the Start button:
  - Three filter options: Male, Female, Both
  - Male and Female options styled as premium features with PRO or Gold badge
  - Both option available for all users
  - Visual indication of selected filter
- Control buttons bar
- Start button
- Functional Report User button
- Functional Block button
- Status indicator section
- Mode selector (Duo Chat / Group Chat) with clear visual indication of selected mode
- Room ID display and sharing interface (Group mode)
- Session timer display for guest users
- Mandatory Login Popup modal
- Professional footer with links to Privacy Policy, Terms of Service, and Safety Guidelines
- Safety First banner (auto-dismiss after 5-6 seconds)

### 2.5 User Dashboard
- Profile overview and edit options
- Call history
- Saved contacts or favorites
- Account settings
- Subscription status
- Privacy settings
- Join Creator Program button (visible for eligible users)
- Professional footer with links to Privacy Policy, Terms of Service, and Safety Guidelines
- Safety First banner (auto-dismiss after 5-6 seconds)

### 2.6 Profile Page
- Avatar upload functionality
- Nickname setting field
- Interests/tags input and management
- Profile information display
- Verified Creator badge display (blue/gold badge) for approved creators
- Subscribe button (visible when viewing creator profiles)
- Edit profile button
- Save changes button
- Professional footer with links to Privacy Policy, Terms of Service, and Safety Guidelines
- Safety First banner (auto-dismiss after 5-6 seconds)

### 2.7 Creator Dashboard
- Creator profile management
- Content creation tools
- Set monthly subscription price interface
- Active subscribers list display
- Earnings overview:
  - Total revenue display
  - Platform commission (10%) deduction display
  - Net earnings (90%) display
- Request Payout button
- Analytics and statistics
- Monetization options
- Subscriber management
- Locked content management for subscribers
- Private video call scheduling for subscribers
- Professional footer with links to Privacy Policy, Terms of Service, and Safety Guidelines
- Safety First banner (auto-dismiss after 5-6 seconds)

### 2.8 Premium/Subscription Page
- Premium membership plans display
- Feature comparison (Free vs Premium)
- Pricing tiers
- Payment integration
- Subscription management
- Benefits overview
- Professional footer with links to Privacy Policy, Terms of Service, and Safety Guidelines

### 2.9 Features Page
- Detailed explanation of all application features
- Video demonstrations or screenshots
- User guides and tutorials
- FAQ section
- Professional footer with links to Privacy Policy, Terms of Service, and Safety Guidelines

### 2.10 Settings Page
- Account settings
- Privacy controls
- Notification preferences
- Video/audio quality settings
- Language preferences
- Theme selection (Dark/Light mode)
- Professional footer with links to Privacy Policy, Terms of Service, and Safety Guidelines

### 2.11 About/Contact Page
- About the application
- Team information
- Contact form
- Support resources
- Terms of service and privacy policy links
- Professional footer with links to Privacy Policy, Terms of Service, and Safety Guidelines

### 2.12 Privacy Policy Page
- Comprehensive privacy policy content
- Information collection and usage details
- Data protection measures
- User rights and choices
- Cookie policy
- Contact information for privacy concerns
- Professional footer with links to Privacy Policy, Terms of Service, and Safety Guidelines

### 2.13 Terms of Service Page
- Complete terms and conditions
- User responsibilities and obligations
- Service usage guidelines
- Account termination policies
- Limitation of liability
- Dispute resolution procedures
- Professional footer with links to Privacy Policy, Terms of Service, and Safety Guidelines

### 2.14 Safety Guidelines Page
- Community safety standards
- Acceptable use policies
- Reporting mechanisms
- Safety tips for users
- Content moderation policies
- Consequences for violations
- Professional footer with links to Privacy Policy, Terms of Service, and Safety Guidelines

### 2.15 Creator Program Onboarding Pages

#### 2.15.1 Creator Terms & Conditions Page
- Professional Terms & Conditions specific to Creator Program
- Accept checkbox for agreement
- Continue button (enabled only after acceptance)
- Cancel/Back button
- Professional footer with links to Privacy Policy, Terms of Service, and Safety Guidelines

#### 2.15.2 Creator Application Form Page
- Social media links input fields (Instagram, YouTube, Twitter, etc.)
- Bio/description textarea
- Additional information fields
- Next button to proceed to verification
- Professional footer with links to Privacy Policy, Terms of Service, and Safety Guidelines

#### 2.15.3 Live Verification Video Page
- Camera access request and activation
- Live video preview with timestamp and date overlay
- 30-second recording timer
- Start Recording button
- Stop Recording button
- Submit Application button
- Retake option
- Professional footer with links to Privacy Policy, Terms of Service, and Safety Guidelines

### 2.16 Admin Panel Pages (Accessible only to admin roles)

#### 2.16.1 Admin Dashboard
- Total users count display
- Active premium members count display
- Total revenue display
- Pending creator applications count display
- Quick access navigation to all admin sections
- Professional footer with links to Privacy Policy, Terms of Service, and Safety Guidelines

#### 2.16.2 User Management Page
- Complete user list table with search and filter options
- User details display (name, email, role, status, join date)
- Role change functionality (User to Admin/Creator)
- Ban user button with confirmation
- Suspend user button with confirmation
- User activity logs
- Professional footer with links to Privacy Policy, Terms of Service, and Safety Guidelines

#### 2.16.3 Premium Management Page
- Premium subscribers table showing:
  - User name
  - Plan purchased
  - Price paid
  - Purchase date
  - Expiry date
  - Status
- Manual price adjustment interface for plans
- Search and filter options
- Export data functionality
- Professional footer with links to Privacy Policy, Terms of Service, and Safety Guidelines

#### 2.16.4 Creator Approval System Page
- Pending creator applications list
- Application details view:
  - Applicant information
  - Social media links
  - Bio
  - Verification video playback with timestamp
- Approve button
- Reject button with reason input
- Application history and status tracking
- Professional footer with links to Privacy Policy, Terms of Service, and Safety Guidelines

## 3. Core Features

### 3.1 Guest Session Management
- New users can start chatting immediately without login
- Session timer tracks guest usage time (20 minutes maximum)
- Match counter tracks number of connections (5-10 matches maximum)
- Session data stored in browser session storage
- Timer and match count displayed subtly in the interface for guest users
- Mandatory Login Popup triggered when either limit is reached:
  - 20 minutes of total chat time elapsed
  - OR 5-10 matches completed
- Popup blocks further chat functionality until user signs up or logs in
- Session timer resets upon successful login/signup

### 3.2 Mandatory Login Popup
- Modal overlay with backdrop blur
- Clear message explaining login requirement
- Two primary action buttons:
  - Sign Up button
  - Login button
- Display of benefits after login:
  - Unlimited chat time
  - Unlimited matches
  - Profile customization
  - Chat history
  - Other registered user benefits
- Non-dismissible popup (no close button or click-outside-to-close)
- Redirects to Login/Signup page upon button click
- Popup remains until user completes authentication

### 3.3 User Authentication System
- Login with Google (OSS Google login method)
- Email Login with email and password
- User registration and authentication
- Profile creation with name, gender, and avatar
- Account management
- Login/logout functionality
- Guest mode option with time and match limitations
- Role-based access control (User, Creator, Admin)

### 3.4 Default Admin Account
- Pre-configured admin user account:
  - Email: prasadsarkate9699@gmail.com
  - Password: Prasad@9765
  - Role: Admin
- Admin account created during initial system setup
- Full admin panel access granted to this account

### 3.5 Profile Management
- Avatar upload functionality
- Nickname setting and editing
- Interests/tags input and management
- Interest tags display below user's video during chat sessions
- Profile information editing and saving
- Verified Creator badge display for approved creators

### 3.6 Creator Account System
- Separate creator registration
- Creator profile with enhanced features
- Content creation capabilities
- Monetization tools
- Analytics dashboard
- Subscription pricing management
- Subscriber list management
- Earnings tracking and payout requests
- Locked content and private video call features for subscribers

### 3.7 Creator Program & Verification System

#### 3.7.1 Join Creator Program
- Join Creator Program button visible in user profile for eligible users
- Multi-step onboarding flow:
  1. Terms & Conditions acceptance page
  2. Application form with social links and bio
  3. Live verification video recording (30 seconds)
- Camera integration for live video recording
- Timestamp and date overlay on verification video
- Application submission to admin for review

#### 3.7.2 Verification Badge
- Blue/gold Verified Creator badge awarded upon admin approval
- Badge displayed on creator profile page
- Badge displayed during video chats
- Badge visible to all users viewing creator content

### 3.8 Admin Panel System

#### 3.8.1 Admin Dashboard
- Secure access restricted to admin roles only
- Real-time statistics display:
  - Total users count
  - Active premium members count
  - Total revenue
  - Pending creator applications count
- Quick navigation to all admin management sections

#### 3.8.2 User Management
- View all registered users in searchable table
- User details display (name, email, role, status, registration date)
- Role modification functionality:
  - Change User to Admin
  - Change User to Creator
  - Change Creator to User
- Ban user functionality with confirmation dialog
- Suspend user functionality with duration selection
- User activity and action logs

#### 3.8.3 Premium Management
- Premium subscribers table with complete transaction details:
  - User information
  - Plan name
  - Price paid
  - Purchase date
  - Expiry date
  - Payment status
- Manual price adjustment for premium plans
- Search and filter by user, plan, date range
- Export functionality for reports

#### 3.8.4 Creator Approval System
- Dedicated section for reviewing creator applications
- Application details view:
  - Applicant personal information
  - Social media links verification
  - Bio and additional information
  - Verification video playback with timestamp overlay
- Approve button to grant creator status and verified badge
- Reject button with reason input field
- Application status tracking (Pending, Approved, Rejected)
- Notification system to inform applicants of decision

#### 3.8.5 Security & Access Control
- Admin-only URL protection (/admin)
- Automatic redirection for non-admin users attempting to access admin panel
- Secure authentication and authorization checks
- Activity logging for all admin actions

### 3.9 Subscription & Monetization System

#### 3.9.1 Creator Subscription Pricing
- Creators can set their own monthly subscription price
- Price management interface in Creator Dashboard
- Currency support (configurable)
- Price change history tracking

#### 3.9.2 User Subscription Flow
- Subscribe button visible on creator profiles
- Subscription payment processing
- Revenue split logic:
  - 90% to Creator's wallet
  - 10% to Admin's wallet (platform commission)
- Subscription status tracking (Active, Expired, Cancelled)
- Auto-renewal functionality

#### 3.9.3 Creator Earnings & Payouts
- Earnings dashboard showing:
  - Total revenue
  - Platform commission (10%)
  - Net earnings (90%)
  - Pending payout amount
  - Paid out amount
- Request Payout button for withdrawal
- Payout request processing by admin
- Transaction history and records

#### 3.9.4 Locked Content & Private Calls
- Creators can offer locked content to subscribers only
- Private video call scheduling for subscribers
- Access control based on subscription status
- Subscriber-only features and benefits

### 3.10 Chat Modes

#### 3.10.1 Duo Chat Mode (One-on-One)
- Default mode for random video chat
- Connects only two users at a time
- Skip button connects to a new single user only
- Ensures strict peer-to-peer connection
- Clear visual indication when Duo Chat mode is active
- Available for both guest and logged-in users (subject to guest limitations)

#### 3.10.2 Group Chat Mode
- Separate mode accessible via dedicated Group Chat button
- Users can share unique room IDs to join the same group session
- Multiple users can connect in the same video chat room
- ID-based room joining mechanism
- Supports group text chat functionality
- Clear visual indication when Group Chat mode is active
- Available for both guest and logged-in users (subject to guest limitations)

### 3.11 Video Communication
- Peer-to-peer video and audio connection using WebRTC
- Low-latency real-time communication
- Split-screen video layout (Duo mode)
- Multi-user video grid layout (Group mode)
- Interest tags displayed below user's video feed
- Verified Creator badge displayed during video chats
- All basic video features FREE for logged-in users

### 3.12 Connection Management
- Skip button correctly disconnects current user and connects to only one new user
- Prevents multiple users from connecting simultaneously in Duo mode
- Proper session cleanup when user skips or disconnects
- Match counter increments with each new connection for guest users

### 3.13 Privacy & Safety Controls
- Safety First banner displayed on key pages (Home, Profile Creation, Login/Signup, Chat, User Dashboard, Creator Dashboard, Profile Page)
- Banner auto-dismisses after 5-6 seconds upon page load
- Blur Video toggle button
- Functional Report User button with popup interface
- Functional Block button with confirmation
- Report popup with predefined reasons:
  - Inappropriate content
  - Harassment
  - Spam
  - Nudity or sexual content
  - Violence or threats
  - Hate speech
  - Impersonation
  - Other (with text input field)
- Automated text filtering for abusive language
- Block user functionality with immediate effect
- Privacy settings management

### 3.14 Text Chat
- Side-chat overlay with clean chat bubble design
- Real-time text messaging
- Message filtering for inappropriate content
- Group chat text messaging in Group Chat mode
- Interactive GIF actions including:
  - Kiss
  - Love
  - Hug
  - Wave
  - Thumbs Up
  - Other unique animated actions
- All basic text chat features FREE for logged-in users

### 3.15 Gender Filter Feature
- Gender filter options positioned above the Start button
- Three filter choices:
  - Male (Premium feature with PRO or Gold badge)
  - Female (Premium feature with PRO or Gold badge)
  - Both (Available for all users)
- Visual styling to distinguish premium options from free option
- Selected filter state indication
- When Male or Female filter is selected by non-premium user:
  - Display professional Upgrade to Premium popup
  - Popup includes premium benefits list:
    - Unlimited Matches
    - Ad-free experience
    - Other premium benefits
  - Call-to-action button to upgrade
  - Close or dismiss option
- Premium users can use all gender filter options without restrictions

### 3.16 Interests and Language Matching
- Interests input field on homepage for keyword entry (e.g., Gaming, Music)
- Language dropdown selector on homepage for language preference selection
- Matching algorithm prioritizes connecting users with similar interests
- Matching algorithm prioritizes connecting users with the same language preference
- Interest-based and language-based matching logic integrated into user connection system

### 3.17 Premium Features
- Ad-free experience
- Priority matching
- Gender-specific filtering (Male/Female options)
- Unlimited matches
- Extended group chat capabilities
- Advanced filters and preferences
- Enhanced profile customization
- Exclusive creator tools

### 3.18 User Interface Elements
- Status indicators:
  - Real-time active user count
  - Searching status
  - Connected status
  - Current mode (Duo / Group) with clear visual feedback
  - Session timer for guest users
  - Match counter for guest users
- Modern, minimalist design
- Mobile-responsive layout
- Error state handling
- Auto-dismissing Safety First banner (5-6 seconds)
- Report User popup modal
- Block confirmation dialog
- Upgrade to Premium popup modal
- Mandatory Login Popup modal
- Interest tags display component below video feeds
- Gender filter component with premium badges
- Interests input field component on homepage
- Language dropdown selector component on homepage
- Verified Creator badge component (blue/gold)
- Subscribe button component on creator profiles

### 3.19 Navigation
- Top navigation bar with menu items
- Breadcrumb navigation
- Quick access sidebar
- Admin panel navigation (admin-only)
- Professional footer navigation with links to:
  - Privacy Policy
  - Terms of Service
  - Safety Guidelines
  - About
  - Contact
  - Features
  - Help Center

## 4. Design Requirements

### 4.1 UI/UX Style
- Professional, premium video chat application aesthetic
- Modern Dark Mode theme as the primary design
- Sleek color palette featuring Deep Charcoal and Electric Blue
- Clean and minimalist design
- Fully responsive design for mobile, tablet, and desktop
- Consistent design language throughout the application
- Smooth transitions and animations
- Auto-dismissing Safety First banner with fade-out animation
- Professional modal design for Report User popup
- Professional modal design for Upgrade to Premium popup
- Professional modal design for Mandatory Login Popup
- Confirmation dialog design for Block functionality
- Premium badge styling (PRO or Gold) for gender filter options
- Verified Creator badge styling (blue/gold) with professional appearance
- Subtle timer and match counter display for guest users
- Admin panel professional dashboard design
- Creator onboarding flow modern interface design

### 4.2 Visual Design Elements
- Rounded corners (16px) applied to video windows
- Subtle shadows on video windows for depth and premium feel
- Smooth loading animation or pulse effect displayed while searching for a stranger
- App-like bottom navigation bar for mobile devices
- Glassmorphism effects where appropriate
- Modal overlay with backdrop blur for Report User popup
- Modal overlay with backdrop blur for Upgrade to Premium popup
- Modal overlay with backdrop blur for Mandatory Login Popup
- Clear visual feedback for Block action
- Interest tags styled as badges or chips below video feeds
- Premium badges (PRO or Gold) styled with gradient or metallic effect
- Verified Creator badge styled with blue/gold gradient or metallic effect
- Gender filter buttons with distinct styling for premium vs free options
- Interests input field styled with modern text input design
- Language dropdown styled with modern select/dropdown design
- Timer display styled as subtle countdown indicator
- Match counter styled as subtle numeric indicator
- Subscribe button styled with prominent call-to-action design
- Admin panel dashboard cards with statistics visualization
- Creator application review interface with video player styling
- Timestamp overlay styling on verification videos

### 4.3 Layout Components
- Responsive navigation header
- Video display area with 16px rounded corners and subtle shadows (Chat Page)
- Interest tags display area positioned below video feeds
- Verified Creator badge display positioned on profile and during video chats
- Gender filter component positioned above Start button with three options
- Interests input field component on homepage
- Language dropdown selector component on homepage
- Side-chat overlay panel with GIF action buttons (Chat Page)
- Control buttons bar with Report User and Block buttons
- Report User popup modal with reason selection
- Upgrade to Premium popup modal with benefits list
- Mandatory Login Popup modal with sign up/login options
- Block confirmation dialog
- Status indicator section
- Session timer display component for guest users
- Match counter display component for guest users
- Mode selector interface with visual state indication
- Room ID display and sharing interface
- Dashboard widgets
- Form layouts with gender selection
- Profile page layout with avatar upload, nickname field, and interests/tags management
- Subscribe button component on creator profiles
- Card-based content display
- Modal dialogs for actions
- Professional footer with organized link sections
- Safety First banner component (auto-dismiss after 5-6 seconds)
- Bottom navigation bar for mobile responsive layout
- Legal pages layout (Privacy Policy, Terms of Service, Safety Guidelines)
- Creator onboarding flow layout (Terms, Form, Video Recording)
- Admin panel dashboard layout with statistics cards
- Admin user management table layout
- Admin premium management table layout
- Admin creator approval interface layout
- Creator Dashboard earnings display layout
- Creator subscription pricing management interface
- Creator subscriber list table layout

## 5. Technical Implementation

### 5.1 Frontend Stack
- React.js with Tailwind CSS for styling
- React Router for multi-page navigation
- WebRTC for peer-to-peer video/audio connection
- PeerJS library for simplified WebRTC implementation

### 5.2 Key Functionalities
- Multi-page routing and navigation
- User authentication with Google (OSS Google login method)
- Email-based authentication with email and password
- User authorization and session management
- Role-based access control (User, Creator, Admin)
- Default admin account initialization with email prasadsarkate9699@gmail.com and password Prasad@9765
- Guest session management with browser session storage
- Session timer implementation (20-minute countdown)
- Match counter implementation (5-10 matches tracking)
- Mandatory Login Popup trigger logic
- Mandatory Login Popup display and interaction handling
- Profile creation and management with gender selection
- Avatar upload and storage
- Nickname setting and editing
- Interests/tags input, storage, and management
- Interest tags display below video feeds during chat
- Interests input field functionality on homepage
- Language dropdown selector functionality on homepage
- Interest-based matching algorithm implementation
- Language-based matching algorithm implementation
- WebRTC peer connection establishment
- Real-time video/audio streaming
- Text chat messaging with interactive GIF actions
- User matching and connection management
- Gender-based filtering logic
- Premium subscription status verification
- Gender filter selection handling
- Upgrade to Premium popup trigger and display
- Premium benefits presentation
- Room-based group connection management
- Real-time active user tracking
- Error handling for disconnection scenarios
- Privacy controls (blur video feature)
- Safety features (report and skip functionality)
- Report User popup functionality with reason selection and submission
- Block user functionality with immediate connection termination
- Report submission handling and storage
- Blocked users list management
- Session cleanup on skip
- Room ID generation and sharing
- Group text chat functionality
- Premium subscription management
- Payment processing integration
- Creator account features
- Analytics and reporting
- Auto-dismissing Safety First banner with timer functionality
- Chat mode visual state management (Duo/Group indication)
- GIF action library integration for chat interactions
- Loading animation or pulse effect during stranger search
- Mobile-responsive bottom navigation implementation
- Professional footer rendering across all pages
- Legal pages content rendering (Privacy Policy, Terms of Service, Safety Guidelines)
- Premium badge rendering on gender filter options
- Upgrade popup modal functionality
- Session timer countdown and display
- Match counter increment and display
- Mandatory Login Popup modal functionality
- Verified Creator badge rendering on profiles and during video chats
- Subscribe button functionality on creator profiles
- Creator Program onboarding flow:
  - Terms & Conditions acceptance logic
  - Application form submission
  - Camera access and live video recording (30 seconds)
  - Timestamp and date overlay on video
  - Video upload and storage
- Admin panel access control and redirection
- Admin dashboard statistics calculation and display
- Admin user management:
  - User list retrieval and display
  - Role change functionality
  - Ban user functionality
  - Suspend user functionality
- Admin premium management:
  - Premium subscribers list display
  - Manual price adjustment for plans
- Admin creator approval system:
  - Pending applications retrieval
  - Application details display
  - Verification video playback
  - Approve/Reject functionality
  - Notification to applicants
- Creator subscription pricing management
- Creator subscriber list display
- Creator earnings calculation (90% of revenue)
- Platform commission calculation (10% of revenue)
- Creator payout request functionality
- Subscription payment processing
- Revenue split logic implementation
- Locked content access control for subscribers
- Private video call scheduling for subscribers

### 5.3 Database Schema

#### 5.3.1 Users Table
- user_id (primary key)
- email (unique)
- password_hash
- name
- gender
- avatar_url
- bio
- interests (array or JSON)
- role (User, Creator, Admin)
- is_verified_creator (boolean)
- is_banned (boolean)
- is_suspended (boolean)
- suspension_end_date (timestamp)
- created_at (timestamp)
- updated_at (timestamp)

#### 5.3.2 Creator Applications Table
- application_id (primary key)
- user_id (foreign key)
- social_links (JSON)
- bio (text)
- verification_video_url (string)
- video_timestamp (timestamp)
- application_status (Pending, Approved, Rejected)
- rejection_reason (text)
- submitted_at (timestamp)
- reviewed_at (timestamp)
- reviewed_by_admin_id (foreign key)

#### 5.3.3 Creator Subscription Pricing Table
- pricing_id (primary key)
- creator_id (foreign key)
- subscription_price (decimal)
- currency (string)
- is_active (boolean)
- created_at (timestamp)
- updated_at (timestamp)

#### 5.3.4 Subscriptions Table
- subscription_id (primary key)
- user_id (foreign key)
- creator_id (foreign key)
- subscription_price (decimal)
- start_date (timestamp)
- expiry_date (timestamp)
- status (Active, Expired, Cancelled)
- auto_renew (boolean)
- created_at (timestamp)
- updated_at (timestamp)

#### 5.3.5 Subscription Transactions Table
- transaction_id (primary key)
- subscription_id (foreign key)
- user_id (foreign key)
- creator_id (foreign key)
- amount_paid (decimal)
- platform_commission (decimal, 10% of amount_paid)
- creator_earnings (decimal, 90% of amount_paid)
- payment_status (string)
- transaction_date (timestamp)

#### 5.3.6 Creator Earnings Table
- earnings_id (primary key)
- creator_id (foreign key)
- total_earnings (decimal)
- pending_payout (decimal)
- paid_out (decimal)
- last_updated (timestamp)

#### 5.3.7 Payout Requests Table
- payout_request_id (primary key)
- creator_id (foreign key)
- amount_requested (decimal)
- request_status (Pending, Approved, Rejected, Paid)
- requested_at (timestamp)
- processed_at (timestamp)
- processed_by_admin_id (foreign key)

#### 5.3.8 Admin Commission Tracking Table
- commission_id (primary key)
- transaction_id (foreign key)
- admin_id (foreign key)
- commission_amount (decimal)
- recorded_at (timestamp)

#### 5.3.9 Premium Plans Table
- plan_id (primary key)
- plan_name (string)
- price (decimal)
- currency (string)
- duration_days (integer)
- features (JSON)
- is_active (boolean)
- created_at (timestamp)
- updated_at (timestamp)

#### 5.3.10 Premium Subscriptions Table
- premium_subscription_id (primary key)
- user_id (foreign key)
- plan_id (foreign key)
- purchase_date (timestamp)
- expiry_date (timestamp)
- status (Active, Expired, Cancelled)
- created_at (timestamp)
- updated_at (timestamp)

#### 5.3.11 Locked Content Table
- content_id (primary key)
- creator_id (foreign key)
- content_type (Video, Image, Text, etc.)
- content_url (string)
- title (string)
- description (text)
- is_locked (boolean)
- created_at (timestamp)

#### 5.3.12 Private Call Bookings Table
- booking_id (primary key)
- subscriber_id (foreign key)
- creator_id (foreign key)
- scheduled_time (timestamp)
- duration_minutes (integer)
- status (Scheduled, Completed, Cancelled)
- created_at (timestamp)

## 6. Legal Pages Content

### 6.1 Privacy Policy Page Content
- Introduction and scope of privacy policy
- Types of information collected (personal, usage, device)
- How information is collected (registration, cookies, analytics)
- Purpose of data collection and usage
- Data sharing and disclosure policies
- Third-party services and integrations
- Data security measures and encryption
- User rights (access, correction, deletion)
- Cookie policy and management
- Children's privacy protection
- International data transfers
- Policy updates and notifications
- Contact information for privacy inquiries

### 6.2 Terms of Service Page Content
- Acceptance of terms
- Service description and availability
- User eligibility and age requirements
- Account registration and security
- User responsibilities and conduct
- Prohibited activities and content
- Intellectual property rights
- User-generated content policies
- Service modifications and termination
- Limitation of liability
- Indemnification clauses
- Dispute resolution and arbitration
- Governing law and jurisdiction
- Severability and entire agreement
- Contact information for legal matters

### 6.3 Safety Guidelines Page Content
- Community standards overview
- Acceptable use policies
- Prohibited content and behavior:
  - Nudity and sexual content
  - Harassment and bullying
  - Hate speech and discrimination
  - Violence and threats
  - Spam and scams
  - Impersonation and fraud
- Safety tips for users:
  - Protecting personal information
  - Recognizing suspicious behavior
  - Using privacy controls
  - Reporting concerns
- Reporting mechanisms and procedures
- Content moderation process
- Consequences for violations:
  - Warnings
  - Temporary suspension
  - Permanent ban
- Appeal process
- Resources for support and assistance
- Contact information for safety concerns

### 6.4 Creator Program Terms & Conditions Content
- Creator Program overview and purpose
- Eligibility requirements for creators
- Application and verification process
- Creator responsibilities and obligations
- Content guidelines and standards
- Monetization policies and revenue sharing (90% creator, 10% platform)
- Subscription pricing guidelines
- Payout terms and conditions
- Intellectual property rights for creator content
- Prohibited activities for creators
- Account suspension and termination policies
- Dispute resolution for creators
- Platform commission structure
- Creator support and resources
- Contact information for creator inquiries