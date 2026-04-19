function loadSidebar() {
    fetch('components/sidebar.html')
        .then(response => {
            if (!response.ok) throw new Error('Failed to load sidebar');
            return response.text();
        })
        .then(data => {
            document.body.insertAdjacentHTML('afterbegin', data);
            
            // Initialize sidebar toggle functionality
            const openSidebar = document.getElementById('openSidebar');
            const closeSidebar = document.getElementById('closeSidebar');
            const mobileSidebar = document.getElementById('mobileSidebar');
            const sidebarBackdrop = document.getElementById('sidebarBackdrop');

            if (openSidebar && closeSidebar && mobileSidebar && sidebarBackdrop) {
                openSidebar.addEventListener('click', () => {
                    mobileSidebar.classList.remove('-translate-x-full');
                    sidebarBackdrop.classList.remove('hidden');
                    document.body.style.overflow = 'hidden';
                });

                closeSidebar.addEventListener('click', () => {
                    mobileSidebar.classList.add('-translate-x-full');
                    sidebarBackdrop.classList.add('hidden');
                    document.body.style.overflow = '';
                });

                sidebarBackdrop.addEventListener('click', () => {
                    mobileSidebar.classList.add('-translate-x-full');
                    sidebarBackdrop.classList.add('hidden');
                    document.body.style.overflow = '';
                });
            }
            
            // Highlight current page in sidebar
            const currentPage = window.location.pathname.split('/').pop();
            const navLinks = document.querySelectorAll('.sidebar a');
            
            navLinks.forEach(link => {
                const linkPage = link.getAttribute('href').split('/').pop();
                if (linkPage === currentPage) {
                    link.classList.add('bg-primary-50', 'text-primary-600');
                    link.classList.remove('text-gray-600', 'hover:bg-gray-100');
                }
            });

            // Add logout functionality
            const logout = () => {
                // Remove session from Firebase
                const sessionId = getCookie('sessionId');
                if (sessionId) {
                    firebase.database().ref('activeSessions/' + sessionId).remove()
                        .then(() => {
                            // Delete cookie
                            document.cookie = 'sessionId=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
                            // Redirect to login
                            window.location.href = 'login.html';
                        })
                        .catch(error => {
                            console.error('Logout error:', error);
                            // Still redirect even if Firebase fails
                            window.location.href = 'index.html';
                        });
                } else {
                    window.location.href = 'index.html';
                }
            };

            // Attach to both logout buttons
            const desktopLogoutBtn = document.getElementById('sidebarLogoutBtn');
            const mobileLogoutBtn = document.getElementById('mobileLogoutBtn');
            
            if (desktopLogoutBtn) {
                desktopLogoutBtn.addEventListener('click', logout);
            }
            
            if (mobileLogoutBtn) {
                mobileLogoutBtn.addEventListener('click', logout);
            }
        })
        .catch(error => {
            console.error('Error loading sidebar:', error);
            // Fallback: Insert basic navigation if needed
            const fallbackNav = `
                <div class="fixed top-0 left-0 w-16 h-full bg-gray-800 z-10">
                    <div class="p-2 text-white">Menu</div>
                </div>
            `;
            document.body.insertAdjacentHTML('afterbegin', fallbackNav);
        });
}

// Helper function to get cookies
function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for(let i=0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length);
    }
    return null;
}

// Make sure to include this after initializing Firebase
document.addEventListener('DOMContentLoaded', loadSidebar);