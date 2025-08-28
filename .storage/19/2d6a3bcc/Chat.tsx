import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { 
  Send, 
  Bot, 
  User, 
  Crown, 
  AlertCircle, 
  Heart,
  ChefHat,
  Lightbulb
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import PaymentModal from '../components/PaymentModal';
import { toast } from 'sonner';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

export default function Chat() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [dailyMessages, setDailyMessages] = useState(3);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }

    // Add welcome message
    const welcomeMessage: Message = {
      id: '1',
      type: 'ai',
      content: `Hello ${user.name}! 👋 I'm your AI nutrition assistant. I'm here to help you with personalized meal planning, recipe suggestions, and nutrition advice based on your health profile. What would you like to know about nutrition today?`,
      timestamp: new Date()
    };

    setMessages([welcomeMessage]);
  }, [user, navigate]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const mockAIResponses = [
    "Based on your health profile, I recommend incorporating more fiber-rich foods like oats, beans, and vegetables to help manage your blood sugar levels.",
    "For your heart health, try this recipe: Grilled salmon with quinoa and steamed broccoli. The omega-3 fatty acids in salmon are excellent for cardiovascular health.",
    "Since you're managing hypertension, focus on reducing sodium intake. Try using herbs and spices like garlic, rosemary, and turmeric for flavor instead of salt.",
    "Here's a diabetic-friendly breakfast idea: Greek yogurt with berries and a sprinkle of nuts. It's high in protein and won't spike your blood sugar.",
    "For your location in Kenya, I suggest incorporating local foods like sukuma wiki (collard greens), sweet potatoes, and millet into your meals for better nutrition and affordability.",
    "To help with weight management, try portion control and eating more vegetables. A good rule is to fill half your plate with vegetables, one quarter with lean protein, and one quarter with whole grains."
  ];

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    // Check message limits for free users
    if (!user?.isPremium && dailyMessages <= 0) {
      toast.error('Daily message limit reached. Upgrade to Premium for unlimited messages!');
      setShowPaymentModal(true);
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    // Decrease daily messages for free users
    if (!user?.isPremium) {
      setDailyMessages(prev => prev - 1);
    }

    // Simulate AI response
    setTimeout(() => {
      const randomResponse = mockAIResponses[Math.floor(Math.random() * mockAIResponses.length)];
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: randomResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickQuestions = [
    "What should I eat for breakfast with diabetes?",
    "Low-sodium dinner ideas",
    "Heart-healthy snacks",
    "Foods to avoid with high blood pressure",
    "Affordable healthy meals in my area"
  ];

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                <Bot className="h-8 w-8 text-blue-600" />
                AI Nutrition Assistant
              </h1>
              <p className="text-gray-600">Get personalized nutrition advice and meal recommendations</p>
            </div>
            
            {!user.isPremium && (
              <div className="text-right">
                <Badge variant="outline" className="mb-2">
                  Free Plan: {dailyMessages}/5 messages today
                </Badge>
                <Button 
                  size="sm"
                  onClick={() => setShowPaymentModal(true)}
                  className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700"
                >
                  <Crown className="h-4 w-4 mr-1" />
                  Upgrade
                </Button>
              </div>
            )}
          </div>

          {/* Message Limit Warning */}
          {!user.isPremium && dailyMessages <= 1 && (
            <Card className="border-orange-200 bg-orange-50 mb-4">
              <CardContent className="flex items-center gap-3 p-4">
                <AlertCircle className="h-5 w-5 text-orange-600" />
                <div className="flex-1">
                  <p className="text-sm text-orange-900">
                    You have {dailyMessages} message{dailyMessages !== 1 ? 's' : ''} remaining today.
                  </p>
                </div>
                <Button 
                  size="sm" 
                  onClick={() => setShowPaymentModal(true)}
                  className="bg-orange-600 hover:bg-orange-700"
                >
                  Upgrade Now
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Chat Area */}
          <div className="lg:col-span-3">
            <Card className="h-[600px] flex flex-col">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Chat with Your AI Nutritionist</CardTitle>
              </CardHeader>
              
              <CardContent className="flex-1 flex flex-col p-0">
                {/* Messages */}
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        {message.type === 'ai' && (
                          <Avatar className="h-8 w-8 bg-blue-100">
                            <AvatarFallback>
                              <Bot className="h-4 w-4 text-blue-600" />
                            </AvatarFallback>
                          </Avatar>
                        )}
                        
                        <div
                          className={`max-w-[80%] p-3 rounded-lg ${
                            message.type === 'user'
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-900'
                          }`}
                        >
                          <p className="text-sm">{message.content}</p>
                          <p className={`text-xs mt-1 ${
                            message.type === 'user' ? 'text-blue-100' : 'text-gray-500'
                          }`}>
                            {message.timestamp.toLocaleTimeString([], { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </p>
                        </div>

                        {message.type === 'user' && (
                          <Avatar className="h-8 w-8 bg-green-100">
                            <AvatarFallback>
                              <User className="h-4 w-4 text-green-600" />
                            </AvatarFallback>
                          </Avatar>
                        )}
                      </div>
                    ))}

                    {isLoading && (
                      <div className="flex gap-3 justify-start">
                        <Avatar className="h-8 w-8 bg-blue-100">
                          <AvatarFallback>
                            <Bot className="h-4 w-4 text-blue-600" />
                          </AvatarFallback>
                        </Avatar>
                        <div className="bg-gray-100 p-3 rounded-lg">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                <Separator />

                {/* Input Area */}
                <div className="p-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Ask about nutrition, recipes, or meal planning..."
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      disabled={isLoading || (!user.isPremium && dailyMessages <= 0)}
                    />
                    <Button 
                      onClick={handleSendMessage}
                      disabled={isLoading || !inputMessage.trim() || (!user.isPremium && dailyMessages <= 0)}
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Questions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Lightbulb className="h-5 w-5" />
                  Quick Questions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {quickQuestions.map((question, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className="w-full text-left justify-start h-auto p-3"
                    onClick={() => setInputMessage(question)}
                    disabled={isLoading || (!user.isPremium && dailyMessages <= 0)}
                  >
                    <span className="text-xs">{question}</span>
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Health Focus */}
            {user.healthConditions && user.healthConditions.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Heart className="h-5 w-5" />
                    Your Health Focus
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {user.healthConditions.slice(0, 3).map((condition, index) => (
                      <Badge key={index} variant="secondary" className="block text-center">
                        {condition}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <ChefHat className="h-5 w-5" />
                  Nutrition Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm font-medium text-blue-900">💧 Hydration</p>
                  <p className="text-xs text-blue-700">Drink water before meals to aid digestion</p>
                </div>
                
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-sm font-medium text-green-900">🥗 Portion Control</p>
                  <p className="text-xs text-green-700">Use smaller plates to naturally reduce portions</p>
                </div>
                
                <div className="p-3 bg-purple-50 rounded-lg">
                  <p className="text-sm font-medium text-purple-900">⏰ Meal Timing</p>
                  <p className="text-xs text-purple-700">Eat regular meals to maintain energy levels</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal 
        isOpen={showPaymentModal} 
        onClose={() => setShowPaymentModal(false)} 
      />
    </div>
  );
}