// Initialize Firebase (if not already initialized)
if (!firebase.apps.length) {
    const firebaseConfig = {
        apiKey: "AIzaSyA77UnI7njc3Lyg2P2XUjMjYpCJEGQ0BgQ",
        authDomain: "travenzo.firebaseapp.com",
        databaseURL: "https://travenzo-default-rtdb.firebaseio.com/",
        projectId: "travenzo",
        storageBucket: "travenzo.appspot.com",
        messagingSenderId: "284571894827",
        appId: "1:284571894827:web:25457cc673c3659a97566e",
        measurementId: "G-JERJBMZ40P"
    };
    firebase.initializeApp(firebaseConfig);
}

// Session Management
const authCheck = {
    // Check if user is authenticated
    checkAuth: async function() {
        const sessionId = this.getCookie('sessionId');
        if (!sessionId) return false;
        
        try {
            const snapshot = await firebase.database().ref('activeSessions/' + sessionId).once('value');
            return snapshot.exists();
        } catch (error) {
            console.error("Auth check failed:", error);
            return false;
        }
    },

    // Get current session data
    getSessionData: async function() {
        const sessionId = this.getCookie('sessionId');
        if (!sessionId) return null;
        
        try {
            const snapshot = await firebase.database().ref('activeSessions/' + sessionId).once('value');
            return snapshot.val();
        } catch (error) {
            console.error("Failed to get session:", error);
            return null;
        }
    },

    // Cookie helper
    getCookie: function(name) {
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) return parts.pop().split(';').shift();
    },

    // Delete cookie
    deleteCookie: function(name) {
        document.cookie = `${name}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;`;
    },

    // Logout function
    logout: async function() {
        const sessionId = this.getCookie('sessionId');
        if (sessionId) {
            try {
                await firebase.database().ref('activeSessions/' + sessionId).remove();
            } catch (error) {
                console.error("Logout error:", error);
            }
        }
        this.deleteCookie('sessionId');
        window.location.href = 'login.html';
    }
};

// Protect all admin pages
document.addEventListener('DOMContentLoaded', async function() {
    // Skip auth check for login page
    if (window.location.pathname.endsWith('login.html')) {
        const sessionId = authCheck.getCookie('sessionId');
        if (sessionId) {
            const isAuthenticated = await authCheck.checkAuth();
            if (isAuthenticated) {
                window.location.href = 'dashboard.html';
            }
        }
        return;
    }

    // For all other pages (dashboard.html, blog.html, etc.), require auth
    const isAuthenticated = await authCheck.checkAuth();
    if (!isAuthenticated) {
        window.location.href = 'login.html';
        return;
    }

    // Display username if element exists
    const usernameElements = document.querySelectorAll('.username-display');
    if (usernameElements.length > 0) {
        const sessionData = await authCheck.getSessionData();
        usernameElements.forEach(el => {
            el.textContent = sessionData?.username || 'Admin';
        });
    }

    // Attach logout handlers to all logout buttons
    const logoutButtons = document.querySelectorAll('.logout-btn, #sidebarLogoutBtn, #mobileLogoutBtn');
    logoutButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            authCheck.logout();
        });
    });
});