# RFBT Learning Management System (LMS) UI Design

## Design Principles

- **Clean and Modern**: Minimalist design with ample white space
- **Responsive**: Adapts to web and mobile views (Lark mini-program)
- **Accessible**: High contrast, readable fonts, keyboard navigable
- **Brand Aligned**: Uses RFBT color palette and design language
- **Intuitive**: Clear navigation and user flows

## Color Palette

```
Primary: #2A6DB8 (Deep Blue)
Secondary: #FF8A00 (Orange)
Accent: #00B8A9 (Teal)
Background: #F8F9FA (Light Gray)
Text: #333333 (Dark Gray)
Success: #28A745 (Green)
Warning: #FFC107 (Amber)
Error: #DC3545 (Red)
```

## Typography

```
Headings: Poppins (Sans-serif)
Body: Inter (Sans-serif)
Monospace: Roboto Mono (for code examples)
```

## UI Components

### 1. Login Screen

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│                      [RFBT LOGO]                        │
│                                                         │
│                 Learning Management System              │
│                                                         │
│                                                         │
│         ┌─────────────────────────────────────┐         │
│         │         Continue with Lark          │         │
│         └─────────────────────────────────────┘         │
│                                                         │
│                                                         │
│                                                         │
│                                                         │
│                                                         │
│         Powered by Lark Single Sign-On (SSO)            │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### 2. Dashboard (Learner View)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ RFBT LMS                                       [Search] [Notifications] [Profile] │
├─────────────────────────────────────────────────────────────────────────────┤
│ ┌─────────┐                                                                 │
│ │         │ ┌───────────────────────────────────────────────────────────┐   │
│ │ SIDEBAR │ │                   Welcome, [User Name]                    │   │
│ │         │ └───────────────────────────────────────────────────────────┘   │
│ │ My      │                                                                 │
│ │ Courses │ ┌───────────────┐  ┌───────────────┐  ┌───────────────┐         │
│ │         │ │ Continue      │  │ Upcoming      │  │ Certifications│         │
│ │ My      │ │ Learning      │  │ Deadlines     │  │               │         │
│ │ Progress│ │               │  │               │  │               │         │
│ │         │ │ [Course A]    │  │ Exam: Oct 20  │  │ [Badge 1]     │         │
│ │ Exams   │ │ 60% Complete  │  │ Course: Oct 25│  │ [Badge 2]     │         │
│ │         │ │               │  │               │  │               │         │
│ │ Certs   │ │ [CONTINUE]    │  │ [VIEW ALL]    │  │ [VIEW ALL]    │         │
│ │         │ └───────────────┘  └───────────────┘  └───────────────┘         │
│ │ Help    │                                                                 │
│ │         │ ┌───────────────────────────────────────────────────────────┐   │
│ └─────────┘ │                   My Learning Path                        │   │
│             │                                                           │   │
│             │  [Course 1] → [Course 2] → [Exam] → [Course 3] → [Final]  │   │
│             │   Completed    In Progress   Pending    Locked     Locked │   │
│             │                                                           │   │
│             └───────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 3. Course View

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ RFBT LMS > My Courses > Food Safety Basics                [Notifications] [Profile] │
├─────────────────────────────────────────────────────────────────────────────┤
│ ┌─────────┐                                                                 │
│ │         │ ┌───────────────────────────────────────────────────────────┐   │
│ │ COURSE  │ │                Food Safety Basics                         │   │
│ │ OUTLINE │ │                                                           │   │
│ │         │ │  ▶ Module 1: Introduction (Completed)                     │   │
│ │ ✓ Intro │ │  ▶ Module 2: Handling Procedures (In Progress)            │   │
│ │         │ │  ▶ Module 3: Storage Requirements (Locked)                │   │
│ │ → Module│ │  ▶ Module 4: Cleaning Protocols (Locked)                  │   │
│ │   2     │ │  ▶ Final Assessment (Locked)                              │   │
│ │         │ └───────────────────────────────────────────────────────────┘   │
│ │ • Module│                                                                 │
│ │   3     │ ┌───────────────────────────────────────────────────────────┐   │
│ │         │ │                                                           │   │
│ │ • Module│ │                     [VIDEO PLAYER]                        │   │
│ │   4     │ │                                                           │   │
│ │         │ │                                                           │   │
│ │ • Final │ │                                                           │   │
│ │   Exam  │ │                                                           │   │
│ │         │ │                                                           │   │
│ └─────────┘ └───────────────────────────────────────────────────────────┘   │
│                                                                             │
│             ┌───────────────────────────────────────────────────────────┐   │
│             │ Progress: 35%                                             │   │
│             │ [===============>                                      ]  │   │
│             │                                                           │   │
│             │                   [PREVIOUS]    [NEXT]                    │   │
│             └───────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 4. Video Learning with Question Popup

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ RFBT LMS > My Courses > Food Safety > Module 2           [Notifications] [Profile] │
├─────────────────────────────────────────────────────────────────────────────┤
│ ┌─────────┐                                                                 │
│ │         │ ┌───────────────────────────────────────────────────────────┐   │
│ │ COURSE  │ │                     [VIDEO PLAYER]                        │   │
│ │ OUTLINE │ │                                                           │   │
│ │         │ │                                                           │   │
│ │ ✓ Intro │ │                                                           │   │
│ │         │ │                     (Video Paused)                        │   │
│ │ → Module│ │                                                           │   │
│ │   2     │ │                                                           │   │
│ │         │ └───────────────────────────────────────────────────────────┘   │
│ │ • Module│                                                                 │
│ │   3     │ ┌───────────────────────────────────────────────────────────┐   │
│ │         │ │                       Knowledge Check                     │   │
│ │ • Module│ │                                                           │   │
│ │   4     │ │  What is the correct temperature for storing dairy?       │   │
│ │         │ │                                                           │   │
│ │ • Final │ │  ○ A) Room temperature                                    │   │
│ │   Exam  │ │  ○ B) Below 40°F (4°C)                                    │   │
│ │         │ │  ○ C) Above 60°F (15°C)                                   │   │
│ └─────────┘ │  ○ D) It doesn't matter                                   │   │
│             │                                                           │   │
│             │                     [SUBMIT ANSWER]                       │   │
│             └───────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 5. Exam Interface

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ RFBT LMS > Exams > Food Safety Certification              [Time Left: 45:30] │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────────────┐   ┌───────────────────────────────────────┐    │
│  │                         │   │                                       │    │
│  │  Question Navigator     │   │  Question 3 of 20                     │    │
│  │                         │   │                                       │    │
│  │  ✓ 1                    │   │  Which of the following practices     │    │
│  │  ✓ 2                    │   │  helps prevent cross-contamination?   │    │
│  │  → 3                    │   │                                       │    │
│  │  • 4                    │   │  ○ A) Using the same cutting board    │    │
│  │  • 5                    │   │       for raw meat and vegetables     │    │
│  │  • 6                    │   │                                       │    │
│  │  • 7                    │   │  ○ B) Washing hands before handling   │    │
│  │  • 8                    │   │       different food items            │    │
│  │  • 9                    │   │                                       │    │
│  │  • 10                   │   │  ○ C) Storing cooked and raw foods    │    │
│  │  ...                    │   │       together to save space          │    │
│  │                         │   │                                       │    │
│  │  [FLAG FOR REVIEW]      │   │  ○ D) Thawing meat at room            │    │
│  │                         │   │       temperature                     │    │
│  └─────────────────────────┘   │                                       │    │
│                                │                                       │    │
│                                │                                       │    │
│                                │                                       │    │
│                                │                                       │    │
│                                │                                       │    │
│                                │  [PREVIOUS]   [SAVE]   [NEXT]        │    │
│                                └───────────────────────────────────────┘    │
│                                                                             │
│                                                       [SUBMIT EXAM]         │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 6. Administrator Dashboard

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ RFBT LMS > Admin Dashboard                                [Notifications] [Profile] │
├─────────────────────────────────────────────────────────────────────────────┤
│ ┌─────────┐                                                                 │
│ │         │ ┌───────────────────────────────────────────────────────────┐   │
│ │ ADMIN   │ │                   System Overview                         │   │
│ │ MENU    │ └───────────────────────────────────────────────────────────┘   │
│ │         │                                                                 │
│ │ Users   │ ┌───────────────┐  ┌───────────────┐  ┌───────────────┐         │
│ │         │ │ Active Users  │  │ Course        │  │ Completion    │         │
│ │ Courses │ │               │  │ Engagement    │  │ Rate          │         │
│ │         │ │ 1,245         │  │ [BAR CHART]   │  │ [DONUT CHART] │         │
│ │ Reports │ │ +12% ↑        │  │               │  │ 78%           │         │
│ │         │ └───────────────┘  └───────────────┘  └───────────────┘         │
│ │ Exams   │                                                                 │
│ │         │ ┌───────────────────────────────────────────────────────────┐   │
│ │ System  │ │                   Recent Activities                       │   │
│ │         │ │                                                           │   │
│ │ Backup  │ │  • 25 new users registered today                          │   │
│ │         │ │  • Food Safety course updated (v2.3)                      │   │
│ │ Settings│ │  • 18 certificates issued this week                       │   │
│ │         │ │  • Quarterly compliance check due in 5 days               │   │
│ └─────────┘ └───────────────────────────────────────────────────────────┘   │
│                                                                             │
│             ┌───────────────────────────────────────────────────────────┐   │
│             │                  Store Performance                        │   │
│             │                                                           │   │
│             │  [MAP VIEW WITH HEATMAP OF COMPLETION RATES BY REGION]    │   │
│             │                                                           │   │
│             │                                                           │   │
│             └───────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 7. Course Creation Interface

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ RFBT LMS > Courses > Create New                           [Notifications] [Profile] │
├─────────────────────────────────────────────────────────────────────────────┤
│ ┌─────────┐                                                                 │
│ │         │ ┌───────────────────────────────────────────────────────────┐   │
│ │ COURSE  │ │                   Create New Course                       │   │
│ │ BUILDER │ └───────────────────────────────────────────────────────────┘   │
│ │         │                                                                 │
│ │ Details │ ┌───────────────────────────────────────────────────────────┐   │
│ │         │ │ Course Title:                                             │   │
│ │ Modules │ │ [                                                      ]  │   │
│ │         │ │                                                           │   │
│ │ Content │ │ Description:                                              │   │
│ │         │ │ [                                                      ]  │   │
│ │ Settings│ │ [                                                      ]  │   │
│ │         │ │                                                           │   │
│ │ Preview │ │ Language:     [English ▼]                                 │   │
│ │         │ │                                                           │   │
│ │         │ │ Category:     [Food Safety ▼]                             │   │
│ │         │ │                                                           │   │
│ │         │ │ Target Audience: [Store Staff ▼]                          │   │
│ │         │ │                                                           │   │
│ │         │ │ Required Course: [Yes ▼]                                  │   │
│ └─────────┘ └───────────────────────────────────────────────────────────┘   │
│                                                                             │
│             ┌───────────────────────────────────────────────────────────┐   │
│             │ Module Structure:                                         │   │
│             │                                                           │   │
│             │ [+ ADD MODULE]  [+ ADD ASSESSMENT]  [+ ADD RESOURCE]      │   │
│             │                                                           │   │
│             │                [SAVE DRAFT]    [SUBMIT FOR APPROVAL]      │   │
│             └───────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 8. Certificate View

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ RFBT LMS > My Certificates                                [Notifications] [Profile] │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │                                                                       │  │
│  │                            [RFBT LOGO]                                │  │
│  │                                                                       │  │
│  │                         CERTIFICATE OF COMPLETION                     │  │
│  │                                                                       │  │
│  │                                                                       │  │
│  │                      This certifies that                              │  │
│  │                                                                       │  │
│  │                         JOHN SMITH                                    │  │
│  │                                                                       │  │
│  │                has successfully completed the                         │  │
│  │                                                                       │  │
│  │                     FOOD SAFETY BASICS                                │  │
│  │                                                                       │  │
│  │                        October 12, 2025                               │  │
│  │                                                                       │  │
│  │                                                                       │  │
│  │  [Signature]                                   [Signature]            │  │
│  │  Training Director                             Store Manager          │  │
│  │                                                                       │  │
│  │                                                                       │  │
│  │                Certificate ID: FSB-2025-10-JS-8742                    │  │
│  │                Valid until: October 12, 2026                          │  │
│  │                                                                       │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
│                      [DOWNLOAD PDF]    [SHARE CERTIFICATE]                  │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 9. Mobile View (Lark Mini-Program)

