import { useState, useEffect, useRef, useCallback } from 'react';
import { Client } from '@gradio/client';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Send, Bot, User, ArrowLeft, Sparkles, RefreshCw, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const SUGGESTED_QUESTIONS = [
  'What AI projects has Abdullah built?',
  'What are Abdullah’s strongest technical skills?',
  'Tell me about his AI engineering experience.',
  'What backend frameworks does he work with?'
];

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Hi! What would you like to know about Abdullah’s projects, skills, or experience?'
    }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState('connecting');

  const scrollRef = useRef(null);
  const connectionRef = useRef(null);

  const getClient = useCallback(() => {
    if (!connectionRef.current) {
      connectionRef.current = Client.connect('abdullahtahir/My_Chatbot').catch((error) => {
        connectionRef.current = null;
        throw error;
      });
    }
    return connectionRef.current;
  }, []);

  // Connect to Hugging Face Space once
  useEffect(() => {
    let mounted = true;

    const connectToSpace = async () => {
      try {
        await getClient();
        if (mounted) {
          setConnectionStatus('ready');
        }
      } catch (error) {
        console.error('Failed to connect to Hugging Face Space:', error);
        if (mounted) {
          setConnectionStatus('error');
        }
      }
    };

    connectToSpace();

    return () => {
      mounted = false;
    };
  }, [getClient]);

  // Auto-scroll to latest message
  useEffect(() => {
    const conversation = scrollRef.current;
    if (conversation && messages.length > 1) {
      conversation.scrollTop = conversation.scrollHeight;
    }
  }, [messages, loading]);

  // Send message
  const sendMessage = async (messageText) => {
    const userMsg = (messageText || input).trim();

    if (!userMsg || loading) return;

    // Add user message to UI immediately
    setMessages((prev) => [
      ...prev,
      {
        role: 'user',
        text: userMsg
      }
    ]);

    setInput('');
    setLoading(true);

    try {
      const activeClient = await getClient();

      // Build history array in Gradio format: [[userMsg1, botMsg1], [userMsg2, botMsg2]]
      const history = [];
      let lastUserMsg = null;
      for (const msg of messages) {
        if (msg.role === 'user') {
          lastUserMsg = msg.text;
        } else if (lastUserMsg !== null) {
          if (msg.role === 'bot') history.push([lastUserMsg, msg.text]);
          lastUserMsg = null;
        }
      }

      // Call Hugging Face endpoint
      const result = await activeClient.predict(
        '/generate_answer',
        [
          userMsg,
          history
        ]
      );

      const answer = result?.data?.[0];
      if (typeof answer !== 'string' || !answer.trim()) {
        throw new Error('The assistant returned an empty or unreadable reply.');
      }
      setConnectionStatus('ready');

      // Add bot response
      setMessages((prev) => [
        ...prev,
        {
          role: 'bot',
          text: answer
        }
      ]);
    } catch (error) {
      console.error('Chatbot error:', error);
      connectionRef.current = null;
      setConnectionStatus('error');
      setInput(userMsg);
      setMessages((prev) => [
        ...prev,
        {
          role: 'error',
          text: 'The assistant couldn’t reply. Your question is still in the message box so you can send it again.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  return (
    <main id="main-content" tabIndex={-1} className="mx-auto flex h-dvh min-h-[26rem] max-w-4xl flex-col px-3 pb-3 pt-20 sm:px-6 sm:pb-6 sm:pt-24">
      
      {/* Top Header / Back Link & Status */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-content-secondary transition hover:text-content-primary"
        >
          <ArrowLeft size={14} />
          <span>Back to portfolio</span>
        </Link>

        {/* Honest Connection Status Indicator */}
        <div role="status" className="flex items-center gap-2 rounded-full border border-border-subtle bg-surface-1 px-3 py-1 text-xs">
          {connectionStatus === 'ready' && !loading && (
            <>
              <span className="h-1.5 w-1.5 rounded-full bg-secondary-emerald" />
              <span className="text-secondary-emerald font-medium">Ready</span>
            </>
          )}
          {loading && (
            <>
              <span className="h-1.5 w-1.5 rounded-full bg-accent motion-safe:animate-pulse" />
              <span className="text-accent-light font-medium">Generating reply…</span>
            </>
          )}
          {connectionStatus === 'connecting' && !loading && (
            <>
              <RefreshCw size={11} className="text-secondary-cyan motion-safe:animate-spin" />
              <span className="text-secondary-cyan">Connecting…</span>
            </>
          )}
          {connectionStatus === 'error' && !loading && (
            <>
              <AlertCircle size={12} className="text-amber-400" />
              <span className="text-amber-400">Service unavailable</span>
            </>
          )}
        </div>
      </div>

      {/* Main Chat Container */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface-1 shadow-elevation-high">
        
        {/* Chat Header Bar */}
        <div className="border-b border-border-subtle bg-surface-2/60 px-4 py-3.5 sm:px-5">
          <div className="flex items-center gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/15 text-accent-light">
              <Bot size={18} />
            </div>
            <div>
              <h1 className="font-display text-lg font-semibold text-content-primary">AI Portfolio Assistant</h1>
              <p className="text-sm text-content-muted">
                Ask about Abdullah’s work and experience.
              </p>
            </div>
          </div>
        </div>

        {/* Message Stream */}
        <div ref={scrollRef} className="tech-grid min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-3 sm:p-6">
          <div role="log" aria-label="Conversation" className="space-y-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-2 sm:gap-3 ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {/* Bot Icon */}
                {msg.role !== 'user' && (
                  <div aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-border-medium bg-surface-2 text-accent-light sm:size-8">
                    <Bot size={15} />
                  </div>
                )}

                {/* Message Bubble */}
                <div
                  className={`min-w-0 max-w-[85%] rounded-2xl p-3 text-sm leading-relaxed [overflow-wrap:anywhere] sm:max-w-[78%] sm:p-4 sm:text-base ${
                    msg.role === 'user'
                      ? 'bg-accent-hover text-white shadow-elevation-low'
                      : 'border border-border-subtle bg-surface-2/90 text-content-primary shadow-elevation-low'
                  }`}
                >
                  <span className="sr-only">{msg.role === 'user' ? 'You' : 'Assistant'} </span>
                  {msg.role === 'bot' ? (
                    <div>
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                          h1: ({ children }) => <h2 className="mb-2 mt-3 text-base font-bold text-white">{children}</h2>,
                          h2: ({ children }) => <h3 className="mb-2 mt-3 text-sm font-bold text-white">{children}</h3>,
                          h3: ({ children }) => <h4 className="mb-1 mt-2 text-sm font-semibold text-white">{children}</h4>,
                          pre: ({ children }) => <pre className="my-3 overflow-x-auto rounded-lg bg-bg-dark p-3">{children}</pre>,
                          table: ({ children }) => <div className="my-3 overflow-x-auto"><table className="w-full text-left text-sm [&_td]:border [&_td]:border-border-medium [&_td]:p-2 [&_th]:border [&_th]:border-border-medium [&_th]:p-2">{children}</table></div>,
                          p: ({ children }) => <p className="mb-2.5 last:mb-0 text-content-primary">{children}</p>,
                          ul: ({ children }) => <ul className="mb-2.5 ml-4 list-disc space-y-1">{children}</ul>,
                          ol: ({ children }) => <ol className="mb-2.5 ml-4 list-decimal space-y-1">{children}</ol>,
                          li: ({ children }) => <li className="pl-1 text-content-secondary">{children}</li>,
                          strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
                          a: ({ children, href }) => (
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-accent-light underline underline-offset-2 hover:text-white"
                            >
                              {children}
                            </a>
                          ),
                          code: ({ children }) => (
                            <code className="rounded bg-bg-dark border border-border-subtle px-1.5 py-0.5 font-mono text-xs text-accent-light">
                              {children}
                            </code>
                          )
                        }}
                      >
                        {msg.text}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  )}
                </div>

                {/* User Avatar */}
                {msg.role === 'user' && (
                  <div aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-border-medium bg-surface-2 text-content-primary sm:size-8">
                    <User size={15} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Thinking / Loading Animation */}
          {loading && (
            <div aria-hidden="true" className="flex gap-3 justify-start items-center">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-surface-2 border border-border-medium text-accent">
                <Bot size={15} />
              </div>
              <div className="rounded-2xl border border-border-subtle bg-surface-2/90 px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent delay-150" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent delay-300" />
                  <span className="ml-2 text-xs font-mono text-content-muted">Thinking...</span>
                </div>
              </div>
            </div>
          )}

          {/* Suggested Prompts when few messages */}
          {messages.length === 1 && !loading && (
            <div className="pt-4 border-t border-border-subtle">
              <p className="text-xs font-mono uppercase tracking-wider text-content-muted mb-2.5 flex items-center gap-1.5">
                <Sparkles size={12} className="text-accent" />
                <span>Suggested prompts</span>
              </p>
              <div className="flex flex-wrap gap-2">
                  {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="min-h-10 rounded-lg border border-border-medium bg-surface-2/80 px-3 py-2 text-left text-sm text-content-secondary transition hover:border-accent hover:bg-surface-elevated hover:text-content-primary"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Input Bar */}
        <div className="border-t border-border-subtle bg-surface-2/40 p-3 sm:p-4">
          <form onSubmit={handleFormSubmit} className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a question…"
              disabled={loading}
              aria-label="Your question"
              className="w-full rounded-xl border border-border-medium bg-surface-1 py-3.5 pl-4 pr-14 text-base text-content-primary placeholder-content-muted outline-none transition focus:border-accent focus:ring-1 focus:ring-accent disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="absolute right-1.5 flex size-10 items-center justify-center rounded-lg bg-accent-hover text-white transition hover:bg-accent-dark disabled:opacity-40 disabled:hover:bg-accent-hover"
            >
              <Send size={14} />
            </button>
          </form>
        </div>

      </div>
    </main>
  );
};

export default Chatbot;
