"use client";

import { useEffect, useState } from "react";

export default function Page() {
  const [word, setWord] = useState("");
  const [list, setList] = useState([]);
  const [index, setIndex] = useState(0);
  const [showMeaning, setShowMeaning] = useState(false);
  const [loading, setLoading] = useState(false);
  const [reviewed, setReviewed] = useState(new Set());
  const [showStats, setShowStats] = useState(false);
  const [wordInfo, setWordInfo] = useState(null);

  // load local
  useEffect(() => {
    const saved = localStorage.getItem("vocab");
    if (saved) setList(JSON.parse(saved));
  }, []);

  // save local
  useEffect(() => {
    localStorage.setItem("vocab", JSON.stringify(list));
  }, [list]);

  // Fetch word info when current word changes
  useEffect(() => {
    if (list.length > 0) {
      const fetchWordInfo = async () => {
        try {
          const res = await fetch(`/api/get-word-info?word=${list[index].word}`);
          if (res.ok) {
            const data = await res.json();
            setWordInfo(data);
          }
        } catch (error) {
          console.log("Could not fetch word info");
        }
      };
      fetchWordInfo();
    }
  }, [index, list]);

  // keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === "Enter") {
        if (list.length === 0) {
          addWord();
        } else {
          if (e.ctrlKey || e.metaKey) {
            addWord();
          }
        }
      } else if (e.key === "ArrowRight") {
        setShowMeaning(false);
        setIndex((index + 1) % list.length);
      } else if (e.key === "ArrowLeft") {
        setShowMeaning(false);
        setIndex((index - 1 + list.length) % list.length);
      } else if (e.key === " ") {
        e.preventDefault();
        setShowMeaning(!showMeaning);
      }
    };

    if (list.length > 0) {
      window.addEventListener("keydown", handleKeyPress);
      return () => window.removeEventListener("keydown", handleKeyPress);
    }
  }, [index, showMeaning, list.length]);

  const deleteWord = (idx) => {
    setList(list.filter((_, i) => i !== idx));
    if (index >= list.length - 1 && index > 0) {
      setIndex(index - 1);
    }
    setShowMeaning(false);
  };

  const clearAll = () => {
    if (confirm("Bạn có chắc chắn muốn xóa tất cả từ?")) {
      setList([]);
      setIndex(0);
      setShowMeaning(false);
      setReviewed(new Set());
    }
  };

  const shuffleWords = () => {
    const shuffled = [...list].sort(() => Math.random() - 0.5);
    setList(shuffled);
    setIndex(0);
    setShowMeaning(false);
  };

  const markAsReviewed = () => {
    const newReviewed = new Set(reviewed);
    newReviewed.add(current.word);
    setReviewed(newReviewed);
  };

  // Random English words pool
  const randomWords = [
    "serendipity", "ephemeral", "eloquent", "meticulous", "pragmatic",
    "tenacious", "vivacious", "gregarious", "nonchalant", "juxtapose",
    "paradigm", "esoteric", "ubiquitous", "idiomatic", "lucrative",
    "oscillate", "ameliorate", "cacophony", "proficient", "pensive",
    "benevolent", "sanguine", "perspicacious", "hermetic", "obfuscate",
    "impeccable", "insidious", "pellucid", "recalcitrant", "sagacious"
  ];

  const addRandomWord = async () => {
    setLoading(true);
    const randomWord = randomWords[Math.floor(Math.random() * randomWords.length)];
    
    try {
      const res = await fetch("/api/generate-vocab", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ word: randomWord }),
      });

      const data = await res.json();
      const meaning = data.meaning || data[0]?.generated_text || "No meaning found";

      setList([
        ...list,
        {
          word: randomWord,
          meaning,
          createdAt: Date.now(),
        },
      ]);
    } catch (error) {
      console.error("Error adding random word:", error);
      alert("Unable to fetch meaning for the word");
    } finally {
      setLoading(false);
    }
  };

  const speak = (text) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    speechSynthesis.speak(u);
  };

  const addWord = async () => {
    if (!word) return;
    setLoading(true);

    try {
      const res = await fetch("/api/generate-vocab", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ word }),
      });

      const data = await res.json();
      
      // Handle both old and new response formats
      const meaning = data.meaning || data[0]?.generated_text || "No meaning found";

      setList([
        ...list,
        {
          word,
          meaning,
          createdAt: Date.now(),
        },
      ]);

      setWord("");
    } catch (error) {
      alert("Error adding word: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (list.length === 0) {
    return (
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>🎓 Mini Quizlet AI</h1>
          <p style={styles.subtitle}>Học từ vựng tiếng Anh bằng AI</p>
        </div>
        <div style={styles.card}>
          <input
            style={styles.input}
            placeholder='Nhập từ tiếng Anh (vd: beautiful)'
            value={word}
            onChange={(e) => setWord(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addWord()}
            autoFocus
          />
          <button
            onClick={addWord}
            disabled={loading}
            style={{ ...styles.button, opacity: loading ? 0.6 : 1 }}
          >
            {loading ? "⏳ AI đang tạo..." : "✨ Thêm từ bằng AI"}
          </button>
          <p style={styles.hint}>Hoặc bấm Enter</p>
          
          <div style={styles.divider}>━━━━━━━━━━━━━━</div>
          
          <button
            onClick={addRandomWord}
            disabled={loading}
            style={{ ...styles.button, ...styles.randomBtn, opacity: loading ? 0.6 : 1 }}
          >
            {loading ? "⏳ Tạo từ random..." : "🎲 Thêm từ Random"}
          </button>
          <p style={styles.hint}>Tự động chọn từ khó và tạo định nghĩa</p>
        </div>
      </div>
    );
  }

  const current = list[index];
  const reviewedCount = reviewed.size;
  const reviewedPercentage = Math.round((reviewedCount / list.length) * 100);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>🎓 Mini Quizlet AI</h1>
        <div style={styles.headerStats}>
          <span style={styles.stat}>📚 {list.length} từ</span>
          <span style={styles.stat}>✅ {reviewedCount} đã học</span>
          <span style={styles.progressBar}>
            <div
              style={{
                ...styles.progressFill,
                width: `${reviewedPercentage}%`,
              }}
            ></div>
          </span>
        </div>
      </div>

      <div style={styles.card}>
        <div style={styles.wordSection}>
          <div style={styles.wordNumber}>
            Từ {index + 1} / {list.length}
          </div>
          <h1 style={styles.wordTitle}>{current.word}</h1>
          {reviewed.has(current.word) && (
            <span style={styles.badge}>✅ Đã học</span>
          )}
          <div style={styles.controls}>
            <button onClick={() => speak(current.word)} style={styles.button}>
              🔊
            </button>
          </div>
        </div>

        {showMeaning && (
          <div style={styles.meaningSection}>
            {/* Pronunciation Section */}
            {wordInfo?.phonetics && wordInfo.phonetics.length > 0 && (
              <div style={styles.pronunciationSection}>
                <div style={styles.pronunciationHeader}>
                  <span style={styles.label}>📢 Cách phát âm:</span>
                  {wordInfo.phonetics[0]?.audio && (
                    <button
                      onClick={() => {
                        const audio = new Audio(wordInfo.phonetics[0].audio);
                        audio.play();
                      }}
                      style={styles.audioBtn}
                      title="Click để nghe"
                    >
                      🔊 Nghe
                    </button>
                  )}
                </div>
                <div style={styles.phoneticText}>
                  {wordInfo.phonetics[0]?.text || wordInfo.phonetic}
                </div>
              </div>
            )}

            {/* Definitions Section */}
            {wordInfo?.meanings && wordInfo.meanings.length > 0 ? (
              <div style={styles.definitionsSection}>
                <div style={styles.label}>📝 Định nghĩa:</div>
                {wordInfo.meanings.slice(0, 2).map((meaning, idx) => (
                  <div key={idx} style={styles.meaningBlock}>
                    <div style={styles.partOfSpeech}>{meaning.partOfSpeech}</div>
                    {meaning.definitions?.slice(0, 2).map((def, i) => (
                      <div key={i} style={styles.definition}>
                        <span style={styles.defNumber}>{i + 1}.</span>
                        <span>{def.definition}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ) : null}

            {/* AI Generated Meaning */}
            <div style={styles.aiMeaningSection}>
              <div style={styles.label}>🤖 AI Định nghĩa:</div>
              <pre style={styles.meaning}>{current.meaning}</pre>
            </div>

            {/* Examples */}
            {wordInfo?.examples && wordInfo.examples.length > 0 && (
              <div style={styles.examplesSection}>
                <div style={styles.label}>💡 Ví dụ:</div>
                {wordInfo.examples.slice(0, 2).map((example, idx) => (
                  <div key={idx} style={styles.example}>
                    <span style={styles.exampleIcon}>→</span>
                    <span>{example}</span>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={markAsReviewed}
              style={{ ...styles.button, ...styles.reviewBtn }}
            >
              ✅ Đã ghi nhớ
            </button>
          </div>
        )}

        <p style={styles.hint}>
          {showMeaning ? "Nhấn Space để ẩn" : "Nhấn Space để hiện nghĩa"}
        </p>
      </div>

      <div style={styles.actions}>
        <button
          onClick={() => setShowMeaning(!showMeaning)}
          style={{
            ...styles.button,
            ...(showMeaning ? styles.buttonActive : {}),
          }}
        >
          {showMeaning ? "📖 Ẩn" : "👁️ Hiện"}
        </button>

        <button
          onClick={() => {
            setShowMeaning(false);
            setIndex((index - 1 + list.length) % list.length);
          }}
          style={styles.button}
          title='Bấm ← để quay lại'
        >
          ←
        </button>

        <button
          onClick={() => {
            setShowMeaning(false);
            setIndex((index + 1) % list.length);
          }}
          style={styles.button}
          title='Bấm → để tiếp tục'
        >
          →
        </button>

        <button
          onClick={() => deleteWord(index)}
          style={{ ...styles.button, ...styles.deleteBtn }}
          title='Xóa từ này'
        >
          🗑️
        </button>
      </div>

      <div style={styles.secondaryActions}>
        <button
          onClick={shuffleWords}
          style={styles.button}
          title='Xáo trộn danh sách'
        >
          🔀 Xáo trộn
        </button>
        <button
          onClick={() => setShowStats(!showStats)}
          style={styles.button}
          title='Xem thống kê'
        >
          📊 Thống kê
        </button>
      </div>

      <div style={styles.inputSection}>
        <input
          style={styles.input}
          placeholder='Thêm từ mới (Ctrl+Enter)'
          value={word}
          onChange={(e) => setWord(e.target.value)}
          onKeyPress={(e) => e.ctrlKey && e.key === "Enter" && addWord()}
        />
        <button
          onClick={addWord}
          disabled={loading}
          style={{
            ...styles.button,
            ...styles.smallBtn,
            opacity: loading ? 0.6 : 1,
          }}
          title='Hoặc bấm Ctrl+Enter'
        >
          {loading ? "⏳" : "➕"}
        </button>
        <button
          onClick={addRandomWord}
          disabled={loading}
          style={{
            ...styles.button,
            ...styles.smallBtn,
            ...styles.randomBtnSmall,
            opacity: loading ? 0.6 : 1,
          }}
          title='Thêm từ random'
        >
          {loading ? "⏳" : "🎲"}
        </button>
      </div>

      <div style={styles.footer}>
        <button
          onClick={clearAll}
          style={{ ...styles.button, ...styles.dangerBtn }}
        >
          🔄 Xóa tất cả
        </button>

        {showStats && (
          <div style={styles.statsPanel}>
            <h3 style={styles.statsTitle}>📊 Thống kê học tập</h3>
            <div style={styles.statItem}>
              <span>Tổng từ vựng:</span>
              <strong>{list.length}</strong>
            </div>
            <div style={styles.statItem}>
              <span>Đã ghi nhớ:</span>
              <strong>{reviewedCount}</strong>
            </div>
            <div style={styles.statItem}>
              <span>Tỷ lệ hoàn thành:</span>
              <strong>{reviewedPercentage}%</strong>
            </div>
            <div style={styles.statItem}>
              <span>Còn lại:</span>
              <strong>{list.length - reviewedCount}</strong>
            </div>
          </div>
        )}

        <p style={styles.hint}>
          {list.length} từ đã lưu • ← → để chuyển trang • Space để ẩn/hiện
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 700,
    margin: "0 auto",
    padding: "20px",
    minHeight: "100vh",
    fontFamily: "system-ui, -apple-system, sans-serif",
    background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
  },
  header: {
    textAlign: "center",
    marginBottom: 30,
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "25px",
    borderRadius: 16,
    boxShadow: "0 8px 32px rgba(102, 126, 234, 0.3)",
    color: "white",
  },
  headerStats: {
    display: "flex",
    gap: 15,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 15,
    flexWrap: "wrap",
  },
  stat: {
    fontSize: 14,
    fontWeight: "600",
    background: "rgba(255,255,255,0.2)",
    padding: "6px 12px",
    borderRadius: 6,
    backdropFilter: "blur(10px)",
  },
  progressBar: {
    width: 120,
    height: 6,
    background: "rgba(255,255,255,0.2)",
    borderRadius: 3,
    overflow: "hidden",
    flex: "0 0 auto",
  },
  progressFill: {
    height: "100%",
    background: "#4ade80",
    transition: "width 0.3s ease",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    margin: "0 0 10px 0",
    color: "white",
    textShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  subtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
    margin: "0",
  },
  card: {
    padding: 28,
    border: "none",
    borderRadius: 16,
    marginBottom: 20,
    backgroundColor: "#fff",
    boxShadow: "0 12px 24px rgba(0,0,0,0.08)",
    animation: "slideUp 0.4s ease-out",
  },
  wordSection: {
    marginBottom: 20,
    position: "relative",
  },
  wordNumber: {
    fontSize: 12,
    color: "#9ca3af",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  wordTitle: {
    fontSize: 56,
    fontWeight: "bold",
    margin: "0 0 15px 0",
    color: "#1f2937",
    wordBreak: "break-word",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },
  badge: {
    display: "inline-block",
    fontSize: 12,
    fontWeight: "600",
    color: "#059669",
    background: "#d1fae5",
    padding: "4px 10px",
    borderRadius: 6,
    marginBottom: 10,
  },
  controls: {
    display: "flex",
    gap: 10,
    marginTop: 15,
  },
  meaningSection: {
    padding: 18,
    backgroundColor: "#f0f9ff",
    borderRadius: 12,
    marginBottom: 15,
    border: "2px solid #bfdbfe",
    animation: "slideIn 0.3s ease-out",
    maxHeight: "600px",
    overflowY: "auto",
  },
  pronunciationSection: {
    marginBottom: 15,
    padding: 12,
    backgroundColor: "#fff7ed",
    borderRadius: 8,
    border: "1px solid #fed7aa",
  },
  pronunciationHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  phoneticText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#d97706",
    fontStyle: "italic",
  },
  audioBtn: {
    padding: "6px 12px",
    backgroundColor: "#f59e0b",
    color: "white",
    border: "none",
    borderRadius: 6,
    fontSize: 12,
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  definitionsSection: {
    marginBottom: 15,
  },
  meaningBlock: {
    marginBottom: 12,
    paddingBottom: 12,
    borderBottom: "1px solid #dbeafe",
  },
  partOfSpeech: {
    fontSize: 13,
    fontStyle: "italic",
    color: "#3b82f6",
    fontWeight: "600",
    marginBottom: 6,
  },
  definition: {
    fontSize: 13,
    lineHeight: 1.6,
    color: "#1f2937",
    marginBottom: 6,
    display: "flex",
    gap: 8,
  },
  defNumber: {
    color: "#9ca3af",
    fontWeight: "600",
    minWidth: "20px",
  },
  aiMeaningSection: {
    marginBottom: 15,
    padding: 12,
    backgroundColor: "#e0e7ff",
    borderRadius: 8,
    border: "1px solid #c7d2fe",
  },
  examplesSection: {
    marginBottom: 15,
    paddingBottom: 12,
    borderTop: "1px solid #dbeafe",
    paddingTop: 12,
  },
  example: {
    fontSize: 13,
    lineHeight: 1.6,
    color: "#374151",
    marginBottom: 8,
    paddingLeft: 12,
    borderLeft: "3px solid #10b981",
    display: "flex",
    gap: 8,
  },
  exampleIcon: {
    color: "#10b981",
    fontWeight: "bold",
    minWidth: "20px",
  },
  label: {
    fontSize: 12,
    fontWeight: "700",
    color: "#1f2937",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 8,
    display: "block",
  },
  meaning: {
    margin: "0",
    fontSize: 13,
    lineHeight: 1.6,
    textAlign: "left",
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
    color: "#1e40af",
    fontWeight: "500",
  },
  hint: {
    fontSize: 12,
    color: "#9ca3af",
    margin: 0,
    fontStyle: "italic",
  },
  actions: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr 1fr",
    gap: 10,
    marginBottom: 15,
  },
  secondaryActions: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 10,
    marginBottom: 15,
  },
  inputSection: {
    display: "flex",
    gap: 10,
    marginBottom: 15,
  },
  input: {
    flex: 1,
    padding: "12px 16px",
    border: "2px solid #e5e7eb",
    borderRadius: 10,
    fontSize: 14,
    fontFamily: "inherit",
    outline: "none",
    boxSizing: "border-box",
    transition: "all 0.2s ease",
  },
  button: {
    padding: "11px 14px",
    backgroundColor: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: 10,
    fontSize: 13,
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
    whiteSpace: "nowrap",
    boxShadow: "0 4px 6px rgba(59, 130, 246, 0.2)",
  },
  buttonActive: {
    backgroundColor: "#8b5cf6",
    boxShadow: "0 4px 6px rgba(139, 92, 246, 0.3)",
  },
  smallBtn: {
    flex: 0,
    padding: "11px 12px",
  },
  deleteBtn: {
    backgroundColor: "#ef4444",
    boxShadow: "0 4px 6px rgba(239, 68, 68, 0.2)",
  },
  dangerBtn: {
    backgroundColor: "#f97316",
    boxShadow: "0 4px 6px rgba(249, 115, 22, 0.2)",
    width: "100%",
    marginBottom: 15,
  },
  reviewBtn: {
    backgroundColor: "#10b981",
    boxShadow: "0 4px 6px rgba(16, 185, 129, 0.2)",
    width: "100%",
    marginTop: 10,
  },
  randomBtn: {
    backgroundColor: "#8b5cf6",
    boxShadow: "0 4px 6px rgba(139, 92, 246, 0.2)",
    width: "100%",
    marginTop: 10,
  },
  randomBtnSmall: {
    backgroundColor: "#8b5cf6",
    boxShadow: "0 4px 6px rgba(139, 92, 246, 0.2)",
  },
  divider: {
    textAlign: "center",
    color: "#d1d5db",
    margin: "15px 0",
    fontSize: 12,
  },
  footer: {
    textAlign: "center",
    paddingTop: 15,
    borderTop: "2px solid #e5e7eb",
  },
  statsPanel: {
    marginTop: 15,
    padding: 15,
    backgroundColor: "#f3f4f6",
    borderRadius: 10,
    border: "2px solid #e5e7eb",
  },
  statsTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#1f2937",
    margin: "0 0 12px 0",
  },
  statItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "8px 0",
    fontSize: 13,
    color: "#374151",
    borderBottom: "1px solid #d1d5db",
  },
};

// Add animation styles
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    @keyframes slideUp {
      from { 
        opacity: 0; 
        transform: translateY(20px); 
      }
      to { 
        opacity: 1; 
        transform: translateY(0); 
      }
    }
    @keyframes slideIn {
      from { 
        opacity: 0; 
        transform: translateY(-10px); 
      }
      to { 
        opacity: 1; 
        transform: translateY(0); 
      }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    button:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 16px rgba(0,0,0,0.2) !important;
    }
    button:active {
      transform: translateY(0);
    }
    button:disabled {
      cursor: not-allowed;
      opacity: 0.6 !important;
    }
    input:focus {
      border-color: #3b82f6 !important;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1) !important;
    }
  `;
  document.head.appendChild(style);
}
