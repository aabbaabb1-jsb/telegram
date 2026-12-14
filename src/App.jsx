
import React, { useState, useRef, useEffect } from "react";

const initialChats = [
  {
    id: 1, name: "Alex Johnson", avatar: "A", color: "#7c83fd",
    online: true, unread: 2,
    messages: [
      { id: 1, text: "Hey! How are you? 👋", time: "14:20", mine: false },
      { id: 2, text: "I'm good, thanks! What about you?", time: "14:22", mine: true },
      { id: 3, text: "Everything is great 😎", time: "14:23", mine: false },
      { id: 4, text: "Are you free today?", time: "14:25", mine: false }
    ]
  },
  {
    id: 2, name: "Sarah Williams", avatar: "S", color: "#e879a5",
    online: true, unread: 0,
    messages: [
      { id: 1, text: "Hello! 😊", time: "13:45", mine: false },
      { id: 2, text: "Hi Sarah!", time: "13:47", mine: true }
    ]
  },
  {
    id: 3, name: "Design Team 🎨", avatar: "D", color: "#e5a44e",
    online: false, unread: 5,
    messages: [
      { id: 1, text: "New design is ready!", time: "12:30", mine: false }
    ]
  },
  {
    id: 4, name: "David Miller", avatar: "D", color: "#46b8a0",
    online: false, unread: 0,
    messages: [
      { id: 1, text: "See you tomorrow!", time: "11:10", mine: false }
    ]
  },
  {
    id: 5, name: "Emma Wilson", avatar: "E", color: "#ad79dc",
    online: true, unread: 0,
    messages: [
      { id: 1, text: "Thank you ❤️", time: "Yesterday", mine: false }
    ]
  }
];

