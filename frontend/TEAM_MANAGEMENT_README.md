# Team Management & Interaction Features

This document describes the new team management and interaction features added to the Events section of the Yuvasetu portal.

## 🎯 Features Implemented

### A. Team Visibility
- **Team Section**: After creating or registering for a team event, users can access a "My Team" section from the event details page
- **Team Information Display**:
  - Team Name
  - Team Leader (highlighted with crown icon)
  - List of members with names, emails, and avatar placeholders
  - Member count and team status

### B. Team Update Capability
**For Team Leaders:**
- Edit team name (inline editing with save/cancel)
- Invite new members by email
- Remove existing members (except themselves)
- View and manage join requests

**For Team Members:**
- View current team status
- Leave team option (if not leader)

### C. Team Chant (Simple Chat)
- Basic chat interface scoped to the event team
- Messages visible only to team members
- Real-time message display with sender, time, and text
- Optimistic UI updates for better user experience
- Enter key to send, Shift+Enter for new line

## 🗂️ Component Structure

```
src/components/events/
├── TeamSection.jsx          # Main container component
├── TeamMemberList.jsx       # Displays team members list
├── TeamEditPanel.jsx        # Team editing for leaders
└── TeamChantBox.jsx         # Team chat interface

src/api/
└── teamApi.js               # Mock API functions (to be replaced)
```

## 🚀 How to Use

### 1. Accessing Team Management
- Navigate to any team event
- If you're part of a team, the "My Team" section will appear below the event details
- If you're not in a team, use the existing "Create Team" or "Join Team" buttons

### 2. Team Leader Features
- **Edit Team Name**: Click the edit icon next to the team name
- **Invite Members**: Enter email address and click "Send Invite"
- **Remove Members**: Click the X button next to member names
- **Manage Requests**: Accept/reject join requests from the join requests section

### 3. Team Chat
- Type your message in the "Team Chant" input field
- Press Enter to send
- Messages are displayed with sender name, timestamp, and content
- Your messages appear on the right with green background
- Other members' messages appear on the left with gray background

## 🔧 Technical Implementation

### State Management
- Uses React hooks (useState, useEffect) for local state
- Integrates with existing EventDetails page state
- Maintains team data consistency with refresh functions

### API Integration
- Currently uses mock API functions in `teamApi.js`
- Designed to be easily replaced with real backend endpoints
- Includes error handling and loading states

### Styling
- Follows existing design system with Tailwind CSS
- Responsive design for mobile and desktop
- Consistent color scheme and spacing

## 🔄 Integration Points

### EventDetails.jsx
- Replaces the existing team management section
- Maintains all existing functionality (create team, join team, leave team)
- Adds enhanced team interaction features

### API Endpoints
The following endpoints are expected from the backend:
- `GET /api/youth/teams/event/:eventId` - Get teams for event
- `POST /api/youth/teams/leave` - Leave team
- `POST /api/youth/teams/handle-request` - Handle join requests

## 🎨 Customization

### Adding New Features
- **File Upload**: Extend TeamEditPanel to include team logo/avatar upload
- **Team Roles**: Add role management (admin, moderator, member)
- **Notifications**: Integrate with notification system for team updates
- **Real-time Chat**: Replace mock chat with WebSocket or Server-Sent Events

### Styling Changes
- Modify color schemes in component CSS classes
- Adjust spacing and layout in Tailwind classes
- Update icons using FontAwesome classes

## 🧪 Testing

### Mock Data
- Team data is currently mocked in `teamApi.js`
- Chat messages include sample conversations
- API delays simulate real network conditions

### Testing Scenarios
1. **Team Leader Actions**:
   - Edit team name
   - Invite new member
   - Remove existing member
   - Handle join requests

2. **Team Member Actions**:
   - View team information
   - Leave team
   - Participate in chat

3. **Chat Functionality**:
   - Send messages
   - View message history
   - Handle loading states

## 🚧 Future Enhancements

### Phase 2 Features
- **Real-time Updates**: WebSocket integration for live chat
- **File Sharing**: Upload and share documents within team
- **Team Analytics**: Track team performance and engagement
- **Mobile App**: React Native version for mobile devices

### Backend Integration
- Replace mock API functions with real endpoints
- Implement proper authentication and authorization
- Add database persistence for chat messages
- Set up real-time communication infrastructure

## 📝 Notes

- All components are built as functional components with hooks
- Follows React best practices and separation of concerns
- Maintains existing code structure and design patterns
- Ready for production deployment with mock APIs
- Easy to extend and customize for specific requirements

## 🆘 Troubleshooting

### Common Issues
1. **Team not loading**: Check if user is authenticated and has team access
2. **Chat not working**: Verify teamId and userId are properly passed
3. **Styling issues**: Ensure Tailwind CSS is properly configured
4. **API errors**: Check browser console for error messages

### Debug Mode
- Enable console logging in `teamApi.js` for API debugging
- Use React DevTools to inspect component state
- Check network tab for API request/response details
