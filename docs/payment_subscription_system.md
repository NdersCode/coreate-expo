# Payment & Subscription System

## Subscription Model

### Pricing Strategy

```
FREE TIER
- 2 Boxes maximum
- 12 AI conversions/month
- 8 Idea Pool items
- 4 hashtag research queries/month
- Basic progress tracking

PREMIUM TIER
- Monthly: $2.99/month
- Yearly: $24.99/year (Save $10.89 - 2 months free)

Features:
- Unlimited Boxes
- Unlimited AI conversions
- Unlimited Idea Pool
- Unlimited hashtag research
- Export features (PDF/TXT)
- Copy hashtag collections
- Priority support
```

### Payment Integration

#### iOS Implementation (Required)

```typescript
// React Native IAP integration
import {
  purchaseUpdatedListener,
  purchaseErrorListener,
  requestPurchase,
  getSubscriptions,
  initConnection,
  endConnection,
} from "react-native-iap";

const PREMIUM_MONTHLY_ID = "premium_monthly";
const PREMIUM_YEARLY_ID = "premium_yearly";

const initIAP = async () => {
  try {
    await initConnection();
    const products = await getSubscriptions([
      PREMIUM_MONTHLY_ID,
      PREMIUM_YEARLY_ID,
    ]);

    // Apple handles regional pricing automatically
    products.forEach((product) => {
      console.log(`${product.productId}: ${product.localizedPrice}`);
      // Examples:
      // premium_monthly: $2.99 (US), €2.99 (EU), £2.99 (UK), ¥370 (JP)
    });

    return products;
  } catch (error) {
    console.error("IAP initialization failed:", error);
  }
};
```


### Regional Pricing Strategy

```typescript
// App Store Connect Product Configuration
const SUBSCRIPTION_PRODUCTS = {
  premium_monthly: {
    productId: "premium_monthly",
    basePriceUSD: 2.99,
    // Apple automatically converts to local currency and pricing
    // Examples of Apple's automatic regional pricing:
    // US: $2.99, EU: €2.99, UK: £2.99, Japan: ¥370
    // Canada: CAD $3.99, Australia: AUD $4.49
  },
  premium_yearly: {
    productId: "premium_yearly",
    basePriceUSD: 24.99,
    // Apple handles regional variations and tax inclusion
    // Savings calculation varies by region due to currency conversion
  },
};

// UI Implementation with Dynamic Pricing
const PricingDisplay = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    initIAP().then(setProducts);
  }, []);

  const monthlyProduct = products.find(
    (p) => p.productId === "premium_monthly"
  );
  const yearlyProduct = products.find((p) => p.productId === "premium_yearly");

  const calculateSavings = () => {
    if (!monthlyProduct || !yearlyProduct) return "";

    const monthlyPrice = parseFloat(monthlyProduct.price);
    const yearlyPrice = parseFloat(yearlyProduct.price);
    const monthlyCost = monthlyPrice * 12;
    const savings = monthlyCost - yearlyPrice;

    return `${monthlyProduct.currency}${savings.toFixed(2)}`;
  };

  return (
    <View>
      <Text>Monthly: {monthlyProduct?.localizedPrice}</Text>
      <Text>Yearly: {yearlyProduct?.localizedPrice}</Text>
      <Text>Save {calculateSavings()} with yearly</Text>
    </View>
  );
};
```

## Subscription Management

### User Subscription State

```typescript
interface SubscriptionState {
  isPremium: boolean;
  subscriptionId?: string;
  subscriptionStatus: "active" | "expired" | "cancelled" | "grace_period";
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  cancelAtPeriodEnd: boolean;
  trialEnd?: Date;
  platform: "ios";
}
```

### Subscription Validation

```typescript
const validateSubscription = async (userId: string) => {
  // iOS: Validate receipt with Apple

  const isValid = await verifyReceiptWithProvider(receipt);

  if (!isValid) {
    await downgradeUser(userId);
    await sendSubscriptionExpiredEmail(userId);
  }

  return isValid;
};
```

