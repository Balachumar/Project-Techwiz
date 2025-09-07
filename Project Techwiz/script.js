// script.js - Main JavaScript file for Tour Management System

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeSidebar();
    initializeUserInterface();
});

// Sidebar functionality
function initializeSidebar() {
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('mainContent');
    const overlay = document.getElementById('overlay');

    // Toggle sidebar
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
            mainContent.classList.toggle('shifted');
            
            // Show overlay on mobile
            if (window.innerWidth <= 768) {
                overlay.classList.toggle('active');
            }
        });
    }

    // Close sidebar when clicking overlay
    if (overlay) {
        overlay.addEventListener('click', function() {
            sidebar.classList.remove('active');
            mainContent.classList.remove('shifted');
            overlay.classList.remove('active');
        });
    }

    // Handle sidebar navigation
    const sidebarLinks = document.querySelectorAll('.sidebar-menu a');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active class from all links
            sidebarLinks.forEach(l => l.classList.remove('active'));
            // Add active class to current link
            this.classList.add('active');
            
            // Close sidebar on mobile after navigation
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
                mainContent.classList.remove('shifted');
                overlay.classList.remove('active');
            }
        });
    });
}

// Initialize user interface components
function initializeUserInterface() {
    // Initialize any page-specific functionality
    const currentPage = document.body.className;
    
    switch(currentPage) {
        case 'dashboard-page':
            initializeDashboard();
            break;
        case 'tours-page':
            initializeTours();
            break;
        case 'bookings-page':
            initializeBookings();
            break;
        case 'customers-page':
            initializeCustomers();
            break;
    }
}

// Dashboard specific functions
function initializeDashboard() {
    loadDashboardStats();
}

function loadDashboardStats() {
    // Simulate loading dashboard statistics
    const stats = {
        totalTours: 15,
        activeBookings: 89,
        totalCustomers: 234,
        monthlyRevenue: 45000
    };
    
    updateStatCards(stats);
}

function updateStatCards(stats) {
    const statElements = {
        totalTours: document.getElementById('totalTours'),
        activeBookings: document.getElementById('activeBookings'),
        totalCustomers: document.getElementById('totalCustomers'),
        monthlyRevenue: document.getElementById('monthlyRevenue')
    };
    
    for (const [key, element] of Object.entries(statElements)) {
        if (element) {
            if (key === 'monthlyRevenue') {
                element.textContent = '$' + stats[key].toLocaleString();
            } else {
                element.textContent = stats[key].toLocaleString();
            }
        }
    }
}

// Tours management functions
function initializeTours() {
    loadToursList();
    initializeAddTourForm();
}

