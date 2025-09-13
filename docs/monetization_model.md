# Monetization Model & Premium Features

## Tier Structure

### FREE TIER
**Box Limits:**
- Maximum 2 Boxes total (not per month - lifetime limit while free)
- If downgraded from Premium with >2 Boxes: **View & Delete only** until down to 2 Boxes
- Cannot create new Boxes or edit existing ones until under the limit

**Content Limits per Box:**
- Ideas: 3 per Box
- Rough Scripts: 2 per Box  
- Refined Scripts: 1 per Rough Script (no versions)
- Audio clips: 5 per Idea/Rough Script
- Notes: Unlimited

**AI & Library Limits:**
- Gemini AI Conversions: 12 per month (Idea→Rough, Rough→Refined, Refined→Bullets/Captions)
- Audio transcription: Unlimited (uses free iOS SFSpeechRecognizer)
- Idea Pool: 8 ideas maximum
- Hashtag Research: 4 AI queries per month
- Text Snippets: Unlimited

### PREMIUM TIER
**Box Limits:**
- Unlimited Boxes
- Full editing capabilities

**Content Limits per Box:**
- Ideas: 10 per Box
- Rough Scripts: 5 per Box
- Refined Scripts: 5 versions per Rough Script (v1, v2, v3, v4, v5)
- Audio clips: Unlimited
- Notes: Unlimited

**AI & Library Limits:**
- Gemini AI Conversions: Unlimited
- Audio transcription: Unlimited
- Idea Pool: Unlimited ideas
- Hashtag Research: Unlimited AI queries
- Text Snippets: Unlimited

## Premium Features

### Core Premium Benefits
1. **Unlimited Boxes** vs 2 max for free users
2. **Unlimited AI Conversions** vs 12/month for free users
3. **Higher Content Limits** per Box
4. **Unlimited Library Access** (Idea Pool, Hashtag Research)

### Additional Premium Features
1. **Export Options**
   - Export scripts as PDF
   - Export scripts as TXT
   - Formatted sharing versions

2. **Enhanced Library**
   - Unlimited hashtag research queries
   - Save unlimited hashtag collections
   - Unlimited ideas in Idea Pool

3. **Copy Features**
   - One-tap copy button for hashtags
   - Copy entire caption sets
   - Copy formatted scripts

## Cost Drivers
- **Gemini API Usage**: Text refinement, content generation, hashtag research
- **iOS SFSpeechRecognizer**: Free (built into iOS)
- **Audio Storage**: No cost (stored locally only)
- **Firebase**: Firestore document reads/writes for transcripts and metadata

## Downgrade Behavior
When a Premium user downgrades to Free:
1. If they have ≤2 Boxes: Normal free user experience
2. If they have >2 Boxes:
   - **View only** access to all existing Boxes
   - **Delete only** capability until down to 2 Boxes
   - Cannot create new Boxes
   - Cannot edit existing content
   - AI conversion quota resets to 12/month
   - Library limits apply (8 Idea Pool, 4 hashtag queries/month)

## Upgrade Incentives
- Free users hit AI conversion limit mid-month
- Free users want more than 2 Boxes for different content types
- Need unlimited hashtag research for content planning
- Want export capabilities for sharing/publishing
- Desire more drafts and script versions