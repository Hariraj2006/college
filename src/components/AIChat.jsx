import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCommentDots, FaTimes, FaPaperPlane } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

export default function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const { t } = useTranslation();

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMessage = input;
    setMessages([...messages, { text: userMessage, isUser: true }]);
    setInput('');
    
    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage })
      });
      const data = await response.json();
      setMessages(prev => [...prev, { text: data.reply, isUser: false }]);
    } catch (err) {
      setMessages(prev => [...prev, { text: 'Sorry, I am having trouble connecting to the server.', isUser: false }]);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-16 right-0 w-80 h-96 bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200"
          >
            {/* Header */}
            <div className="bg-black text-white p-4 flex justify-between items-center">
              <h3 className="font-semibold text-sm">AI Assistant</h3>
              <button onClick={() => setIsOpen(false)} className="hover:text-gray-300 transition">
                <FaTimes />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto bg-gray-50 flex flex-col gap-3">
              <div className="bg-white border border-gray-200 p-3 rounded-xl rounded-tl-none self-start shadow-sm max-w-[80%]">
                <p className="text-sm text-gray-700">{t('chat_help')}</p>
              </div>
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-xl shadow-sm max-w-[80%] text-sm ${
                    msg.isUser
                      ? 'bg-black text-white rounded-tr-none self-end'
                      : 'bg-white border border-gray-200 text-gray-700 rounded-tl-none self-start'
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 bg-white border-t border-gray-200 flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && handleSend()}
                placeholder="Type a message..."
                className="flex-1 px-3 py-2 bg-gray-100 rounded-lg outline-none text-sm focus:ring-2 focus:ring-gray-300 transition"
              />
              <button
                onClick={handleSend}
                className="p-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
              >
                <FaPaperPlane size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-black text-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-800 transition-colors"
      >
        <FaCommentDots size={22} />
      </button>
    </div>
  );
}