const css = `
*{box-sizing:border-box}
body{margin:0;font-family:Arial,Helvetica,sans-serif}
.app{height:100vh;display:flex;background:var(--bg);color:var(--text);overflow:hidden;--bg:#fff;--panel:#fff;--text:#222;--muted:#8995a3;--line:#e9edf0;--hover:#f1f5f8;--blue:#3390ec;--bubble:#effdde;--other:#fff;--input:#f1f3f5}
.app.dark{--bg:#17212b;--panel:#17212b;--text:#f1f5f9;--muted:#9baab8;--line:#263746;--hover:#202e3a;--blue:#5288c1;--bubble:#2b5278;--other:#182533;--input:#242f3d}
.sidebar{width:360px;min-width:300px;border-right:1px solid var(--line);display:flex;flex-direction:column;background:var(--panel)}
.side-top{height:65px;padding:12px 15px;display:flex;align-items:center;gap:12px}
.icon-btn{border:0;background:transparent;color:var(--muted);font-size:21px;cursor:pointer;border-radius:50%;width:40px;height:40px}
.icon-btn:hover{background:var(--hover)}
.search{margin:0 12px 12px;background:var(--input);border-radius:10px;display:flex;align-items:center;padding:0 12px;gap:10px}
.search input{height:42px;background:none;border:0;outline:0;color:var(--text);width:100%;font-size:14px}
.tabs{display:flex;padding:0 10px;gap:3px;border-bottom:1px solid var(--line)}
.tabs button{flex:1;background:none;border:0;color:var(--muted);padding:12px 2px;cursor:pointer;font-size:13px}
.tabs button.active{color:var(--blue);border-bottom:2px solid var(--blue)}
.chat-list{overflow-y:auto;flex:1;padding:5px}
.chat-item{display:flex;align-items:center;gap:12px;padding:11px 9px;border-radius:10px;cursor:pointer}
.chat-item:hover{background:var(--hover)}
.chat-item.selected{background:var(--hover)}
.avatar{width:49px;height:49px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:white;font-size:20px;font-weight:bold;flex-shrink:0;position:relative}
.online-dot{position:absolute;width:12px;height:12px;background:#45c76b;border:2px solid var(--panel);border-radius:50%;bottom:0;right:0}
.chat-info{min-width:0;flex:1}
.chat-line{display:flex;justify-content:space-between;gap:5px;align-items:center}
.chat-name{font-size:15px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.chat-time{font-size:11px;color:var(--muted);white-space:nowrap}
.chat-preview{font-size:13px;color:var(--muted);margin-top:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.unread{background:var(--blue);color:white;border-radius:20px;font-size:11px;padding:3px 7px}
.main{flex:1;display:flex;flex-direction:column;min-width:0;position:relative}
.chat-header{height:65px;background:var(--panel);border-bottom:1px solid var(--line);display:flex;align-items:center;padding:0 20px;gap:13px}
.header-info{flex:1}
.header-name{font-size:15px;font-weight:600}
.header-status{font-size:12px;color:var(--muted);margin-top:5px}
.messages{flex:1;overflow-y:auto;padding:25px 7%;display:flex;flex-direction:column;gap:9px;background-color:var(--bg);background-image:radial-gradient(var(--line) .7px,transparent .7px);background-size:18px 18px}
.message{max-width:min(70%,480px);padding:9px 12px 6px;border-radius:12px;background:var(--other);box-shadow:0 1px 2px #00000010;align-self:flex-start;overflow-wrap:anywhere;font-size:14px;line-height:1.5;position:relative}
.message.mine{align-self:flex-end;background:var(--bubble)}
.msg-time{display:flex;justify-content:flex-end;gap:5px;color:var(--muted);font-size:10px;margin-top:4px}
.composer{padding:12px 5%;display:flex;align-items:center;gap:10px;background:var(--panel)}
.composer input{flex:1;min-width:0;border:0;outline:0;background:var(--input);color:var(--text);border-radius:25px;padding:14px 18px;font-size:14px}
.send{width:46px;height:46px;border:0;border-radius:50%;background:var(--blue);color:white;font-size:20px;cursor:pointer}
.send:hover{filter:brightness(1.1)}
.empty{flex:1;display:flex;align-items:center;justify-content:center;flex-direction:column;color:var(--muted);gap:12px}
.empty-icon{font-size:65px}
.profile-panel{width:310px;border-left:1px solid var(--line);background:var(--panel);padding:20px;overflow-y:auto}
.profile-cover{height:100px;background:linear-gradient(120deg,#3390ec,#8365dc);border-radius:12px}
.profile-avatar{width:85px;height:85px;border-radius:50%;background:#3390ec;color:white;font-size:35px;display:flex;align-items:center;justify-content:center;border:5px solid var(--panel);margin-top:-42px;margin-left:20px}
.profile-panel h3{margin:15px 0 5px}
.profile-row{padding:15px 0;border-bottom:1px solid var(--line);font-size:13px}
.profile-row small{display:block;color:var(--muted);margin-bottom:6px}
.mobile-back{display:none}
.menu-pop{position:absolute;z-index:5;top:58px;left:10px;background:var(--panel);box-shadow:0 5px 25px #0002;border-radius:10px;padding:8px;width:210px}
.menu-pop button{display:block;width:100%;border:0;background:none;color:var(--text);padding:12px;text-align:left;cursor:pointer;border-radius:7px}
.menu-pop button:hover{background:var(--hover)}
.emoji-box{position:absolute;bottom:75px;left:15px;background:var(--panel);border:1px solid var(--line);box-shadow:0 5px 20px #0002;border-radius:12px;padding:10px;display:grid;grid-template-columns:repeat(6,1fr);gap:5px;z-index:5}
.emoji-box button{border:0;background:none;font-size:23px;cursor:pointer;padding:5px}
@media(max-width:700px){
.sidebar{width:100%;min-width:0;border:0}
.main{width:100%;display:none}
.app.chat-open .sidebar{display:none}
.app.chat-open .main{display:flex}
.mobile-back{display:block}
.profile-panel{position:absolute;right:0;top:65px;bottom:0;width:min(310px,85%);z-index:4;box-shadow:-5px 0 20px #0002}
}
@media(max-width:400px){.messages{padding:15px 3%}.message{max-width:85%}.composer{padding:10px}}
`;

