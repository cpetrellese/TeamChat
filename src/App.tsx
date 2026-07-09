import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import type { Id } from "../convex/_generated/dataModel";
import "./App.css";

const NAME_KEY = "teamchat.displayName";

function JoinScreen({ onJoin }: { onJoin: (name: string) => void }) {
  const [name, setName] = useState("");
  return (
    <div className="join">
      <div className="join-card">
        <div className="brand">
          <span className="brand-logo">💬</span>
          <h1>TeamChat</h1>
        </div>
        <p className="join-subtitle">Real-time team messaging</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const trimmed = name.trim();
            if (trimmed) onJoin(trimmed);
          }}
        >
          <label htmlFor="name">Choose a display name</label>
          <input
            id="name"
            autoFocus
            value={name}
            placeholder="e.g. Ada Lovelace"
            onChange={(e) => setName(e.target.value)}
          />
          <button type="submit" disabled={!name.trim()}>
            Join TeamChat
          </button>
        </form>
      </div>
    </div>
  );
}

function ChannelList({
  channels,
  activeId,
  onSelect,
  onCreate,
  displayName,
  onSignOut,
}: {
  channels: { _id: Id<"channels">; name: string }[];
  activeId: Id<"channels"> | null;
  onSelect: (id: Id<"channels">) => void;
  onCreate: (name: string) => void;
  displayName: string;
  onSignOut: () => void;
}) {
  const [newChannel, setNewChannel] = useState("");
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-logo">💬</span>
        TeamChat
      </div>
      <div className="sidebar-header">Channels</div>
      <ul className="channel-list">
        {channels.map((c) => (
          <li key={c._id}>
            <button
              className={c._id === activeId ? "channel active" : "channel"}
              onClick={() => onSelect(c._id)}
            >
              <span className="hash">#</span>
              {c.name}
            </button>
          </li>
        ))}
      </ul>
      <form
        className="new-channel"
        onSubmit={(e) => {
          e.preventDefault();
          const trimmed = newChannel.trim();
          if (trimmed) {
            onCreate(trimmed);
            setNewChannel("");
          }
        }}
      >
        <input
          value={newChannel}
          placeholder="new-channel"
          onChange={(e) => setNewChannel(e.target.value)}
        />
        <button type="submit" disabled={!newChannel.trim()}>
          +
        </button>
      </form>
      <div className="user-badge">
        <div className="user-badge-info">
          <span className="user-avatar">
            {displayName.charAt(0).toUpperCase()}
          </span>
          <span className="user-name" title={displayName}>
            {displayName}
          </span>
        </div>
        <button className="signout" onClick={onSignOut}>
          Sign out
        </button>
      </div>
    </aside>
  );
}

function formatTime(ts: number) {
  return new Date(ts).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function ChatView({
  channelId,
  channelName,
  displayName,
  onToggleSidebar,
}: {
  channelId: Id<"channels">;
  channelName: string;
  displayName: string;
  onToggleSidebar: () => void;
}) {
  const messages = useQuery(api.messages.list, { channelId });
  const send = useMutation(api.messages.send);
  const [draft, setDraft] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <section className="chat">
      <header className="chat-header">
        <button
          className="menu-btn"
          onClick={onToggleSidebar}
          aria-label="Toggle channels"
        >
          ☰
        </button>
        <span className="hash">#</span>
        {channelName}
      </header>
      <div className="messages">
        {messages === undefined ? (
          <div className="loading">Loading messages…</div>
        ) : messages.length === 0 ? (
          <div className="empty">No messages yet. Say hello! 👋</div>
        ) : (
          messages.map((m) => (
            <div className="message" key={m._id}>
              <div className="avatar">{m.author.charAt(0).toUpperCase()}</div>
              <div className="message-body">
                <div className="message-meta">
                  <span className="message-author">{m.author}</span>
                  <span className="message-time">{formatTime(m.createdAt)}</span>
                </div>
                <div className="message-text">{m.body}</div>
              </div>
            </div>
          ))
        )}
        <div ref={bottomRef} />
      </div>
      <form
        className="composer"
        onSubmit={async (e) => {
          e.preventDefault();
          const body = draft.trim();
          if (!body) return;
          setDraft("");
          await send({ channelId, author: displayName, body });
        }}
      >
        <input
          value={draft}
          placeholder={`Message #${channelName}`}
          onChange={(e) => setDraft(e.target.value)}
        />
        <button type="submit" disabled={!draft.trim()}>
          Send
        </button>
      </form>
    </section>
  );
}

export default function App() {
  const [displayName, setDisplayName] = useState<string | null>(() =>
    localStorage.getItem(NAME_KEY),
  );
  const channels = useQuery(api.channels.list);
  const ensureDefaults = useMutation(api.channels.ensureDefaults);
  const createChannel = useMutation(api.channels.create);
  const [activeId, setActiveId] = useState<Id<"channels"> | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (channels !== undefined && channels.length === 0) {
      void ensureDefaults();
    }
  }, [channels, ensureDefaults]);

  useEffect(() => {
    const first = channels?.[0];
    if (first && activeId === null) {
      setActiveId(first._id);
    }
  }, [channels, activeId]);

  const activeChannel = useMemo(
    () => channels?.find((c) => c._id === activeId) ?? null,
    [channels, activeId],
  );

  if (!displayName) {
    return (
      <JoinScreen
        onJoin={(name) => {
          localStorage.setItem(NAME_KEY, name);
          setDisplayName(name);
        }}
      />
    );
  }

  const signOut = () => {
    localStorage.removeItem(NAME_KEY);
    setDisplayName(null);
  };

  return (
    <div className={sidebarOpen ? "app sidebar-open" : "app"}>
      <ChannelList
        channels={channels ?? []}
        activeId={activeId}
        onSelect={(id) => {
          setActiveId(id);
          setSidebarOpen(false);
        }}
        onCreate={async (name) => {
          const id = await createChannel({ name });
          setActiveId(id);
          setSidebarOpen(false);
        }}
        displayName={displayName}
        onSignOut={signOut}
      />
      <div
        className="backdrop"
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />
      <main className="main">
        {activeChannel ? (
          <ChatView
            channelId={activeChannel._id}
            channelName={activeChannel.name}
            displayName={displayName}
            onToggleSidebar={() => setSidebarOpen((open) => !open)}
          />
        ) : (
          <div className="loading">Loading channels…</div>
        )}
      </main>
    </div>
  );
}
