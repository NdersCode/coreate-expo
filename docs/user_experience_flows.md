# User Experience & Flow Documentation

## Core User Journeys

### 1. Creating First Box (New User)
```
Home Screen (Empty State)
    ↓
Tap Center ➕ Button
    ↓
Bottom Sheet: "Add Idea to Box"
    ↓
"Create New Box" (since no boxes exist)
    ↓
Box Creation Modal:
- Auto-generated title from first words
- Add Idea (text or audio)
- Record audio → Auto-transcribe
    ↓
Box Detail Screen:
- Ideas section expanded
- Status: "Idea 💡"
- Progress: 1/5 steps
- Footer CTA: "Convert to Rough Script"
    ↓
User sees their first organized content piece
```

### 2. Box Progression Workflow
```
Box with Idea Status
    ↓
Tap "Convert to Rough Script" (Uses 1 AI conversion)
    ↓
Loading: "AI is creating your rough script..."
    ↓
Rough Script created → Status: "Scripted 📝"
    ↓
User can:
- Edit the rough script
- Add more audio takes
- Convert to Refined Script (Uses 1 AI conversion)
    ↓
Multiple Refined versions (v1, v2, v3...)
    ↓
Generate Bullet Points (Uses 1 AI conversion)
    ↓
Generate Captions & Hashtags (Uses 1 AI conversion)
    ↓
Manual status updates: Video Shot → Video Edited → Posted
    ↓
Archive Box when complete
```

### 3. Library Usage Flow
```
Profile Tab → Library
    ↓
Idea Pool Tab:
- See existing brainstorm ideas (max 8 free)
- Tap ➕ to add new idea
- Convert promising idea to Box
    ↓
Hashtag Research Tab:
- Enter topic: "morning routines"
- Tap "Research Hashtags" (Uses 1 query, 3 remaining)
- AI returns categorized hashtags
- Save as "Morning Content" collection
- Copy hashtags to clipboard
    ↓
Text Snippets Tab:
- Browse saved intros, outros, CTAs
- Create new snippet
- Copy to use in Box content
```

## Premium Upgrade Flows

### 1. AI Conversion Limit Hit
```
User tries to refine script (13th conversion this month)
    ↓
Modal appears:
"You've reached your monthly AI limit (12/12)
 
Upgrade to Premium for:
✅ Unlimited AI conversions
✅ Unlimited Boxes
✅ Export features

[Upgrade Now] [Maybe Later]"
    ↓
If "Upgrade Now":
- Payment screen with pricing
- Apple In-App Purchase integration
- Success → Features unlocked immediately
    ↓
If "Maybe Later":
- Continue with limited functionality
- Show upgrade hints in UI
```

### 2. Box Limit Reached
```
User tries to create 3rd Box
    ↓
Bottom Sheet shows:
"Free users can create 2 Boxes

Current Boxes:
📦 'Morning Routine Tips' (Posted)
📦 'Productivity Hacks' (In Progress)

Options:
- Archive a completed Box
- Upgrade to Premium for unlimited Boxes

[Archive Box] [Upgrade] [Cancel]"
    ↓
Smart suggestions based on Box status
```

### 3. Export Feature Discovery
```
User in Box Detail → Tap share icon
    ↓
Menu shows:
"Share Box Content"
- Copy text to clipboard ✅
- Export as PDF 🔒 Premium
- Export as TXT 🔒 Premium
- Share formatted version 🔒 Premium

"Upgrade to Premium to unlock export features"
[Upgrade Now]"
```

## Error States & Recovery

### 1. AI Service Temporarily Unavailable
```
User tries AI conversion → Service fails
    ↓
Toast: "AI service is temporarily busy. Try again in a moment."
    ↓
Button changes to "Retry" with spinner
    ↓
If still failing after 3 retries:
"AI service is experiencing issues. Your conversion will be saved and processed when service resumes."
    ↓
Queue conversion for later processing
```

### 2. Network Connection Lost
```
User recording audio → Network drops
    ↓
Audio saves locally (no interruption)
    ↓
When trying to sync:
Banner: "Offline - Changes saved locally"
    ↓
When connection restored:
"Back online! Syncing your changes..."
    ↓
Auto-sync all pending changes
```

### 3. Quota Exceeded Edge Cases
```
Free user at 11/12 conversions → Tries batch operation
    ↓
Smart handling:
"This action requires 3 AI conversions.
You have 1 remaining this month.

Options:
- Process 1 conversion now, upgrade for the rest
- Upgrade to Premium for unlimited conversions"

[Process 1] [Upgrade] [Cancel]
```

