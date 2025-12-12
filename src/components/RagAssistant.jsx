import React, { useState, useEffect } from 'react';
import './RagAssistant.css';

const RagAssistant = ({ currentChapter, userProfile, onQuerySubmit }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hello! I\'m your Physical AI textbook assistant. How can I help you with your studies today? I can answer questions about this chapter or help you with related concepts.',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    const chatContainer = document.querySelector('.chat-messages');
    if (chatContainer) {
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    // Add user message to chat
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);
    setIsTyping(true);

    try {
      // Simulate API call to backend RAG service
      // In a real implementation, this would call your FastAPI endpoints
      setTimeout(() => {
        let botResponse = {
          id: Date.now() + 1,
          type: 'bot',
          content: '',
          timestamp: new Date()
        };

        // Generate context-aware response based on current chapter
        if (currentChapter) {
          botResponse.content = `I can help you with questions about "${currentChapter}". Based on your profile (${userProfile?.programming_experience || 'unknown'} experience), I'd recommend checking the ${userProfile?.preferred_track === 'cloud' ? 'Cloud' : 'Local'} track lab instructions for hands-on practice.`;
        } else {
          botResponse.content = 'I can help you with questions about Physical AI and Humanoid Robotics concepts. What would you like to know?';
        }

        // Add personalized element if user profile exists
        if (userProfile && userProfile.learning_goals) {
          botResponse.content += ` I see you're interested in ${userProfile.learning_goals.join(', ')}. Would you like me to focus on that aspect?`;
        }

        setMessages(prev => [...prev, botResponse]);
        setIsLoading(false);
        setIsTyping(false);
      }, 1500);
    } catch (error) {
      const errorMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: 'Sorry, I encountered an issue processing your request. Please try again or contact support if the problem persists.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
      setIsLoading(false);
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleQuickAction = (action) => {
    setInputValue(action);
  };

  const quickActions = [
    "Explain this concept",
    "Show me the code",
    "What's the next step?",
    "How does this relate to previous chapters?"
  ];

  return (
    <div className={`rag-assistant-container ${isOpen ? 'open' : 'closed'}`}>
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          className="floating-button"
          onClick={() => setIsOpen(true)}
          aria-label="Open RAG Assistant"
        >
          <span className="assistant-icon">🤖</span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <h3>Physical AI Assistant</h3>
            <button
              className="close-button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((message) => (
              <div key={message.id} className={`message ${message.type}`}>
                <div className="message-content">
                  {message.content}
                </div>
                <div className="message-timestamp">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="message bot typing-indicator">
                <div className="message-content">
                  <div className="typing-dots">
                    <span>.</span>
                    <span>.</span>
                    <span>.</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            {quickActions.map((action, index) => (
              <button
                key={index}
                className="quick-action-button"
                onClick={() => handleQuickAction(action)}
              >
                {action}
              </button>
            ))}
          </div>

          <div className="chat-input-area">
            <textarea
              className="chat-input"
              placeholder="Ask me about this chapter or related concepts..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              rows="1"
              disabled={isLoading}
            />
            <button
              className="send-button"
              onClick={handleSendMessage}
              disabled={isLoading || !inputValue.trim()}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RagAssistant;