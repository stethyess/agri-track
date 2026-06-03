import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../contexts/AuthContext';

interface ChatPageProps {
  onNavigate: (page: string) => void;
}

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'school' | 'officer' | 'bot';
  content: string;
  timestamp: string;
  imageUrl?: string;
}

export default function ChatPage({ onNavigate }: ChatPageProps) {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'officer' | 'chatbot'>('officer');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadMessages();
  }, [user?.id, activeTab]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadMessages = () => {
    const key = activeTab === 'officer' ? `messages_officer_${user?.id}` : `messages_chatbot_${user?.id}`;
    const stored = localStorage.getItem(key);
    if (stored) {
      setMessages(JSON.parse(stored));
    } else {
      // Initialize with welcome message
      const welcomeMessage: Message = {
        id: `msg_${Date.now()}`,
        senderId: activeTab === 'officer' ? 'officer_1' : 'bot_1',
        senderName: activeTab === 'officer' ? 'Agricultural Officer' : 'AgriBot',
        senderRole: activeTab === 'officer' ? 'officer' : 'bot',
        content: activeTab === 'officer'
          ? 'Hello! I\'m here to help you with your farming questions and provide guidance on your agricultural activities. Feel free to share updates or ask questions!'
          : 'Hello! I\'m AgriBot, your AI farming assistant. I can help you with crop management tips, livestock care, disease identification, and general farming advice. How can I help you today?',
        timestamp: new Date().toISOString(),
      };
      setMessages([welcomeMessage]);
    }
  };

  const saveMessages = (newMessages: Message[]) => {
    const key = activeTab === 'officer' ? `messages_officer_${user?.id}` : `messages_chatbot_${user?.id}`;
    localStorage.setItem(key, JSON.stringify(newMessages));
    setMessages(newMessages);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('maize') || lowerMessage.includes('corn')) {
      return 'Maize grows best in well-drained soil with a pH of 6.0-7.0. Plant when soil temperature is above 60°F. Apply nitrogen fertilizer at planting and again when plants are knee-high. Water consistently, especially during tasseling and ear development.';
    } else if (lowerMessage.includes('tomato')) {
      return 'Tomatoes need full sun (6-8 hours daily) and well-drained soil rich in organic matter. Stake or cage plants for support. Water deeply and regularly. Watch for common diseases like blight - remove affected leaves promptly. Harvest when fruits are fully colored.';
    } else if (lowerMessage.includes('disease') || lowerMessage.includes('sick')) {
      return 'Common crop diseases include blight, rust, and mildew. To identify: look for discolored spots, wilting, or unusual growth. Prevention tips: ensure good air circulation, avoid overhead watering, rotate crops annually, and remove diseased plants immediately. Share a photo for specific diagnosis!';
    } else if (lowerMessage.includes('fertilizer') || lowerMessage.includes('fertiliser')) {
      return 'Fertilizer choice depends on your soil and crop. NPK ratios indicate nitrogen, phosphorus, and potassium content. Leafy vegetables need high nitrogen (like 10-5-5). Fruiting plants need balanced NPK (like 10-10-10). Always test soil first and follow application rates on packaging.';
    } else if (lowerMessage.includes('livestock') || lowerMessage.includes('chicken') || lowerMessage.includes('cow') || lowerMessage.includes('goat')) {
      return 'For healthy livestock: maintain clean housing, provide fresh water daily, follow vaccination schedules, and ensure balanced nutrition. Monitor for signs of illness like lethargy, loss of appetite, or unusual behavior. Keep records of feeding and health treatments.';
    } else if (lowerMessage.includes('water') || lowerMessage.includes('irrigation')) {
      return 'Efficient watering is key to healthy crops. Water deeply but less frequently to encourage deep root growth. Best time is early morning to reduce evaporation and disease risk. Check soil moisture 2-3 inches deep. Consider drip irrigation for water conservation.';
    } else if (lowerMessage.includes('harvest') || lowerMessage.includes('when to')) {
      return 'Harvest timing varies by crop. General signs: proper color development, size, and firmness. Maize: kernels are plump and milky when squeezed. Tomatoes: fully colored and slightly soft. Leafy greens: before flowering. Always harvest in cool parts of the day.';
    } else {
      return 'I\'m here to help with farming questions! You can ask me about crop management, livestock care, disease identification, irrigation, fertilizers, pest control, and harvesting tips. What specific farming topic would you like to know more about?';
    }
  };

  const handleSend = () => {
    if (!newMessage.trim() && !selectedImage) return;

    const userMessage: Message = {
      id: `msg_${Date.now()}`,
      senderId: user?.id || 'user_1',
      senderName: user?.schoolName || 'School',
      senderRole: 'school',
      content: newMessage,
      timestamp: new Date().toISOString(),
      imageUrl: selectedImage || undefined,
    };

    const updatedMessages = [...messages, userMessage];

    // If chatbot mode, generate automatic response
    if (activeTab === 'chatbot') {
      setTimeout(() => {
        const botResponse: Message = {
          id: `msg_${Date.now()}`,
          senderId: 'bot_1',
          senderName: 'AgriBot',
          senderRole: 'bot',
          content: getBotResponse(newMessage),
          timestamp: new Date().toISOString(),
        };
        saveMessages([...updatedMessages, botResponse]);
      }, 1000);
    }

    saveMessages(updatedMessages);
    setNewMessage('');
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 flex-shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => onNavigate('dashboard')}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h1 className="text-xl font-bold text-gray-900">Communication</h1>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex space-x-2 mt-4">
            <button
              onClick={() => setActiveTab('officer')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeTab === 'officer'
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              💬 Agricultural Officer
            </button>
            <button
              onClick={() => setActiveTab('chatbot')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeTab === 'chatbot'
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              🤖 AI Chatbot
            </button>
          </div>
        </div>
      </header>

      {/* Messages Area */}
      <main className="flex-1 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto px-4 py-6 max-w-4xl mx-auto w-full">
          <div className="space-y-4">
            {messages.map((message) => {
              const isCurrentUser = message.senderRole === 'school';
              return (
                <div
                  key={message.id}
                  className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[70%] ${isCurrentUser ? 'order-2' : 'order-1'}`}>
                    <div className="flex items-end space-x-2">
                      {!isCurrentUser && (
                        <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-sm">
                            {message.senderRole === 'bot' ? '🤖' : '👤'}
                          </span>
                        </div>
                      )}
                      <div>
                        <div className={`rounded-2xl px-4 py-3 ${
                          isCurrentUser
                            ? 'bg-green-600 text-white'
                            : 'bg-white border border-gray-200 text-gray-900'
                        }`}>
                          {!isCurrentUser && (
                            <p className="text-xs font-medium mb-1 opacity-70">{message.senderName}</p>
                          )}
                          {message.imageUrl && (
                            <img
                              src={message.imageUrl}
                              alt="Shared"
                              className="rounded-lg mb-2 max-w-full h-auto"
                            />
                          )}
                          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                        </div>
                        <p className="text-xs text-gray-500 mt-1 px-2">
                          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-200 bg-white p-4 flex-shrink-0">
          <div className="max-w-4xl mx-auto">
            {selectedImage && (
              <div className="mb-3 relative inline-block">
                <img
                  src={selectedImage}
                  alt="Selected"
                  className="h-24 w-24 object-cover rounded-lg border-2 border-gray-300"
                />
                <button
                  onClick={() => {
                    setSelectedImage(null);
                    if (fileInputRef.current) {
                      fileInputRef.current.value = '';
                    }
                  }}
                  className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full p-1 hover:bg-red-700"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            )}

            <div className="flex items-end space-x-2">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageSelect}
                accept="image/*"
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="p-3 text-gray-600 hover:bg-gray-100 rounded-lg flex-shrink-0"
                title="Attach image"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                </svg>
              </button>

              <textarea
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder={`Message ${activeTab === 'officer' ? 'agricultural officer' : 'AI chatbot'}...`}
                rows={1}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
              />

              <button
                onClick={handleSend}
                disabled={!newMessage.trim() && !selectedImage}
                className="p-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>

            <p className="text-xs text-gray-500 mt-2 text-center">
              {activeTab === 'chatbot' ? 'AI responses are automated based on common farming knowledge' : 'Messages are visible to agricultural officers monitoring your farm'}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
