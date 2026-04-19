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
                    'tripcategory.html': 'Travel categories Management',
                    'trips.html': 'Travel Packages Management',
                    'blog.html': 'Blogs Management',
                    'hotel.html': 'Hotel Management',
                    'volunteer.html': 'Volunteer Management',
                    'influencer.html': 'Influencer Management',
                    'Booking.html': 'Booking Management',
                    'gallery.html': 'Gallery Management',
                    'recipe.html': 'Recipe Management',
                    'youtube.html': 'Youtube Videos Management',
                    'hotels.html': 'Hotels Management',
                    'flight.html': 'Flights Management',
                    'setting.html': 'Admin Management',
                    'coupon.html': 'Coupon Management',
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