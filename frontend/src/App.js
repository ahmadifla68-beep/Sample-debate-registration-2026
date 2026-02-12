import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [form, setForm] = useState({ name: '', email: '', department: '', year: '' });
  const [message, setMessage] = useState('');
  const [participants, setParticipants] = useState([]);
  const [view, setView] = useState('register');
  const [count, setCount] = useState(0);

  // 1. Fetch current participant count when the page loads
  useEffect(() => {
    const fetchCount = async () => {
      try {
        const res = await axios.get('http://localhost:5000/participants');
        setParticipants(res.data);
        setCount(res.data.length);
      } catch (err) {
        console.error("Connection error to backend");
      }
    };
    fetchCount();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // 2. Handle Registration
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("⌛ Syncing your data...");
    try {
      await axios.post('http://localhost:5000/register', form);
      setMessage("Success! Welcome to the arena. 🏆");
      setCount(prev => prev + 1); // Live update the visual counter
      setForm({ name: '', email: '', department: '', year: '' });
    } catch (err) {
      setMessage(err.response?.data?.error || "Registration failed.");
    }
  };

  // 3. SECURE Admin Access
  const showAdminList = async () => {
    const secret = prompt("🔐 Enter Admin Password to access data:");
    
    if (secret === "DEBATE2026") {
      try {
        const res = await axios.get('http://localhost:5000/participants');
        setParticipants(res.data);
        setView('admin');
      } catch (err) {
        alert("Database connection failed. Is your backend running?");
      }
    } else if (secret !== null) {
      alert("❌ Incorrect Password. Access Denied.");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.blobContainer}>
        <motion.div animate={{ x: [0, 100, 0], y: [0, 50, 0] }} transition={{ duration: 10, repeat: Infinity }} style={styles.blob1} />
        <motion.div animate={{ x: [0, -80, 0], y: [0, -100, 0] }} transition={{ duration: 12, repeat: Infinity }} style={styles.blob2} />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        style={styles.mainContainer}
      >
        <div style={styles.leftBranding}>
          <div style={styles.glassOverlay}>
            <motion.h1 initial={{ y: -20 }} animate={{ y: 0 }} style={styles.logo}>
              GREAT<span style={{color: '#60a5fa'}}>DEBATE</span>
            </motion.h1>
            <h2 style={styles.tagline}>Where Logic <br/> Meets Passion.</h2>
            <div style={styles.eventInfo}>
              <p>🗓️ Feb 20, 2026</p>
              <p>📍 Grand Hall</p>
            </div>
          </div>
        </div>

        <div style={styles.rightContent}>
          <AnimatePresence mode="wait">
            {view === 'register' ? (
              <motion.div 
                key="reg" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                style={styles.formContent}
              >
                <motion.div 
                  initial={{ opacity: 0, y: -10 }} 
                  animate={{ opacity: 1, y: 0 }}
                  style={styles.seatBadge}
                >
                  <span style={styles.pulseDot}></span>
                  {150 - count} Spots Remaining
                </motion.div>

                <h3 style={styles.header}>Join the Competition</h3>
                <p style={styles.subHeader}>Final registration phase is now live.</p>
                
                <form onSubmit={handleSubmit} style={styles.formStack}>
                  <input style={styles.modernInput} name="name" placeholder="Full Name" onChange={handleChange} value={form.name} required />
                  <input style={styles.modernInput} name="email" placeholder="College Email" onChange={handleChange} value={form.email} required />
                  <div style={styles.inputRow}>
                    <input style={styles.modernInput} name="department" placeholder="Dept." onChange={handleChange} value={form.department} required />
                    <input style={styles.modernInput} name="year" placeholder="Year" onChange={handleChange} value={form.year} required />
                  </div>
                  <motion.button 
                    whileHover={{ scale: 1.03, boxShadow: "0px 0px 20px rgba(96, 165, 250, 0.4)" }}
                    whileTap={{ scale: 0.98 }}
                    style={styles.submitBtn}
                  >
                    Claim My Spot
                  </motion.button>
                </form>

                {message && <p style={{...styles.status, color: message.includes('Success') ? '#4ade80' : '#fb7185'}}>{message}</p>}
                
                <button onClick={showAdminList} style={styles.ghostBtn}>Admin Portal</button>
              </motion.div>
            ) : (
              <motion.div key="adm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={styles.formContent}>
                <h3 style={styles.header}>Registered Minds</h3>
                <div style={styles.scrollBox}>
                  {participants.map((p, i) => (
                    <div key={i} style={styles.userRow}>
                      <span>{p.name}</span>
                      <small style={{opacity: 0.6}}>{p.department}</small>
                    </div>
                  ))}
                </div>
                <button onClick={() => setView('register')} style={styles.backBtn}>Return to Home</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

const styles = {
  page: { height: '100vh', width: '100vw', backgroundColor: '#0f172a', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', fontFamily: "'Inter', sans-serif" },
  blobContainer: { position: 'absolute', width: '100%', height: '100%', zIndex: 0 },
  blob1: { position: 'absolute', top: '10%', left: '20%', width: '300px', height: '300px', background: 'linear-gradient(to right, #3b82f6, #8b5cf6)', borderRadius: '50%', filter: 'blur(80px)', opacity: 0.4 },
  blob2: { position: 'absolute', bottom: '10%', right: '20%', width: '350px', height: '350px', background: 'linear-gradient(to right, #ec4899, #8b5cf6)', borderRadius: '50%', filter: 'blur(80px)', opacity: 0.3 },
  mainContainer: { zIndex: 1, width: '90%', maxWidth: '950px', height: '600px', display: 'flex', backgroundColor: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(20px)', borderRadius: '30px', border: '1px solid rgba(255, 255, 255, 0.1)', overflow: 'hidden' },
  leftBranding: { flex: 1, backgroundImage: 'url("https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1000")', backgroundSize: 'cover' },
  glassOverlay: { height: '100%', backgroundColor: 'rgba(15, 23, 42, 0.7)', padding: '50px', color: 'white', display: 'flex', flexDirection: 'column' },
  logo: { fontSize: '1.5rem', fontWeight: 900, letterSpacing: '2px' },
  tagline: { fontSize: '3rem', fontWeight: 800, marginTop: '100px', lineHeight: 1.1 },
  eventInfo: { marginTop: 'auto', display: 'flex', gap: '20px', fontSize: '0.9rem', opacity: 0.8 },
  rightContent: { flex: 1.2, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  formContent: { width: '85%' },
  header: { color: 'white', fontSize: '2.2rem', margin: 0, fontWeight: 800 },
  subHeader: { color: '#94a3b8', margin: '8px 0 25px 0', fontSize: '0.95rem' },
  seatBadge: { display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'rgba(59, 130, 246, 0.1)', color: '#60a5fa', padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600, width: 'fit-content', marginBottom: '15px', border: '1px solid rgba(96, 165, 250, 0.2)' },
  pulseDot: { height: '8px', width: '8px', backgroundColor: '#60a5fa', borderRadius: '50%', display: 'inline-block', boxShadow: '0 0 8px #60a5fa' },
  formStack: { display: 'flex', flexDirection: 'column', gap: '15px' },
  modernInput: { backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '15px', color: 'white', outline: 'none', transition: 'border 0.3s' },
  inputRow: { display: 'flex', gap: '10px' },
  submitBtn: { padding: '16px', borderRadius: '12px', border: 'none', background: 'linear-gradient(to right, #3b82f6, #2563eb)', color: 'white', fontWeight: 'bold', cursor: 'pointer', fontSize: '1rem' },
  ghostBtn: { background: 'none', border: 'none', color: '#64748b', marginTop: '20px', cursor: 'pointer', width: '100%', fontSize: '0.85rem' },
  status: { textAlign: 'center', marginTop: '15px', fontSize: '0.9rem', fontWeight: 500 },
  scrollBox: { maxHeight: '300px', overflowY: 'auto', margin: '20px 0' },
  userRow: { padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', color: 'white' },
  backBtn: { width: '100%', padding: '12px', borderRadius: '12px', background: '#334155', color: 'white', border: 'none', cursor: 'pointer' }
};

export default App;