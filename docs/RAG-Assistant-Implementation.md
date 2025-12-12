# RAG Assistant Implementation Guide

This document describes the implementation of the Retrieval-Augmented Generation (RAG) assistant for the Physical AI & Humanoid Robotics textbook.

## Overview

The RAG assistant enhances the textbook experience by providing an interactive chat interface that allows students to ask questions about the content, get code examples, and receive personalized learning recommendations.

## Architecture

### Frontend Components

The RAG assistant consists of the following main components:

1. **RagAssistant.jsx** - Main React component that handles the chat interface
2. **RagAssistant.css** - Styling for the assistant interface
3. **api/rag-server.js** - Mock API server demonstrating the RAG endpoints

### API Endpoints

The RAG assistant exposes the following API endpoints:

#### POST /api/rag/ask
Handles natural language queries about textbook content.

**Request Body:**
```json
{
  "query": "Explain sensor fusion",
  "user_profile": {
    "id": "user-1",
    "programming_experience": "intermediate"
  },
  "selected_text": "Text selected by user",
  "context_metadata": {
    "chapter": "chapter-2",
    "section": "Conceptual Background"
  }
}
```

**Response:**
```json
{
  "id": "uuid",
  "answer": "Explanation of sensor fusion...",
  "source_citations": [
    {
      "chapter_id": "chapter-2",
      "section": "Conceptual Background",
      "snippet": "Relevant excerpt...",
      "relevance_score": 0.95
    }
  ],
  "related_chapters": ["chapter-2", "chapter-3"],
  "confidence_score": 0.85,
  "timestamp": "2023-01-01T00:00:00Z"
}
```

#### GET /api/rag/search
Searches textbook content for relevant information.

**Query Parameters:**
- `query`: Search query string
- `filters`: Optional filters for results
- `limit`: Number of results to return

#### POST /api/user/profile
Creates or updates user profile information.

#### PUT /api/user/chapter-progress
Updates user's progress through the textbook.

## Implementation Details

### Frontend Features

1. **Floating Chat Interface**:
   - Appears as a floating button on the right side of the screen
   - Expands to show full chat interface when clicked
   - Closes when the close button is clicked

2. **Context Awareness**:
   - Automatically detects current chapter context
   - Provides personalized responses based on user profile
   - Shows related chapters and concepts

3. **Quick Actions**:
   - Predefined actions for common queries
   - Easy access to frequently asked questions

4. **Responsive Design**:
   - Adapts to mobile and desktop screens
   - Maintains usability on smaller devices

### Backend Mock Implementation

The mock API server demonstrates the expected functionality:
- Simulates processing delays for realistic user experience
- Returns sample responses based on query type
- Implements proper JSON responses with metadata
- Includes health check endpoint

## Integration with Docusaurus

The RAG assistant is designed to integrate seamlessly with Docusaurus-based documentation sites. The component can be imported and used in any Docusaurus page or layout.

## Usage Examples

### Basic Usage
```jsx
<RagAssistant
  currentChapter="Foundations of Physical AI"
  userProfile={{
    programming_experience: "intermediate",
    preferred_track: "local"
  }}
/>
```

### With Custom Handlers
```jsx
<RagAssistant
  currentChapter="Sensor Fusion"
  userProfile={userProfile}
  onQuerySubmit={(query) => {
    // Handle custom query submission
    console.log('Custom query:', query);
  }}
/>
```

## Testing and Validation

To test the RAG assistant:

1. Start the mock API server:
   ```bash
   npm run dev
   ```

2. Verify API endpoints are accessible:
   ```bash
   curl http://localhost:3001/health
   ```

3. Test chat functionality in the browser:
   - Open the textbook in a browser
   - Click the floating chat button
   - Type a question and observe the response

## Future Enhancements

1. **Real Vector Database Integration** - Replace mock data with Qdrant or similar
2. **Authentication Integration** - Connect with Better-Auth for user management
3. **Enhanced Personalization** - More sophisticated user profiling and recommendations
4. **Multilingual Support** - Extend to support Urdu translations
5. **Advanced Search** - Add filters for difficulty levels, topics, and chapter ranges

## Troubleshooting

### Common Issues

1. **API Not Responding**:
   - Ensure the API server is running
   - Check network connectivity
   - Verify CORS settings

2. **Chat Interface Not Appearing**:
   - Check CSS styles are loaded
   - Verify React component is properly imported
   - Inspect browser console for errors

3. **Slow Responses**:
   - Check API server performance
   - Monitor network latency
   - Consider implementing caching layers

## Development Notes

- The component uses React hooks for state management
- CSS is scoped to avoid conflicts with existing styles
- All API calls are mocked for demonstration purposes
- The implementation follows Docusaurus component integration patterns