## Premium Upgrade Flow

### 1. Upgrade Screen Design

```
┌─────────────────────────────┐
│ Unlock Your Creative Potential │
├─────────────────────────────┤
│ FREE          PREMIUM       │
│ 2 Boxes       Unlimited     │
│ 12 AI/month   Unlimited     │
│ Basic export  PDF/TXT export│
│ 8 Ideas       Unlimited     │
│ 4 Hashtags    Unlimited     │
├─────────────────────────────┤
│ Current: 11/12 AI used      │
│                             │
│ Monthly: {monthlyPrice}  Yearly: {yearlyPrice}│
│ [Start Monthly] [Start Yearly]│
│ Save {savings} with yearly   │
│                             │
│ ✓ Cancel anytime            │
│ ✓ No hidden fees           │
│ ✓ Instant activation       │
└─────────────────────────────┘
```

### 2. Purchase Flow

```
User taps "Start Premium"
    ↓
iOS: Native payment sheet appears
- Touch ID/Face ID authentication
- Apple Pay integration
- Subscription terms display
    ↓
Purchase completion
    ↓
Receipt validation with Firebase Function
    ↓
Immediate premium features activation
    ↓
Welcome to Premium email sent
    ↓
Return to app with unlimited access
```

### 3. Failed Payment Handling

```
Payment fails (card declined, etc.)
    ↓
User-friendly error message:
"Payment could not be processed. Please check your payment method or try again."
    ↓
Options:
- Retry payment
- Update payment method
- Contact support
    ↓
Grace period for existing subscribers:
- 3 days continued access
- Gentle reminders to update payment
```

## Subscription Management UI

### 1. Profile Settings

```
┌─────────────────────────────┐
│ Account Settings            │
├─────────────────────────────┤
│ 👤 John Doe                │
│ ✉️  john@example.com       │
├─────────────────────────────┤
│ 💎 Premium Subscription     │
│ Status: Active              │
│ Next billing: Dec 15, 2024  │
│ [ Manage Subscription ]     │
├─────────────────────────────┤
│ [ Update Payment Method ]   │
│ [ Download Invoice ]        │
│ [ Cancel Subscription ]     │
└─────────────────────────────┘
```

### 2. Cancellation Flow

```
User taps "Cancel Subscription"
    ↓
Retention Modal:
"We're sorry to see you go!

Your premium features will remain active until Dec 15.
After that, you'll return to the free plan.

Why are you canceling?
□ Too expensive
□ Not using enough
□ Missing features
□ Technical issues
□ Other: _______

[ Cancel Anyway ] [ Keep Premium ]"
    ↓
If confirmed:
- Cancel at period end
- Send confirmation email
- Retain access until expiration
```

## Business Insights (Simple Tracking)

### What We Track

**Revenue Numbers:**

- How much money we make each month
- How many people upgrade to Premium
- How many people cancel their subscription

**User Behavior:**

- Which features make people upgrade most often
- How long people use the free version before upgrading
- What causes people to cancel

### Why This Helps

**Examples:**

- If lots of people upgrade when they hit the AI limit → keep that limit
- If people rarely upgrade from export feature → maybe remove it
- If people cancel after 2 months → improve the experience

**Simple Tracking Code:**

```typescript
// When someone upgrades, remember why
const trackUpgrade = (reason: string) => {
  // Just save: "User upgraded because they hit AI limit"
  // Or: "User upgraded because they wanted more Boxes"

  analytics.track("user_upgraded", {
    reason: reason,
    how_long_they_were_free: days,
  });
};
```

**This helps us:**

- Make the app better
- Know what features matter most
- Set the right prices

## Server-Side Subscription Logic

### Firebase Functions

