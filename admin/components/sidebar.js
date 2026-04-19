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

document.addEventListener('DOMContentLoaded', loadSidebar);