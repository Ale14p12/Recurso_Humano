import React from 'react';

const MessageBubble = ({ message, isBot }) => {
  return (
    <div className={`message-row ${isBot ? 'bot' : 'user'}`}>
      {isBot && <div className="message-avatar bot">🤖</div>}

      <div className={`message-bubble ${isBot ? 'bot' : 'user'}`}>
        <p>{message.text}</p>

        {isBot && message.sources && message.sources.length > 0 && (
          <div className="message-sources">
            <strong>📄 Fuentes:</strong>
            <ul>
              {message.sources.map((source, index) => (
                <li key={index}>{source}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;
