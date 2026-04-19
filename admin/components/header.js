function loadHeader() {
    fetch('components/header.html')
        .then(response => {
            if (!response.ok) throw new Error('Failed to load header');
            return response.text();
        })
        .then(data => {
            const mainContent = document.querySelector('.flex-1');
            if (mainContent) {
                mainContent.insertAdjacentHTML('afterbegin', data);
                
                // Set dynamic page title
                const currentPage = window.location.pathname.split('/').pop();
                const pageTitle = document.getElementById('pageTitle');
                const titles = {
                    'dashboard.html': 'Dashboard',
                    'tripcategory.html': 'Trip category',
                    'trips.html': 'Trips Management',
                    'volunteer.html': 'volunteer',
                    'blog.html': 'Blogs',
                };
                
                if (pageTitle) {
                    pageTitle.textContent = titles[currentPage] || 'Dashboard';
                }
            }
        })
        .catch(error => {
            console.error('Error loading header:', error);
            // Fallback: Insert basic header if needed
            const fallbackHeader = `
                <header class="bg-white shadow-sm flex-shrink-0 p-4">
                    <h1 class="text-xl font-semibold">Admin Dashboard</h1>
                </header>
            `;
            document.querySelector('.flex-1')?.insertAdjacentHTML('afterbegin', fallbackHeader);
        });
}

document.addEventListener('DOMContentLoaded', loadHeader);