## Offline Experience

### 1. Audio Recording (Always Works)
```
User taps record → Works offline
    ↓
Audio saved locally immediately
    ↓
When online:
- Auto-transcribe with iOS SFSpeechRecognizer
- Save transcript to Firebase
- Show "Transcription complete" notification
```

### 2. Content Editing
```
All text editing works offline
    ↓
Changes saved to MMKV instantly
    ↓
Visual indicator: "Syncing..." when online
    ↓
Conflict resolution if multiple devices
```

### 3. AI Features Offline
```
User tries AI conversion offline
    ↓
Modal: "AI features require internet connection
    ↓
Queue action for when online:
"Your script refinement will process automatically when you're back online"
    ↓
Notification when completed
```

## Performance & Loading States

### 1. App Launch
```
Launch Screen (< 1 second)
    ↓
Authentication check (cached)
    ↓
Home Screen with skeleton loaders
    ↓
Real data populates progressively:
- Recent Boxes (from local cache first)
- Today's progress (from Firebase)
- Streak data (from Firebase)
```

### 2. Box List Loading
```
Boxes Tab opened
    ↓
Skeleton cards appear instantly
    ↓
FlashList with optimized rendering
    ↓
Real data populates from:
1. MMKV cache (instant)
2. Firebase (fresh data)
3. Optimistic updates
```

### 3. AI Conversion Loading
```
User triggers AI conversion
    ↓
Optimistic UI:
- Button becomes "Processing..."
- Progress indicator appears
- Content area shows skeleton
    ↓
Streaming response (if supported by Gemini):
- Text appears progressively
- Cursor animation
    ↓
Complete → Save to Firebase → Update UI
```

## Contextual Feature Discovery

### 1. Smart Feature Hints
```
User has 5+ ideas but no rough scripts
    ↓
Gentle hint in Ideas section:
"💡 Tip: Convert your best ideas to rough scripts to organize your thoughts"
[Convert Idea]
```

### 2. Progress Encouragement
```
User completes first Box (Posted status)
    ↓
Celebration modal:
"🎉 Congratulations! You've completed your first Box!
    ↓
Streak started: 1 day
Next goal: Create your second piece of content"
[Create Another Box]
```

### 3. Library Feature Introduction
```
User has created 3+ captions manually
    ↓
Suggestion appears:
"Save time! Create reusable caption templates in your Library"
[Show Me How]
```

## Upgrade Psychology & Timing

### 1. Value Demonstration First
```
User successfully uses 8/12 AI conversions
    ↓
Positive reinforcement:
"Great progress! You've refined 8 scripts this month"
    ↓
Gentle preview:
"Premium users get unlimited AI refinements. Want to see what else is included?"
[Learn More] [Not Now]
```

### 2. Natural Friction Points
```
User wants to create 3rd Box → Upgrade prompt
User hits AI limit mid-workflow → Upgrade prompt  
User discovers export feature → Upgrade prompt
User researches 4th hashtag topic → Upgrade prompt
```

### 3. Success-Based Triggers
```
User posts 2nd piece of content (streak = 2)
    ↓
"You're building great momentum! 
Premium users create 3x more content on average.
Ready to unlock your full potential?"
[See Premium Features]
```

## Accessibility & Inclusive Design

### 1. Voice Control Support
```
"Hey Siri, record a voice memo in Content Creator App"
    ↓
App opens to recording interface
    ↓
Voice commands for playback, navigation
```

### 2. Dynamic Type Support
```
All text scales with iOS accessibility settings
Tamagui theme includes text scaling
Maintain UI proportions at larger sizes
```

### 3. VoiceOver Integration
```
All interactive elements have labels
Audio content includes transcription
Progress indicators announce status
Navigation hints for screen reader users
```

## Analytics & Optimization Points

### 1. Key Metrics to Track
- Time to first Box creation
- AI conversion usage patterns  
- Box completion rates (Idea → Posted)
- Library feature adoption
- Upgrade conversion at each trigger point

### 2. A/B Testing Opportunities
- Upgrade modal copy and timing
- Onboarding tour steps
- Feature discovery hints
- Premium feature presentation

### 3. User Feedback Loops
- In-app rating prompts after positive actions
- Feedback collection when features are blocked
- Usage pattern analysis for feature prioritization

This user experience documentation ensures every interaction is purposeful, every feature is discoverable, and every upgrade opportunity feels natural rather than pushy.