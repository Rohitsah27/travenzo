

// Function to check authentication status
function checkAuthStatus() {
    const sessionId = getCookie('sessionId');
    
    if (sessionId) {
        // Check if session is valid in Firebase
        firebase.database().ref('activeSessions/' + sessionId).once('value')
            .then((snapshot) => {
                if (snapshot.exists()) {
                    const sessionData = snapshot.val();
                    showUserInfo(sessionData.email);
                    
                    // Update last active timestamp
                    firebase.database().ref('activeSessions/' + sessionId).update({
                        lastActive: firebase.database.ServerValue.TIMESTAMP
                    });
                } else {
                    showGuestInfo();
                }
            })
            .catch((error) => {
                console.error('Error checking session:', error);
                showGuestInfo();
            });
    } else {
        showGuestInfo();
    }
}

// Function to display user information
function showUserInfo(email) {
    const userInfo = document.getElementById('userInfo');
    const guestInfo = document.getElementById('guestInfo');
    const userEmail = document.getElementById('userEmail');
    
    if (userInfo && guestInfo && userEmail) {
        userEmail.textContent = `Welcome ${email}`;
        userInfo.style.display = 'block';
        guestInfo.style.display = 'none';
        
        // Add logout functionality
        const logoutButton = document.getElementById('logoutButton');
        if (logoutButton) {
            logoutButton.addEventListener('click', handleLogout);
        }

        

      

const wishlistCountSpan = document.getElementById("wishlistcount");



    const data = firebase.database().ref("wishlist");
    
    data.on("value", (snapshot) => {
      let count = 0;
      snapshot.forEach((childSnapshot) => {
        const item = childSnapshot.val();
        if (item.userEmail === email) {
          count++;
        }
      });
      wishlistCountSpan.textContent = count;
    });
 


  
      

    }
}

// Function to display guest information
function showGuestInfo() {
    const userInfo = document.getElementById('userInfo');
    const guestInfo = document.getElementById('guestInfo');
    
    if (userInfo && guestInfo) {
        userInfo.style.display = 'none';
        guestInfo.style.display = 'block';
    }
}

// Function to handle logout
function handleLogout() {
    const sessionId = getCookie('sessionId');
    
    if (sessionId) {
        // Remove session from Firebase
        firebase.database().ref('activeSessions/' + sessionId).remove()
            .then(() => {
                // Remove cookie
                document.cookie = 'sessionId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
                
                // Redirect to login page or refresh
                window.location.href = 'index.html';
            })
            .catch((error) => {
                console.error('Error during logout:', error);
            });
    }
}

// Function to get cookie value
function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for(let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length);
    }
    return null;
}


 checkAuthStatus();



 
