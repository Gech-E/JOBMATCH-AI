'use client';
import { useState, useRef, useEffect } from 'react';
import { retrieveContext } from '@/lib/rag';
import { generateResponse } from '@/lib/generateResponse';
import styles from './ChatBot.module.css';

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, role: 'assistant', type: 'text', content: "Hi! 👋 I'm your AI career assistant. I can help you find jobs, improve your profile, or answer career questions. What would you like to explore?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  const quickReplies = [
    'Find top matches',
    'Improve my profile',
    'Skill gap analysis',
    'Career advice'
  ];

  // Auto-scroll to the latest message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (text) => {
    const msg = text || input;
    if (!msg.trim()) return;

    setMessages(prev => [...prev, { id: Date.now(), role: 'user', type: 'text', content: msg }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const context = retrieveContext(msg);
      const response = generateResponse(msg, context);

      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: 'assistant',
        type: response.type,
        content: response.content,
        jobs: response.jobs || null,
        insight: response.insight || null
      }]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  };

  /** Render a match score badge with color coding */
  const renderMatchBadge = (score) => {
    let tier = 'low';
    if (score >= 90) tier = 'high';
    else if (score >= 75) tier = 'mid';

    return (
      <span className={`${styles.matchBadge} ${styles[`match${tier.charAt(0).toUpperCase() + tier.slice(1)}`]}`}>
        {score}% match
      </span>
    );
  };

  /** Render inline job cards */
  const renderJobList = (jobsArr) => (
    <div className={styles.jobList}>
      {jobsArr.map(job => (
        <div key={job.id} className={styles.jobCard}>
          <div className={styles.jobCardHeader}>
            <span className={styles.jobLogo}>{job.companyLogo}</span>
            <div className={styles.jobCardInfo}>
              <span className={styles.jobTitle}>{job.title}</span>
              <span className={styles.jobCompany}>{job.company}</span>
            </div>
            {renderMatchBadge(job.matchScore)}
          </div>
          <div className={styles.jobCardMeta}>
            <span>💰 {job.salary}</span>
            <span>📍 {job.remote}</span>
          </div>
          {job.matchedSkills && job.matchedSkills.length > 0 && (
            <div className={styles.jobSkills}>
              {job.matchedSkills.slice(0, 4).map(skill => (
                <span key={skill} className={styles.skillTag}>{skill}</span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );

  /** Render insight cards */
  const renderInsight = (insight) => (
    <div className={styles.insightCard}>
      <div className={styles.insightHeader}>{insight.title}</div>
      {insight.sections.map((section, i) => (
        <div key={i} className={styles.insightSection}>
          <div className={styles.insightLabel}>{section.label}</div>
          <div className={styles.insightItems}>
            {section.items.map((item, j) => (
              <div key={j} className={styles.insightItem}
                dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}
              />
            ))}
          </div>
        </div>
      ))}
      {insight.recommendation && (
        <div className={styles.insightRecommendation}
          dangerouslySetInnerHTML={{ __html: insight.recommendation.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}
        />
      )}
    </div>
  );

  /** Render message content based on type */
  const renderMessageContent = (msg) => {
    return (
      <div className={styles.msgBubble} style={{ whiteSpace: 'pre-line' }}>
        <span dangerouslySetInnerHTML={{ __html: msg.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
        {msg.type === 'job_list' && msg.jobs && renderJobList(msg.jobs)}
        {msg.type === 'insight' && msg.insight && renderInsight(msg.insight)}
      </div>
    );
  };

  return (
    <>
      <button
        className={`${styles.fab} ${isOpen ? styles.fabOpen : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="AI Assistant"
      >
        <span className={styles.fabIcon}>{isOpen ? '✕' : '✦'}</span>
        {!isOpen && <span className={styles.fabPulse} />}
      </button>

      {isOpen && (
        <div className={styles.chat} role="dialog" aria-label="AI Chat Assistant">
          <div className={styles.chatHeader}>
            <div className={styles.chatHeaderInfo}>
              <span className={styles.chatAvatar}>✦</span>
              <div>
                <h3 className={styles.chatTitle}>AI Assistant</h3>
                <span className={styles.chatStatus}>● Online</span>
              </div>
            </div>
            <button className={styles.chatClose} onClick={() => setIsOpen(false)}>✕</button>
          </div>

          <div className={styles.chatMessages} ref={scrollRef}>
            {messages.map(msg => (
              <div key={msg.id} className={`${styles.message} ${styles[msg.role]}`}>
                {msg.role === 'assistant' && <span className={styles.msgAvatar}>✦</span>}
                {renderMessageContent(msg)}
              </div>
            ))}
            {isTyping && (
              <div className={`${styles.message} ${styles.assistant}`}>
                <span className={styles.msgAvatar}>✦</span>
                <div className={`${styles.msgBubble} ${styles.typing}`}>
                  <span /><span /><span />
                </div>
              </div>
            )}
          </div>

          {messages.length <= 1 && (
            <div className={styles.quickReplies}>
              {quickReplies.map(reply => (
                <button key={reply} className={styles.quickReply} onClick={() => handleSend(reply)}>
                  {reply}
                </button>
              ))}
            </div>
          )}

          <div className={styles.chatInput}>
            <input
              type="text"
              placeholder="Ask me anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className={styles.inputField}
            />
            <button className={styles.sendBtn} onClick={() => handleSend()} disabled={!input.trim()}>
              ↑
            </button>
          </div>
        </div>
      )}
    </>
  );
}