```
┌───────────────────┐   ┌───────────────────┐   ┌───────────────────┐
│  RFBT LMS         │   │  My Courses       │   │  Food Safety      │
│                   │   │                   │   │                   │
│ ┌───────────────┐ │   │ ┌───────────────┐ │   │ ┌───────────────┐ │
│ │ Welcome back, │ │   │ │ In Progress   │ │   │ │ [VIDEO PLAYER]│ │
│ │ John          │ │   │ │               │ │   │ │               │ │
│ └───────────────┘ │   │ │ Food Safety   │ │   │ │               │ │
│                   │   │ │ 60% Complete   │ │   │ │               │ │
│ ┌───────────────┐ │   │ │ [CONTINUE]    │ │   │ │               │ │
│ │ Continue      │ │   │ └───────────────┘ │   │ └───────────────┘ │
│ │ Learning      │ │   │                   │   │                   │
│ │ Food Safety   │ │   │ ┌───────────────┐ │   │ Knowledge Check   │
│ └───────────────┘ │   │ │ Upcoming      │ │   │                   │
│                   │   │ │               │ │   │ What is the safe  │
│ ┌───────────────┐ │   │ │ Customer      │ │   │ temperature for   │
│ │ Due This Week │ │   │ │ Service       │ │   │ cold storage?     │
│ │ Exam: Oct 15  │ │   │ │ Not Started   │ │   │                   │
│ └───────────────┘ │   │ │ [START]       │ │   │ ○ Below 40°F      │
│                   │   │ └───────────────┘ │   │ ○ Below 50°F      │
│ ┌───────────────┐ │   │                   │   │ ○ Below 60°F      │
│ │ My Badges     │ │   │ ┌───────────────┐ │   │ ○ Below 70°F      │
│ │ [B1] [B2] [B3]│ │   │ │ Completed     │ │   │                   │
│ └───────────────┘ │   │ │ Orientation   │ │   │ [SUBMIT ANSWER]   │
│                   │   │ │ [CERTIFICATE] │ │   │                   │
│ [Home] [Learn]... │   │ └───────────────┘ │   │ [Back]  [Menu]    │
└───────────────────┘   └───────────────────┘   └───────────────────┘
```

## Responsive Design Considerations

- All interfaces adapt to different screen sizes
- Mobile view prioritizes essential information
- Touch-friendly elements for mobile users
- Consistent navigation across devices
- Offline capability for limited connectivity scenarios

## Accessibility Features

- High contrast mode option
- Screen reader compatibility
- Keyboard navigation support
- Resizable text
- Alternative text for images
- Closed captions for videos
- Focus indicators for keyboard users

## Animation and Transitions

- Subtle loading animations
- Smooth transitions between pages
- Progress indicators for long operations
- Micro-interactions for feedback (button clicks, form submissions)
- Video player controls with intuitive animations

## Next Steps

1. Create interactive prototypes in Figma/Adobe XD
2. Conduct usability testing with representative users
3. Refine designs based on feedback
4. Develop component library and design system
5. Implement responsive templates