function loadToursList() {
    const toursList = document.getElementById('toursList');
    if (!toursList) return;
    
    // Sample tour data
    const tours = [
        { id: 1, name: 'Paris City Tour', price: 299, duration: '3 days', bookings: 15 },
        { id: 2, name: 'Tokyo Adventure', price: 599, duration: '5 days', bookings: 8 },
        { id: 3, name: 'London Explorer', price: 399, duration: '4 days', bookings: 12 },
        { id: 4, name: 'Rome Historical', price: 349, duration: '3 days', bookings: 20 }
    ];
    
    toursList.innerHTML = tours.map(tour => `
        <div class="tour-item">
            <h4>${tour.name}</h4>
            <p>Duration: ${tour.duration}</p>
            <p>Price: <span class="tour-price">$${tour.price}</span></p>
            <p>Bookings: ${tour.bookings}</p>
            <div class="tour-actions">
                <button class="btn btn-primary" onclick="editTour(${tour.id})">Edit</button>
                <button class="btn btn-danger" onclick="deleteTour(${tour.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

function initializeAddTourForm() {
    const addTourForm = document.getElementById('addTourForm');
    if (addTourForm) {
        addTourForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addNewTour();
        });
    }
}

function addNewTour() {
    const formData = {
        name: document.getElementById('tourName').value,
        price: document.getElementById('tourPrice').value,
        duration: document.getElementById('tourDuration').value,
        description: document.getElementById('tourDescription').value
    };
    
    if (validateTourForm(formData)) {
        // Here you would typically send data to server
        console.log('Adding new tour:', formData);
        showMessage('Tour added successfully!', 'success');
        document.getElementById('addTourForm').reset();
        loadToursList(); // Refresh the list
    }
}

function validateTourForm(data) {
    if (!data.name.trim()) {
        showMessage('Tour name is required', 'error');
        return false;
    }
    if (!data.price || data.price <= 0) {
        showMessage('Valid price is required', 'error');
        return false;
    }
    if (!data.duration.trim()) {
        showMessage('Duration is required', 'error');
        return false;
    }
    return true;
}

function editTour(id) {
    // Implementation for editing tour
    console.log('Editing tour with ID:', id);
    showMessage('Edit functionality would open here', 'info');
}

function deleteTour(id) {
    if (confirm('Are you sure you want to delete this tour?')) {
        // Implementation for deleting tour
        console.log('Deleting tour with ID:', id);
        showMessage('Tour deleted successfully!', 'success');
        loadToursList(); // Refresh the list
    }
}

// Bookings management functions
function initializeBookings() {
    loadBookingsList();
}

function loadBookingsList() {
    const bookingsList = document.getElementById('bookingsList');
    if (!bookingsList) return;
    
    // Sample booking data
    const bookings = [
        { id: 1, customer: 'John Doe', tour: 'Paris City Tour', date: '2024-03-15', status: 'confirmed' },
        { id: 2, customer: 'Jane Smith', tour: 'Tokyo Adventure', date: '2024-03-20', status: 'pending' },
        { id: 3, customer: 'Bob Johnson', tour: 'London Explorer', date: '2024-03-25', status: 'cancelled' },
        { id: 4, customer: 'Alice Brown', tour: 'Rome Historical', date: '2024-03-30', status: 'confirmed' }
    ];
    
    const table = document.createElement('table');
    table.className = 'table';
    table.innerHTML = `
        <thead>
            <tr>
                <th>ID</th>
                <th>Customer</th>
                <th>Tour</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            ${bookings.map(booking => `
                <tr>
                    <td>${booking.id}</td>
                    <td>${booking.customer}</td>
                    <td>${booking.tour}</td>
                    <td>${booking.date}</td>
                    <td><span class="booking-status status-${booking.status}">${booking.status}</span></td>
                    <td>
                        <button class="btn btn-primary" onclick="viewBooking(${booking.id})">View</button>
                        <button class="btn btn-secondary" onclick="editBooking(${booking.id})">Edit</button>
                    </td>
                </tr>
            `).join('')}
        </tbody>
    `;
    
    bookingsList.innerHTML = '';
    bookingsList.appendChild(table);
}

function viewBooking(id) {
    console.log('Viewing booking with ID:', id);
    showMessage('Booking details would open here', 'info');
}

function editBooking(id) {
    console.log('Editing booking with ID:', id);
    showMessage('Edit booking form would open here', 'info');
}

// Customer management functions
function initializeCustomers() {
    loadCustomersList();
}

function loadCustomersList() {
    const customersList = document.getElementById('customersList');
    if (!customersList) return;
    
    // Sample customer data
    const customers = [
        { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+1234567890', totalBookings: 3 },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '+1234567891', totalBookings: 1 },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', phone: '+1234567892', totalBookings: 2 },
        { id: 4, name: 'Alice Brown', email: 'alice@example.com', phone: '+1234567893', totalBookings: 4 }
    ];
    
    const table = document.createElement('table');
    table.className = 'table';
    table.innerHTML = `
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Total Bookings</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            ${customers.map(customer => `
                <tr>
                    <td>${customer.id}</td>
                    <td>${customer.name}</td>
                    <td>${customer.email}</td>
                    <td>${customer.phone}</td>
                    <td>${customer.totalBookings}</td>
                    <td>
                        <button class="btn btn-primary" onclick="viewCustomer(${customer.id})">View</button>
                        <button class="btn btn-secondary" onclick="editCustomer(${customer.id})">Edit</button>
                    </td>
                </tr>
            `).join('')}
        </tbody>
    `;
    
    customersList.innerHTML = '';
    customersList.appendChild(table);
}

function viewCustomer(id) {
    console.log('Viewing customer with ID:', id);
    showMessage('Customer profile would open here', 'info');
}

function editCustomer(id) {
    console.log('Editing customer with ID:', id);
    showMessage('Edit customer form would open here', 'info');
}

// Utility functions
function showMessage(message, type = 'info') {
    // Create message element if it doesn't exist
    let messageContainer = document.getElementById('messageContainer');
    if (!messageContainer) {
        messageContainer = document.createElement('div');
        messageContainer.id = 'messageContainer';
        messageContainer.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            max-width: 300px;
        `;
        document.body.appendChild(messageContainer);
    }
    
    const messageElement = document.createElement('div');
    messageElement.className = `alert alert-${type}`;
    messageElement.style.cssText = `
        padding: 15px;
        margin-bottom: 10px;
        border-radius: 5px;
        box-shadow: 0 2px 5px rgba(0,0,0,0.2);
        animation: slideIn 0.3s ease;
    `;
    
    // Set colors based on type
    switch(type) {
        case 'success':
            messageElement.style.backgroundColor = '#d4edda';
            messageElement.style.color = '#155724';
            messageElement.style.borderLeft = '4px solid #28a745';
            break;
        case 'error':
            messageElement.style.backgroundColor = '#f8d7da';
            messageElement.style.color = '#721c24';
            messageElement.style.borderLeft = '4px solid #dc3545';
            break;
        case 'warning':
            messageElement.style.backgroundColor = '#fff3cd';
            messageElement.style.color = '#856404';
            messageElement.style.borderLeft = '4px solid #ffc107';
            break;
        default:
            messageElement.style.backgroundColor = '#d1ecf1';
            messageElement.style.color = '#0c5460';
            messageElement.style.borderLeft = '4px solid #17a2b8';
    }
    
    messageElement.textContent = message;
    messageContainer.appendChild(messageElement);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        if (messageElement.parentNode) {
            messageElement.parentNode.removeChild(messageElement);
        }
    }, 4000);
}

// Handle responsive sidebar
window.addEventListener('resize', function() {
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('mainContent');
    const overlay = document.getElementById('overlay');
    
    if (window.innerWidth > 768) {
        overlay.classList.remove('active');
    }
});

// Export functions for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeSidebar,
        showMessage,
        loadToursList,
        loadBookingsList,
        loadCustomersList
    };
}