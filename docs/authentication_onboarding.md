# Authentication & Onboarding Flow

## Authentication Methods

### Sign Up Options

1. **Email + Password**

   - Name (required)
   - Email (required)
   - Password (Firebase default: minimum 6 characters)
   - Content niche/interests selection

2. **Google Sign-in**

   - Auto-fill name and email from Google
   - Content niche/interests selection

3. **Apple Sign-in**
   - Auto-fill name and email from Apple (or anonymous)
   - Content niche/interests selection

### Sign In Options

1. **Email + Password**
2. **Google Sign-in**
3. **Apple Sign-in**

## Complete Authentication Flow

### Sign Up Flow

```
Welcome Screen
    ↓
Sign Up Options (Email/Google/Apple)
    ↓
[If Email] → Name/Email/Password Form
[If Social] → Social Provider Auth
    ↓
Content Niche Selection
    ↓
Email Verification Required
    ↓
Verification Success → Onboarding Tour
    ↓
Home Screen (Free Tier)
```

### Sign In Flow

```
Welcome Screen
    ↓
Sign In Options (Email/Google/Apple)
    ↓
Authentication
    ↓
[If verified] → Home Screen
[If not verified] → Email Verification Screen
```

## Content Niche Selection

### Niche Categories

```typescript
const CONTENT_NICHES = [
  "Tech & Gadgets",
  "Lifestyle & Vlogs",
  "Business & Productivity",
  "Health & Fitness",
  "Education & Tutorials",
  "Gaming",
  "Food & Cooking",
  "Travel",
  "Fashion & Beauty",
  "Comedy & Entertainment",
  "Music & Arts",
  "Sports",
  "Other",
];
```

### Selection Interface

- Multi-select (up to 3 niches)
- Visual cards with icons
- "Skip for now" option (can set later in Profile)
- Used for personalized hashtag suggestions

## Email System (Resend Integration)

### Email Types & Templates

#### 1. Welcome Email (After Signup)

```typescript
const WELCOME_EMAIL = {
  subject: "Welcome to Content Creator App! 🎬",
  template: `
    Hi {name},
    
    Welcome to Content Creator App! We're excited to help you streamline your content creation process.
    
    Here's what you can do right away:
    • Create your first Box and start organizing your ideas
    • Record voice memos and get instant transcriptions  
    • Use AI to refine your scripts and generate hashtags
    
    Ready to get started? Open the app and create your first piece of content!
    
    Happy creating,
    The Content Creator App Team
  `,
};
```

#### 2. Premium Upgrade Email

```typescript
const PREMIUM_UPGRADE_EMAIL = {
  subject: "Welcome to Premium! Unlimited creativity awaits 🚀",
  template: `
    Hi {name},
    
    Congratulations! You've upgraded to Content Creator App Premium.
    
    Your new premium features are now active:
    ✅ Unlimited Boxes
    ✅ Unlimited AI conversions
    ✅ Unlimited hashtag research
    ✅ Export to PDF/TXT
    ✅ Enhanced library features
    
    Start creating without limits!
    
    Best regards,
    The Content Creator App Team
  `,
};
```

#### 3. Account Deletion Confirmation

```typescript
const DELETION_CONFIRMATION_EMAIL = {
  subject: "Your account has been deleted",
  template: `
    Hi {name},
    
    This confirms that your Content Creator App account has been permanently deleted.
    
    All your data including:
    • Boxes and scripts
    • Idea Pool items  
    • Saved hashtag collections
    • Progress tracking data
    
    Has been completely removed from our servers.
    
    We're sorry to see you go. If you have any feedback about your experience, we'd love to hear from you.
    
    Thank you for using Content Creator App.
    
    The Content Creator App Team
  `,
};
```

### Resend Implementation