export default function App() {
  const [chats, setChats] = useState(initialChats);
  const [selected, setSelected] = useState(1);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [dark, setDark] = useState(false);
  const [tab, setTab] = useState("All");
  const [showProfile, setShowProfile] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showContacts, setShowContacts] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  const current = chats.find(c => c.id === selected);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chats, selected]);

  const updateChats = (updated) => setChats(updated);

  const sendMessage = () => {
    if (!message.trim() || !current) return;
    const newMessage = {
      id: Date.now(),
      text: message.trim(),
      time: new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}),
      mine: true
    };
    updateChats(chats.map(c =>
      c.id === selected
        ? {...c, messages:[...c.messages,newMessage], unread:0}
        : c
    ));
    setMessage("");
    setShowEmoji(false);
  };

  const createChat = () => {
    const name = prompt("Yangi chat nomini kiriting:");
    if (!name?.trim()) return;
    const id = Date.now();
    const newChat = {
      id, name: name.trim(), avatar: name.trim()[0].toUpperCase(),
      color: "#3390ec", online: false, unread: 0, messages:[]
    };
    setChats([newChat,...chats]);
    setSelected(id);
    setShowContacts(false);
    setShowProfile(false);
  };

  const deleteChat = () => {
    if (!current) return;
    if (!window.confirm(current.name + " chatini o'chirasizmi?")) return;
    const remaining = chats.filter(c => c.id !== selected);
    setChats(remaining);
    setSelected(remaining[0]?.id || null);
    setShowProfile(false);
  };

  const filtered = chats.filter(c => {
    const matches = c.name.toLowerCase().includes(search.toLowerCase());
    if (tab === "Unread") return matches && c.unread > 0;
    if (tab === "Personal") return matches && !c.name.includes("Team");
    return matches;
  });

  return (
    <div className={`app ${dark ? "dark" : ""} ${current ? "chat-open" : ""}`}>
      <style>{css}</style>

      <aside className="sidebar">
        <div className="side-top">
          <button className="icon-btn" onClick={() => setShowMenu(!showMenu)}>☰</button>
          <div style={{fontSize:22,fontWeight:700,color:"#3390ec",flex:1}}>✈ Telegram</div>
          <button className="icon-btn" onClick={createChat}>✎</button>
        </div>

        {showMenu && (
          <div className="menu-pop">
            <button onClick={() => {setShowContacts(true);setShowMenu(false)}}>👥 Contacts</button>
            <button onClick={() => {setDark(!dark);setShowMenu(false)}}>🌙 {dark ? "Light mode" : "Dark mode"}</button>
            <button onClick={() => {setShowProfile(true);setShowMenu(false)}}>👤 My Profile</button>
            <button onClick={() => {setShowMenu(false);createChat()}}>✚ New chat</button>
          </div>
        )}

        <div className="search">
          <span>⌕</span>
          <input placeholder="Search" value={search} onChange={e=>setSearch(e.target.value)}/>
          {search && <button className="icon-btn" onClick={()=>setSearch("")}>×</button>}
        </div>

        <div className="tabs">
          {["All","Personal","Unread"].map(t=>(
            <button key={t} className={tab===t?"active":""} onClick={()=>setTab(t)}>{t}</button>
          ))}
        </div>

        <div className="chat-list">
          {filtered.map(c=>(
            <div key={c.id} className={`chat-item ${selected===c.id?"selected":""}`}
              onClick={()=>{
                setSelected(c.id);
                setChats(old=>old.map(x=>x.id===c.id?{...x,unread:0}:x));
                setShowContacts(false);
              }}>
              <div className="avatar" style={{background:c.color}}>
                {c.avatar}
                {c.online && <span className="online-dot"/>}
              </div>
              <div className="chat-info">
                <div className="chat-line">
                  <span className="chat-name">{c.name}</span>
                  <span className="chat-time">{c.messages.at(-1)?.time || ""}</span>
                </div>
                <div className="chat-line">
                  <span className="chat-preview">{c.messages.at(-1)?.text || "No messages yet"}</span>
                  {c.unread>0 && <span className="unread">{c.unread}</span>}
                </div>
              </div>
            </div>
          ))}
          {filtered.length===0 && <div style={{padding:25,color:"var(--muted)"}}>No chats found</div>}
        </div>

        <div style={{padding:12,borderTop:"1px solid var(--line)",display:"flex",gap:10}}>
          <button className="icon-btn" onClick={()=>setDark(!dark)}> {dark?"☀️":"🌙"} </button>
          <button className="icon-btn" onClick={createChat}>＋</button>
          <span style={{alignSelf:"center",color:"var(--muted)",fontSize:12}}>Telegram Web</span>
        </div>
      </aside>

      <main className="main">
        {current ? (
          <>
            <header className="chat-header">
              <button className="icon-btn mobile-back" onClick={()=>setSelected(null)}>‹</button>
              <div className="avatar" style={{width:43,height:43,background:current.color,fontSize:18}}>
                {current.avatar}
                {current.online && <span className="online-dot"/>}
              </div>
              <div className="header-info">
                <div className="header-name">{current.name}</div>
                <div className="header-status">{current.online?"online":"last seen recently"}</div>
              </div>
              <button className="icon-btn" onClick={()=>setShowProfile(!showProfile)}>👤</button>
              <button className="icon-btn" onClick={()=>alert("Search in chat coming soon!")}>⌕</button>
              <button className="icon-btn" onClick={()=>setShowMenu(!showMenu)}>⋮</button>
            </header>

            <div className="messages">
              <div style={{textAlign:"center",marginBottom:15}}>
                <span style={{background:"var(--hover)",padding:"6px 15px",borderRadius:20,fontSize:11,color:"var(--muted)"}}>TODAY</span>
              </div>
              {current.messages.map(m=>(
                <div className={`message ${m.mine?"mine":""}`} key={m.id}>
                  {m.text}
                  <div className="msg-time">{m.time} {m.mine?"✓✓":""}</div>
                </div>
              ))}
              <div ref={bottomRef}/>
            </div>

            {showEmoji && (
              <div className="emoji-box">
                {"😀 😃 😄 😁 😂 🥰 😍 😎 🤔 😭 😡 👍 👎 ❤️ 💙 🔥 🎉 👋 🙏 💯 🚀 🌹 😊".split(" ").map(e=>(
                  <button key={e} onClick={()=>setMessage(v=>v+e)}>{e}</button>
                ))}
              </div>
            )}

            <div className="composer">
              <button className="icon-btn" onClick={()=>setShowEmoji(!showEmoji)}>😊</button>
              <button className="icon-btn" onClick={()=>alert("File attachment demo")}>📎</button>
              <input
                ref={inputRef}
                placeholder="Message..."
                value={message}
                onChange={e=>setMessage(e.target.value)}
                onKeyDown={e=>e.key==="Enter" && sendMessage()}
              />
              {message.trim() ?
                <button className="send" onClick={sendMessage}>➤</button> :
                <button className="icon-btn" onClick={()=>alert("Voice message demo")}>🎤</button>
              }
            </div>

            {showMenu && (
              <div className="menu-pop" style={{left:"auto",right:15}}>
                <button onClick={deleteChat}>🗑 Delete chat</button>
                <button onClick={()=>setShowProfile(true)}>👤 View profile</button>
                <button onClick={()=>setShowMenu(false)}>✕ Close</button>
              </div>
            )}

            {showProfile && (
              <div className="profile-panel">
                <button className="icon-btn" onClick={()=>setShowProfile(false)}>✕</button>
                <div className="profile-cover"/>
                <div className="profile-avatar" style={{background:current.color}}>{current.avatar}</div>
                <h3>{current.name}</h3>
                <div style={{color:"var(--muted)",fontSize:13}}>{current.online?"online":"last seen recently"}</div>
                <div className="profile-row"><small>Username / Name</small>{current.name}</div>
                <div className="profile-row"><small>Status</small>{current.online?"Online":"Offline"}</div>
                <div className="profile-row"><small>Messages</small>{current.messages.length}</div>
                <div className="profile-row"><small>About</small>Telegram user ✨</div>
                <button onClick={deleteChat} style={{marginTop:20,width:"100%",padding:12,border:0,borderRadius:8,background:"#e84b4b",color:"white",cursor:"pointer"}}>Delete chat</button>
              </div>
            )}
          </>
        ) : (
          <div className="empty">
            <div className="empty-icon">✈️</div>
            <div style={{background:"var(--hover)",padding:"9px 18px",borderRadius:20}}>Select a chat to start messaging</div>
            <button className="send" style={{width:"auto",padding:"0 20px"}} onClick={createChat}>＋ New Chat</button>
          </div>
        )}
      </main>
    </div>
  );
}
