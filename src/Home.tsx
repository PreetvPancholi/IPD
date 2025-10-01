import { useState } from 'react'

type Message = { id: string; role: 'user' | 'bot'; text: string }

function Header({ onOpen }: { onOpen: () => void }){
  return (
    <header className="topbar">
      <button className="icon-btn" aria-label="Profile">
        <span className="avatar"></span>
      </button>
      <div className="brand">MindMate</div>
      <button className="icon-btn" aria-label="Open menu" onClick={onOpen}>
        <span className="hamburger"></span>
      </button>
    </header>
  )
}

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }){
  return (
    <>
      <aside className={`sidebar ${open ? 'open' : ''}`} aria-label="Chat history sidebar">
        <div className="sidebar-header">
          <h2>Chats</h2>
          <button className="close-sidebar" onClick={onClose} aria-label="Close sidebar">✕</button>
        </div>
        <ul className="chat-list">
          <li>Breathing exercises</li>
          <li>Journaling prompts</li>
          <li>Daily check-in</li>
          <li>Sleep routine ideas</li>
          <li>Mindfulness tips</li>
        </ul>
      </aside>
      <div className={`overlay ${open ? 'show' : ''}`} onClick={onClose} aria-hidden={open ? 'false' : 'true'}></div>
    </>
  )
}

function ChatArea({ messages }: { messages: Message[] }){
  return (
    <main className="chat-area" id="chatArea" aria-live="polite">
      {messages.map(m => (
        <div key={m.id} className={`bubble ${m.role === 'user' ? 'user' : 'bot'}`}>{m.text}</div>
      ))}
    </main>
  )
}

function Composer({ onSend }: { onSend: (text: string) => void }){
  const [text, setText] = useState('')
  return (
    <footer className="composer">
      <form className="composer-form" onSubmit={(e) => {
        e.preventDefault()
        const value = text.trim()
        if(!value) return
        onSend(value)
        setText('')
      }}>
        <input value={text} onChange={(e)=>setText(e.target.value)} placeholder="Type a message..." aria-label="Message input" />
        <button type="submit" className="send-btn">Send</button>
      </form>
    </footer>
  )
}

export default function Home(){
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { id: 'm1', role: 'bot', text: "Hello! I'm here to support you. How are you feeling today?" },
    { id: 'm2', role: 'user', text: 'I\'m feeling a bit overwhelmed.' },
    { id: 'm3', role: 'bot', text: 'Thanks for sharing. Would a short breathing exercise help?' },
  ])

  function handleSend(text: string){
    setMessages(prev => [...prev, { id: crypto.randomUUID(), role: 'user', text }])
    const area = document.getElementById('chatArea')
    if(area) area.scrollTop = area.scrollHeight
  }

  return (
    <div className="home-root">
      <Sidebar open={open} onClose={()=>setOpen(false)} />
      <Header onOpen={()=>setOpen(true)} />
      <ChatArea messages={messages} />
      <Composer onSend={handleSend} />
    </div>
  )
}
