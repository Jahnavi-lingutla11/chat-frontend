import React, { useState, useEffect, useRef, useContext } from 'react';
import { io } from 'socket.io-client';
import axios from 'axios';
import EmojiPicker from 'emoji-picker-react';
import { AuthContext } from '../context/AuthContext';

const socket = io('http://localhost:5000');

const Chat = () => {
  const { user } = useContext(AuthContext);
  const [message, setMessage] = useState('');
  const [allMessages, setAllMessages] = useState([]);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [typingUser, setTypingUser] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    // ⬇️ Fetch stored messages from MongoDB on load
    axios.get('http://localhost:5000/api/messages')
      .then((res) => {
        setAllMessages(res.data);
      })
      .catch((err) => {
        console.error('❌ Error loading messages:', err.message);
      });

    // Emit username to socket
    socket.emit('join', user?.username || 'Guest');

    socket.on('chat message', (msg) => {
      setAllMessages((prev) => [...prev, msg]);
    });

    socket.on('typing', (data) => {
      setTypingUser(data.username);
    });

    socket.on('stop typing', () => {
      setTypingUser(null);
    });

    socket.on('online users', (users) => {
      setOnlineUsers(users);
    });

    return () => {
      socket.off('chat message');
      socket.off('typing');
      socket.off('stop typing');
      socket.off('online users');
    };
  }, [user?.username]);

  const handleSend = () => {
    if (message.trim() === '') return;

    const newMsg = {
      text: message,
      sender: user?.username || 'You',
    };

    socket.emit('chat message', newMsg);
    setMessage('');
    socket.emit('stop typing', { username: user?.username || 'You' });
  };

  const handleTyping = () => {
    socket.emit('typing', { username: user?.username || 'You' });
  };

  const handleStopTyping = () => {
    socket.emit('stop typing', { username: user?.username || 'You' });
  };

  const handleEmojiClick = (emojiData) => {
    setMessage((prev) => prev + emojiData.emoji);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [allMessages]);

  return (
    <div style={{ padding: 20 }}>
      <h2>💬 Chat Room</h2>

      <div style={{ marginBottom: 10 }}>
        <strong>🟢 Online:</strong>{' '}
        {onlineUsers.length > 0 ? onlineUsers.join(', ') : 'No one online'}
      </div>

      {typingUser && (
        <div style={{ marginBottom: 10, fontStyle: 'italic', color: 'gray' }}>
          ✍️ {typingUser} is typing...
        </div>
      )}

      <div
        style={{
          height: 300,
          overflowY: 'auto',
          border: '1px solid #ccc',
          padding: 10,
          marginBottom: 10,
          backgroundColor: '#f9f9f9',
        }}
      >
        {allMessages.map((msg, idx) => {
          const isOwnMessage = msg.sender === (user?.username || 'You');
          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                justifyContent: isOwnMessage ? 'flex-end' : 'flex-start',
                marginBottom: 8,
              }}
            >
              <div
                style={{
                  maxWidth: '70%',
                  backgroundColor: isOwnMessage ? '#007bff' : '#e5e5ea',
                  color: isOwnMessage ? 'white' : 'black',
                  padding: '8px 12px',
                  borderRadius: 20,
                  borderTopRightRadius: isOwnMessage ? 0 : 20,
                  borderTopLeftRadius: isOwnMessage ? 20 : 0,
                  wordBreak: 'break-word',
                }}
              >
                <div style={{ fontSize: 12, marginBottom: 4, opacity: 0.7 }}>
                  {msg.sender}
                </div>
                <div>{msg.text}</div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      <div style={{ display: 'flex', alignItems: 'center' }}>
        <button onClick={() => setShowEmojiPicker(!showEmojiPicker)}>😀</button>
        {showEmojiPicker && (
          <div style={{ position: 'absolute', bottom: 100, zIndex: 10 }}>
            <EmojiPicker onEmojiClick={handleEmojiClick} />
          </div>
        )}
        <input
          style={{ flex: 1, padding: 8, marginLeft: 10 }}
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleTyping}
          onKeyUp={handleStopTyping}
          placeholder="Type message..."
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        />
        <button style={{ marginLeft: 10 }} onClick={handleSend}>
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;