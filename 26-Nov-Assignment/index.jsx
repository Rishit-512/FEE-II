import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState('');

  const theme = {
    bg: darkMode ? '#0a192f' : '#f8fafc',         
    text: darkMode ? '#e6f1ff' : '#0f172a',
    border: darkMode ? '#233554' : '#93c5fd',
    sidebarBg: darkMode ? '#112240' : '#1e3a8a',  
    barBg: '#0f294a',                             
  };

  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      margin: 0,
      fontFamily: 'Arial, sans-serif',
      backgroundColor: theme.bg,
      color: theme.text,
      transition: 'all 0.2s ease',
    },
    navbar: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: theme.barBg,
      padding: '10px 24px',
      color: '#ffffff',
    },
    searchInput: {
      padding: '8px 14px',
      borderRadius: '4px',
      border: 'none',
      outline: 'none',
      width: '220px',
      backgroundColor: '#dbeafe',
      color: '#0f172a',
      fontSize: '14px',
    },
    navLinks: {
      display: 'flex',
      gap: '24px',
    },
    link: {
      color: '#ffffff',
      textDecoration: 'none',
      fontSize: '14px',
      cursor: 'pointer',
    },
    navButtons: {
      display: 'flex',
      gap: '10px',
    },
    btn: {
      padding: '6px 14px',
      borderRadius: '4px',
      border: 'none',
      cursor: 'pointer',
      fontSize: '13px',
      fontWeight: 'bold',
    },
    darkBtn: {
      backgroundColor: darkMode ? '#38bdf8' : '#1d4ed8',
      color: darkMode ? '#0a192f' : '#ffffff',
    },
    logoutBtn: {
      backgroundColor: 'transparent',
      color: '#ffffff',
      border: '1px solid rgba(255,255,255,0.4)',
    },
    bodyWrapper: {
      display: 'flex',
      flex: 1,
      overflow: 'hidden',
    },
    leftSidebar: {
      width: '50px',
      backgroundColor: theme.sidebarBg,
      display: 'flex',
      justifyContent: 'center',
      paddingTop: '15px',
      color: '#ffffff',
    },
    mainContent: {
      flex: 1,
      padding: '45px 25px 25px 25px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
    },
    topRow: {
      display: 'flex',
      gap: '16px',
      flex: 1,
    },
    box: {
      border: `1.5px solid ${theme.border}`,
      borderRadius: '8px',
      padding: '16px',
      fontSize: '16px',
      fontWeight: '500',
    },
    rightSidebar: {
      width: '120px',
      backgroundColor: theme.sidebarBg,
      padding: '16px',
      color: '#ffffff',
      fontSize: '14px',
    },
    footer: {
      backgroundColor: theme.barBg,
      color: '#ffffff',
      textAlign: 'center',
      padding: '12px',
      fontSize: '14px',
    },
  };

  return (
    <div style={styles.container}>
      <header style={styles.navbar}>
        <input
          type="text"
          placeholder="search query"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.searchInput}
        />

        <nav style={styles.navLinks}>
          <a href="#link1" style={styles.link}>Link1</a>
          <a href="#link2" style={styles.link}>Link2</a>
          <a href="#link3" style={styles.link}>Link3</a>
        </nav>

        <div style={styles.navButtons}>
          <button
            style={{ ...styles.btn, ...styles.darkBtn }}
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? 'Light' : 'Dark'}
          </button>
          <button
            style={{ ...styles.btn, ...styles.logoutBtn }}
            onClick={() => alert('Logged out!')}
          >
            Logout
          </button>
        </div>
      </header>

      <div style={styles.bodyWrapper}>
        <aside style={styles.leftSidebar}>
          <span style={{ cursor: 'pointer' }}>⌄</span>
        </aside>

        <main style={styles.mainContent}>
          <div style={styles.topRow}>
            <div style={{ ...styles.box, flex: 2 }}>Div1</div>
            <div style={{ ...styles.box, flex: 1 }}>Div2</div>
            <div style={{ ...styles.box, flex: 1 }}>Div3</div>
          </div>

          <div style={{ ...styles.box, flex: 1 }}>Div4</div>
        </main>

        <aside style={styles.rightSidebar}>
          Article
        </aside>
      </div>

      <footer style={styles.footer}>
        Footer
      </footer>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);