```typescript
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface EmailService {
  sendWelcomeEmail(user: User): Promise<void>;
  sendPremiumUpgradeEmail(user: User): Promise<void>;
  sendDeletionConfirmationEmail(user: User): Promise<void>;
}

const emailService: EmailService = {
  async sendWelcomeEmail(user) {
    await resend.emails.send({
      from: "Content Creator App <no-reply@coreate.com>",
      to: user.email,
      subject: WELCOME_EMAIL.subject,
      html: WELCOME_EMAIL.template.replace("{name}", user.name),
    });
  },

  // Similar implementation for other email types
};
```

## Onboarding Tour

### Tour Steps

1. **Welcome Screen**

   - "Let's create your first piece of content!"
   - Show Box concept explanation

2. **Home Screen Tour**

   - Highlight center ➕ button
   - Show Today's Target Card
   - Point to Recent Boxes area

3. **Create First Box**

   - Guided Box creation
   - Add first Idea with sample text or audio
   - Show Box status and progress

4. **AI Feature Demo**

   - Convert Idea to Rough Script (uses 1 AI conversion)
   - Show refinement process
   - Demonstrate value of AI assistance

5. **Library Introduction**

   - Show Idea Pool
   - Demonstrate hashtag research
   - Explain Text Snippets

6. **Progress Tracking**

   - Show daily/weekly/monthly views
   - Explain streak system
   - Set initial targets

7. **Tour Complete**
   - "You're all set! Start creating amazing content."
   - Direct to Home screen with first Box ready

## Password Requirements

### Firebase Default Validation

- Minimum 6 characters (Firebase Auth default)
- No special character requirements
- No uppercase requirements
- Clear error messages for invalid passwords

```typescript
const validatePassword = (password: string): boolean => {
  return password.length >= 6;
};

const PASSWORD_ERROR_MESSAGE = "Password must be at least 6 characters long";
```

## Email Verification

### Verification Flow

```typescript
// After signup
const sendVerificationEmail = async (user: User) => {
  await auth().currentUser?.sendEmailVerification();

  // Show verification screen
  // Allow resend after 60 seconds
  // Check verification status periodically
};

// Verification check
const checkVerificationStatus = async () => {
  await auth().currentUser?.reload();
  return auth().currentUser?.emailVerified;
};
```

### Verification UI

- Clear instructions
- Resend button with countdown
- "Check again" button
- Support contact if issues

## Password Reset

### Reset Flow

```typescript
const resetPassword = async (email: string) => {
  try {
    await auth().sendPasswordResetEmail(email);
    // Show success message
    // Redirect to sign in
  } catch (error) {
    // Handle errors (user not found, etc.)
  }
};
```

## Data Collection

### User Profile Structure

```typescript
interface UserProfile {
  uid: string;
  name: string;
  email: string;
  contentNiches: string[];
  createdAt: Date;
  emailVerified: boolean;
  isPremium: boolean;
  premiumStartDate?: Date;
  authProvider: "email" | "google" | "apple";
}
```

### Privacy Considerations

- Minimal data collection
- Clear privacy policy link during signup
- Option to update/delete profile data
- Transparent about data usage for AI features

## Error Handling

### Common Auth Errors

- Email already in use
- Invalid email format
- Weak password
- Network connectivity issues
- Social auth cancellation
- Email verification timeout

### User-Friendly Error Messages

```typescript
const AUTH_ERROR_MESSAGES = {
  "auth/email-already-in-use":
    "This email is already registered. Try signing in instead.",
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/user-not-found": "No account found with this email.",
  "auth/wrong-password":
    "Incorrect password. Try again or reset your password.",
  "auth/network-request-failed":
    "Connection issue. Please check your internet and try again.",
};
```

## Security Considerations

### Firebase Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### Data Protection

- Encrypt sensitive data in transit
- Use Firebase Auth tokens for API calls
- Implement session timeout
- Secure storage for local data (MMKV encryption)

This authentication system provides a smooth onboarding experience while collecting necessary user data for personalization and ensuring proper security practices.
