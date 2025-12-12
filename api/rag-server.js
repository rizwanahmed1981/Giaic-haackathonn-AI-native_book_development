import express from 'express';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data for demonstration
const mockChapters = [
  {
    id: 'chapter-1',
    title: 'Preface and How to Use This Book',
    content: 'This chapter introduces the book and explains how to navigate it...',
    difficulty: 'Beginner'
  },
  {
    id: 'chapter-2',
    title: 'Foundations of Physical AI',
    content: 'This chapter covers the fundamental concepts of Physical AI...',
    difficulty: 'Beginner'
  }
];

const mockResponses = {
  'explain': 'I can explain concepts from the textbook. What specific topic would you like me to explain?',
  'code': 'I can show you code examples from the textbook. Which chapter or concept would you like code for?',
  'next': 'The next step would be to implement what you learned. Try the practical lab exercises.',
  'related': 'This concept relates to previous chapters on foundational topics.'
};

// Mock user profiles
const mockProfiles = {
  'user-1': {
    id: 'user-1',
    programming_experience: 'intermediate',
    preferred_track: 'local',
    learning_goals: ['simulation', 'robotics'],
    completed_chapters: ['chapter-1']
  }
};

// RAG API Endpoints
app.post('/api/rag/ask', (req, res) => {
  const { query, user_profile, selected_text, context_metadata } = req.body;

  // Simulate processing delay
  setTimeout(() => {
    const response = {
      id: uuidv4(),
      answer: `Based on your query "${query}" and the context provided, I found relevant information in ${context_metadata?.chapter || 'the textbook'}. ${
        mockResponses[query.toLowerCase().split(' ')[0]] ||
        'This is a simulated response from the RAG assistant. In a real implementation, this would connect to a vector database and retrieve relevant information from the textbook content.'
      }`,
      source_citations: [
        {
          chapter_id: context_metadata?.chapter || 'chapter-2',
          section: 'Conceptual Background',
          snippet: 'Relevant excerpt from textbook content...',
          relevance_score: 0.95
        }
      ],
      related_chapters: ['chapter-2', 'chapter-3'],
      confidence_score: 0.85,
      timestamp: new Date().toISOString()
    };

    res.json(response);
  }, 500);
});

app.get('/api/rag/search', (req, res) => {
  const { query, filters, limit = 5 } = req.query;

  // Simulate search results
  setTimeout(() => {
    const results = [
      {
        id: uuidv4(),
        chapter_id: 'chapter-2',
        section: 'Conceptual Background',
        content_snippet: 'Physical AI refers to artificial intelligence systems that interact with the physical world through sensors and actuators...',
        relevance_score: 0.98,
        metadata: {
          difficulty: 'Beginner',
          topics: ['physical-ai', 'embodied-intelligence'],
          tags: ['foundations', 'conceptual']
        }
      },
      {
        id: uuidv4(),
        chapter_id: 'chapter-3',
        section: 'Sensors and Perception Basics',
        content_snippet: 'Cameras, LiDAR, IMUs, and depth sensors are essential for robotic perception...',
        relevance_score: 0.87,
        metadata: {
          difficulty: 'Beginner',
          topics: ['sensors', 'perception'],
          tags: ['hardware', 'technical']
        }
      }
    ];

    res.json({
      results,
      total_results: results.length,
      query,
      timestamp: new Date().toISOString()
    });
  }, 300);
});

app.post('/api/user/profile', (req, res) => {
  const { user_preferences, skill_level, hardware_access } = req.body;

  const profile = {
    id: uuidv4(),
    user_preferences,
    skill_level,
    hardware_access,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  res.json(profile);
});

app.put('/api/user/chapter-progress', (req, res) => {
  const { chapter_id, completion_status, time_spent } = req.body;

  const update = {
    chapter_id,
    completion_status,
    time_spent,
    updated_at: new Date().toISOString()
  };

  res.json({
    message: 'Chapter progress updated successfully',
    update,
    recommendations: [
      'Try the exercises in the next chapter',
      'Consider reviewing the conceptual background'
    ]
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`RAG API server running on port ${PORT}`);
});

export default app;