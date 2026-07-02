function ChatInput({ chatMessages, updaterMessages }) {
  const [value, setValue] = React.useState("");

  function EventActions(ev) {
    if (ev.key) {
      if (ev.key == "Enter") sendMessage();
      else if (ev.key == "Escape") setValue("");
    } else {
      setValue(ev.target.value);
    }
  }

  async function sendMessage() {
    const newChatMessage = [
      ...chatMessages,
      { message: value, sender: "user" },
    ];

    updaterMessages(newChatMessage);

    const response = await Chatbot.getResponseAsync(value);

    updaterMessages([
      ...newChatMessage,
      { message: response, sender: "robot" },
    ]);

    setValue("");
  }

  return (
    <div className="input-box">
      <input
        placeholder="How can i help you?"
        type="text"
        onChange={EventActions}
        onKeyDown={EventActions}
        value={value}
        className="chat-input"
      />
      <button onClick={sendMessage} className="send-btn">
        Send
      </button>
    </div>
  );
}

function ChatMessage({ message, sender }) {
  let icon = `img/${sender}.png`;

  return (
    <div className={sender}>
      {sender === "robot" && <img src={icon} className="message-profile" />}
      <span className="message-text">{message}</span>
      {sender === "user" && <img src={icon} className="message-profile" />}
    </div>
  );
}

function ChatMessages({ chatMessages }) {
  const chatMessageRef = React.useRef(null)

  React.useEffect(()=>{
    const containerEl = chatMessageRef.current
    
    if (containerEl){
      containerEl.scrollTop = containerEl.scrollHeight
    }
  }, [chatMessages])

  return (
    <div className="chat-messages-container" ref={chatMessageRef}>
      {chatMessages.map((m) => {
        return (
          <ChatMessage
            message={m.message}
            sender={m.sender}
            key={crypto.randomUUID()}
          />
        );
      })}
    </div>
  );
}

function App() {
  const [chatMessages, updaterMessages] = React.useState([
    {
      message: "hello",
      sender: "user",
    },
    {
      message: "hi!",
      sender: "robot",
    },
    {
      message: "can you help me?",
      sender: "user",
    },
    {
      message: "yes, How can I help you?",
      sender: "robot",
    },
  ]);

  return (
    <>
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        updaterMessages={updaterMessages}
      />
    </>
  );
}

const container = document.querySelector(".js-container");
ReactDOM.createRoot(container).render(<App />);
