
import { useState } from 'react';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Send, User, Search } from 'lucide-react';

const Assistant = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      type: 'assistant',
      content: "Hi! I'm your AI assistant for scholarships and universities. I can help you find opportunities, answer questions about applications, and provide personalized guidance. What would you like to know?",
      timestamp: new Date(Date.now() - 5 * 60000)
    }
  ]);

  const suggestedQueries = [
    "Which scholarships accept IELTS instead of TOEFL?",
    "Top UK universities for Computer Science with scholarships",
    "How to improve my scholarship application profile?",
    "Deadlines for US graduate programs in Spring 2025",
    "Best countries for international students with low tuition",
    "Requirements for PhD scholarships in Engineering"
  ];

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const newMessage = {
      type: 'user',
      content: message,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setMessage('');

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        type: 'assistant',
        content: getAIResponse(message),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const getAIResponse = (userMessage: string) => {
    if (userMessage.toLowerCase().includes('PhD')) {
      return "PhD scholarships in Engineering usually require a strong academic record, often a master’s degree or an exceptional bachelor’s in engineering or a related field, plus research experience through publications or projects. Applicants need a solid research proposal, recommendation letters, proof of English proficiency, and sometimes GRE scores. A well-structured CV and statement of purpose highlighting skills, achievements, and research goals are also essential."

    }

    if (userMessage.toLowerCase().includes('US graduate programs')) {
      return "Most U.S. graduate programs for the Spring 2025 intake have application deadlines between July and October 2024, with classes starting in January 2025. For example, New York University required all MS applications, including materials, to be submitted by November 1, 2024, while Northeastern University’s College of Professional Studies set a later deadline of March 3, 2025 for certain programs, with classes starting April 7, 2025. Many universities also use rolling admissions or have earlier priority deadlines, especially for funding and international applicants. It’s best to check the exact dates for your specific university and program, as timelines can vary significantly."

    }

    if (userMessage.toLowerCase().includes('low tuition')) {
      return "Some of the best countries for international students with low tuition are Germany, where many public universities charge no tuition and offer top-quality programs in engineering, business, and research; Norway, which provides free tuition for all students, including internationals, though living costs are high; Finland, known for affordable tuition and generous scholarships for non-EU students; Austria, offering low tuition fees (around €1,500 per year) and strong English-taught programs; Taiwan, with low living costs and growing global recognition in tech and business; Mexico, combining affordable education with vibrant culture and increasing English-taught options; and Malaysia, which offers inexpensive degrees and transfer opportunities to partner universities in the UK and Australia."

    }

    if (userMessage.toLowerCase().includes('improve')) {
      return "To improve your scholarship application profile, keep your grades high and score well on required tests. Get involved in extracurricular activities, competitions, and community projects that align with your goals. Take leadership roles, earn relevant certifications, and gain internship or research experience. Build a professional CV and LinkedIn profile, and write a compelling personal statement that shows your achievements, values, and future plans. Ask respected teachers or mentors for strong recommendation letters, and highlight both academic excellence and personal impact to make your application stand out."
    }
    
    if (userMessage.toLowerCase().includes('ielts')) {
      return "Great question! Many scholarships and universities accept IELTS. Here are some top options:\n\n🎓 **Scholarships accepting IELTS:**\n• Chevening Scholarship (UK) - IELTS 6.5 overall\n• Australia Awards - IELTS 6.5 overall\n• DAAD Scholarships (Germany) - IELTS 6.0-7.0\n• Commonwealth Scholarship - IELTS 6.5 overall\n\n📚 **Universities:**\n• Most UK universities accept IELTS\n• Canadian universities prefer IELTS\n• Australian universities require IELTS\n\nWould you like specific information about any of these programs?";
    }
    
    if (userMessage.toLowerCase().includes('uk') && userMessage.toLowerCase().includes('computer science')) {
      return "Excellent choice! Here are top UK universities for Computer Science with scholarship opportunities:\n\n🏆 **Top Universities:**\n• University of Cambridge - Gates Cambridge Scholarship\n• Imperial College London - President's Scholarship\n• University of Edinburgh - Edinburgh Global Scholarships\n• University of Manchester - Manchester Scholarship\n\n💰 **Funding amounts:** £15,000 - Full tuition + living costs\n📅 **Typical deadlines:** October - December\n\n🎯 **Your fit score** for these programs: 89% based on your CS background\n\nWould you like me to show you detailed application requirements?";
    }

    return "I understand you're looking for information about scholarships and universities. Based on your profile, I can provide personalized recommendations. Let me search our database for the most relevant opportunities for you.\n\nWould you like me to:\n• Find specific scholarships in your field\n• Compare university programs\n• Help with application requirements\n• Suggest improvements to your profile\n\nFeel free to ask me anything specific!";
  };

  const handleSuggestedQuery = (query: string) => {
    setMessage(query);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            AI Assistant
          </h1>
          <p className="text-gray-600">
            Get personalized guidance for your scholarship and university search
          </p>
        </div>

        {/* Chat Interface */}
        <Card className="rounded-2xl border-0 shadow-lg mb-6">
          <CardContent className="p-0">
            {/* Messages */}
            <div className="h-96 overflow-y-auto p-6 space-y-4">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-3 max-w-3xl ${msg.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    {/* Avatar */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      msg.type === 'user' 
                        ? 'bg-primary-600' 
                        : 'bg-gradient-to-r from-primary-500 to-accent-500'
                    }`}>
                      {msg.type === 'user' ? (
                        <User className="h-4 w-4 text-white" />
                      ) : (
                        <span className="text-white text-xs font-bold">AI</span>
                      )}
                    </div>
                    
                    {/* Message Content */}
                    <div className={`rounded-2xl px-4 py-3 ${
                      msg.type === 'user'
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}>
                      <div className="whitespace-pre-line text-sm leading-relaxed">
                        {msg.content}
                      </div>
                      <div className={`text-xs mt-2 opacity-70 ${
                        msg.type === 'user' ? 'text-primary-100' : 'text-gray-500'
                      }`}>
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="border-t border-gray-200 p-6">
              <div className="flex space-x-4">
                <div className="flex-1">
                  <Input
                    placeholder="Ask me anything about scholarships and universities..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="h-12 rounded-xl border-gray-200 focus:border-primary-500 focus:ring-primary-500"
                  />
                </div>
                <Button 
                  onClick={handleSendMessage}
                  className="h-12 px-6 bg-primary-600 hover:bg-primary-700 rounded-xl"
                >
                  <Send className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Suggested Queries */}
        <Card className="rounded-2xl border-0 shadow-lg">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Try asking me about:
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {suggestedQueries.map((query, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestedQuery(query)}
                  className="text-left p-4 rounded-xl border border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-all duration-200 group"
                >
                  <div className="flex items-start space-x-3">
                    <Search className="h-4 w-4 text-primary-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700 group-hover:text-primary-700">
                      {query}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Features */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="rounded-2xl border-0 shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Search className="h-6 w-6 text-primary-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Smart Search</h4>
              <p className="text-sm text-gray-600">Ask questions in natural language and get personalized results</p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-0 shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <User className="h-6 w-6 text-accent-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Profile Analysis</h4>
              <p className="text-sm text-gray-600">Get insights on how to improve your application strength</p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-0 shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-success-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-success-600 font-bold text-lg">AI</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">24/7 Guidance</h4>
              <p className="text-sm text-gray-600">Available anytime to answer your scholarship questions</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Assistant;
