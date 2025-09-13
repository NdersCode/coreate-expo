# Library System Documentation

## Library Overview
The Library serves as a content research and planning tool, accessible from the Profile tab. It provides reusable assets and AI-powered research capabilities.

## Library Components

### 1. Idea Pool
**Purpose**: Free-form brainstorming space for raw content ideas

**Features:**
- Text-based idea capture
- Audio recording for voice memos
- Convert any idea to a Box
- Search and filter ideas
- Archive completed ideas

**Limits:**
- Free: 8 ideas maximum
- Premium: Unlimited ideas

**Data Structure:**
```typescript
interface IdeaPoolItem {
  id: string;
  text?: string;
  audioClips: AudioClip[];
  createdAt: timestamp;
  archived: boolean;
}
```

### 2. Hashtag Research
**Purpose**: AI-powered hashtag discovery and trend research

**Workflow:**
1. User enters topic/niche (e.g., "morning routines", "productivity tips")
2. AI searches trending/popular hashtags for that topic
3. Results show hashtags with usage context
4. User can save as collections for reuse
5. Copy functionality for quick use

**Features:**
- Topic-based hashtag discovery
- Save hashtag collections by category
- Copy individual hashtags or entire collections
- View hashtag performance hints
- Platform-specific optimization (Instagram, TikTok, etc.)

**Limits:**
- Free: 4 AI research queries per month
- Premium: Unlimited queries

**vs Box Hashtags:**
- Library hashtags: Research tool for topic exploration
- Box hashtags: Generated from actual script content

### 3. Text Snippets
**Purpose**: Reusable text components for content creation

**Categories:**
- Intros & Hooks
- Outros & CTAs
- Transitions
- Common phrases
- Custom snippets

**Features:**
- Create custom snippets
- Organize by category
- Search and filter
- Copy to clipboard
- Use in Box content sections

**Limits:**
- Free: Unlimited (no AI needed)
- Premium: Unlimited

## Library User Experience

### Navigation
- Access via Profile tab → Library section
- Tabbed interface: Idea Pool | Hashtag Research | Text Snippets

### Idea Pool Interface
```
┌─────────────────────────────┐
│ [Search Bar]                │
│ [Filter: All|Active|Archive]│
├─────────────────────────────┤
│ 💡 "Video editing tips"     │
│    Created 2 days ago       │
│    [Convert to Box] [🗑]    │
├─────────────────────────────┤
│ 💡 "Morning routine hack"   │
│    🎤 2:30 audio           │
│    [Convert to Box] [🗑]    │
└─────────────────────────────┘
```

### Hashtag Research Interface
```
┌─────────────────────────────┐
│ [Enter topic/niche...    🔍]│
│ Queries left: 3/4           │
├─────────────────────────────┤
│ Results for "productivity": │
│                             │
│ #productivity (2.1M posts)  │
│ #productivitytips (890K)    │
│ #morninghabits (456K)       │
│ #focustips (234K)          │
│                             │
│ [Save Collection] [Copy All]│
└─────────────────────────────┘
```

### Saved Collections
```
┌─────────────────────────────┐
│ 📁 Productivity (12 tags)   │
│ 📁 Tech Reviews (8 tags)    │
│ 📁 Lifestyle (15 tags)      │
│                             │
│ [+ New Collection]          │
└─────────────────────────────┘
```

## AI Integration

### Hashtag Research Prompts
```
Given the topic: "{user_topic}"

Find trending and relevant hashtags that content creators use for this topic.

Return:
1. Primary hashtags (high volume, competitive)
2. Secondary hashtags (medium volume, targeted)
3. Niche hashtags (lower volume, specific)
4. Long-tail hashtags for better reach

Format as JSON with usage estimates.
```

### Research Query Management
- Track monthly usage per user
- Reset counter on billing cycle
- Show remaining queries in UI
- Upgrade prompt when limit reached

## Data Storage

### Firestore Structure
```
/users/{uid}/ideaPool/{ideaId}
/users/{uid}/hashtagCollections/{collectionId}
/users/{uid}/textSnippets/{snippetId}
/users/{uid}/libraryUsage/{month} // track API calls
```

### Local Storage (MMKV)
- Cache recent hashtag results
- Store draft snippets
- Cache Idea Pool for offline access

## Premium Upgrade Triggers
- Hit hashtag research limit
- Idea Pool reaches 8 items
- Want to save more collections
- Need export capabilities from research

## Future Enhancements (Post-MVP)
- Hashtag performance analytics
- Trending topic suggestions
- Collaborative snippet sharing
- Integration with social media APIs
- Custom hashtag tracking