```typescript
// Webhook handler for subscription events
export const handleSubscriptionEvent = functions.https.onRequest(
  async (req, res) => {
    const { type, data } = req.body;

    switch (type) {
      case "subscription.created":
        await activatePremiumFeatures(data.customer_id);
        await sendWelcomeToPremiumEmail(data.customer_email);
        break;

      case "subscription.cancelled":
        await scheduleDowngrade(data.customer_id, data.current_period_end);
        await sendCancellationConfirmationEmail(data.customer_email);
        break;

      case "payment.failed":
        await handleFailedPayment(data.customer_id);
        await sendPaymentFailedEmail(data.customer_email);
        break;
    }

    res.status(200).send("OK");
  }
);
```

### Quota Enforcement

```typescript
const enforceQuota = async (userId: string, action: string) => {
  const user = await getUser(userId);

  if (!user.isPremium) {
    const usage = await getCurrentMonthUsage(userId);

    switch (action) {
      case "ai_conversion":
        if (usage.aiConversions >= 12) {
          throw new QuotaExceededError("AI conversion limit reached");
        }
        break;

      case "create_box":
        if (usage.boxCount >= 2) {
          throw new QuotaExceededError("Box limit reached");
        }
        break;

      case "hashtag_research":
        if (usage.hashtagQueries >= 4) {
          throw new QuotaExceededError("Hashtag research limit reached");
        }
        break;
    }
  }

  // Proceed with action and increment usage
  await incrementUsage(userId, action);
};
```

## Subscription Lifecycle Emails

### Welcome to Premium

```typescript
const PREMIUM_WELCOME_EMAIL = {
  subject: "Welcome to Premium! 🚀 Unlimited creativity awaits",
  html: `
    <h1>You're now Premium!</h1>
    
    <p>Hi {name},</p>
    
    <p>Welcome to Content Creator App Premium! Your unlimited features are now active:</p>
    
    <ul>
      <li>✅ Unlimited Boxes</li>
      <li>✅ Unlimited AI conversions</li>
      <li>✅ Export to PDF & TXT</li>
      <li>✅ Unlimited hashtag research</li>
      <li>✅ Priority support</li>
    </ul>
    
    <p>Start creating without limits!</p>
    
    <a href="app://open" class="cta-button">Open App</a>
  `,
};
```

### Payment Failed

```typescript
const PAYMENT_FAILED_EMAIL = {
  subject: "Payment Issue - Update your payment method",
  html: `
    <p>Hi {name},</p>
    
    <p>We couldn't process your payment for Content Creator App Premium.</p>
    
    <p>Your premium features will remain active for 3 more days while you update your payment method.</p>
    
    <a href="app://subscription/update-payment">Update Payment Method</a>
    
    <p>Need help? Contact our support team.</p>
  `,
};
```

### Subscription Cancelled

```typescript
const SUBSCRIPTION_CANCELLED_EMAIL = {
  subject: "Subscription cancelled - Thank you",
  html: `
    <p>Hi {name},</p>
    
    <p>Your Premium subscription has been cancelled as requested.</p>
    
    <p>Your premium features will remain active until {current_period_end}.</p>
    
    <p>After that, you'll continue with our free tier:</p>
    <ul>
      <li>2 Boxes maximum</li>
      <li>12 AI conversions per month</li>
      <li>All your existing content remains accessible</li>
    </ul>
    
    <p>We'd love to have you back anytime!</p>
  `,
};
```

## Compliance & Security

### App Store Guidelines

- Clear subscription terms display
- Prominent cancellation information
- No deceptive pricing practices
- Proper receipt validation

### Data Protection

- PCI compliance for payment data
- Secure receipt validation
- Encrypted subscription status storage
- GDPR compliance for EU users

### Testing Strategy

- Sandbox environment for development
- Receipt validation testing
- Subscription state edge cases
- Payment failure scenarios
- Restoration of purchases testing

This payment and subscription system ensures smooth premium upgrades while maintaining compliance with platform requirements and providing excellent user experience throughout the subscription lifecycle.
