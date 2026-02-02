// Mock Data
const PRODUCTS = [
    {
        id: 1,
        name: "Premium Mathematics Set",
        price: 450,
        oldPrice: 550,
        category: "Stationery",
        images: [
            "https://via.placeholder.com/300?text=Math+Set+Front",
            "https://via.placeholder.com/300?text=Math+Set+Inside",
            "https://via.placeholder.com/300?text=Math+Set+Angle",
            "https://via.placeholder.com/300?text=Math+Set+Box"
        ]
    },
    {
        id: 2,
        name: "A4 Exercise Book (Pack of 12)",
        price: 1200,
        oldPrice: 1500,
        category: "Stationery",
        images: [
            "https://via.placeholder.com/300?text=Books+Stack",
            "https://via.placeholder.com/300?text=Book+Cover",
            "https://via.placeholder.com/300?text=Book+Open",
            "https://via.placeholder.com/300?text=Book+Spine"
        ]
    },
    {
        id: 3,
        name: "Scientific Calculator FX-991",
        price: 2500,
        oldPrice: 3000,
        category: "Electronics",
        images: [
            "https://via.placeholder.com/300?text=Calc+Front",
            "https://via.placeholder.com/300?text=Calc+Keys",
            "https://via.placeholder.com/300?text=Calc+Case",
            "https://via.placeholder.com/300?text=Calc+Side"
        ]
    },
    {
        id: 4,
        name: "School Backpack (Waterproof)",
        price: 3500,
        oldPrice: 4200,
        category: "Accessories",
        images: [
            "https://via.placeholder.com/300?text=Bag+Front",
            "https://via.placeholder.com/300?text=Bag+Back",
            "https://via.placeholder.com/300?text=Bag+Inside",
            "https://via.placeholder.com/300?text=Bag+Side"
        ]
    },
    {
        id: 5,
        name: "Ballpoint Pens (Blue - Box)",
        price: 250,
        category: "Stationery",
        images: [
            "https://via.placeholder.com/300?text=Pens+Box",
            "https://via.placeholder.com/300?text=Pen+Single",
            "https://via.placeholder.com/300?text=Pen+Tip",
            "https://via.placeholder.com/300?text=Pen+Grip"
        ]
    },
    {
        id: 6,
        name: "Revision Past Papers (Class 8)",
        price: 500,
        category: "Books",
        images: [
            "https://via.placeholder.com/300?text=Papers+Cover",
            "https://via.placeholder.com/300?text=Sample+Page",
            "https://via.placeholder.com/300?text=Index",
            "https://via.placeholder.com/300?text=Back+Cover"
        ]
    },
    {
        id: 7,
        name: "Geometrical Set",
        price: 300,
        category: "Stationery",
        images: [
            "https://via.placeholder.com/300?text=Geo+Front",
            "https://via.placeholder.com/300?text=Geo+Tools",
            "https://via.placeholder.com/300?text=Geo+Open",
            "https://via.placeholder.com/300?text=Geo+Protractor"
        ]
    },
    {
        id: 8,
        name: "Water Bottle (1L)",
        price: 800,
        oldPrice: 1000,
        category: "Accessories",
        images: [
            "https://via.placeholder.com/300?text=Bottle+Blue",
            "https://via.placeholder.com/300?text=Bottle+Cap",
            "https://via.placeholder.com/300?text=Bottle+Open",
            "https://via.placeholder.com/300?text=Bottle+Strap"
        ]
    }
];

const STUDENTS = [
    { id: "SCH-001", name: "John Doe", school: "Nairobi Academy", balance: 1500, status: "Active" },
    { id: "SCH-002", name: "Jane Smith", school: "Mombasa Primary", balance: 3200, status: "Active" },
    { id: "SCH-003", name: "Michael Omondi", school: "Kisumu Day", balance: 50, status: "Suspended" }
];

const PARENTS = [
    { id: "PAR-001", name: "Mary Doe", children: ["SCH-001"], phone: "0712345678", status: "Active" },
    { id: "PAR-002", name: "James Smith", children: ["SCH-002"], phone: "0722334455", status: "Active" },
    { id: "PAR-003", name: "Sarah Omondi", children: ["SCH-003"], phone: "0733445566", status: "Active" }
];

const VENDORS = [
    { id: "VEN-001", name: "Text Book Centre", type: "Books", status: "Active" },
    { id: "VEN-002", name: "Uniform Distributors", type: "Clothing", status: "Pending" },
    { id: "VEN-003", name: "School Outfitters", type: "General", status: "Active" }
];

// Student Detail for Dashboard
const STUDENT_DETAILS = {
    'student1': {
        name: "John Doe",
        regNo: "SCH-2024-001",
        school: "Nairobi Academy",
        balance: 1500,
        orders: [
            { id: "ORD-001", date: "2024-01-15", status: "Delivered", total: 1200, items: ["A4 Exercise Book"] },
            { id: "ORD-002", date: "2024-02-01", status: "Processing", total: 450, items: ["Math Set"] }
        ],
        results: [
            { subject: "Math", score: 85, grade: "A" },
            { subject: "English", score: 78, grade: "B+" },
            { subject: "Science", score: 92, grade: "A" }
        ]
    }
};

const NOTIFICATIONS = [
    { id: 1, type: "school", title: "Term 2 Opening Date", message: "School reopens on 5th May.", date: "2024-04-20" },
    { id: 2, type: "emergency", title: "Heavy Rains Alert", message: "School bus will drop students early today due to weather.", date: "2024-04-25" },
    { id: 3, type: "meeting", title: "PTA Meeting", message: "Annual PTA meeting scheduled for next Friday.", date: "2024-04-28" }
];

// Initialize Storage
const currentProds = JSON.parse(localStorage.getItem('products') || '[]');
if (currentProds.length === 0 || !Array.isArray(currentProds[0].images)) {
    localStorage.setItem('products', JSON.stringify(PRODUCTS));
}
if (!localStorage.getItem('cart')) {
    localStorage.setItem('cart', JSON.stringify([]));
}
if (!localStorage.getItem('notifications')) {
    localStorage.setItem('notifications', JSON.stringify(NOTIFICATIONS));
}
if (!localStorage.getItem('balance')) {
    localStorage.setItem('balance', '2500');
}

// Persist Admin Lists if not exist (using simple arrays for demo)
if (!localStorage.getItem('admin_students')) localStorage.setItem('admin_students', JSON.stringify(STUDENTS));
if (!localStorage.getItem('admin_parents')) localStorage.setItem('admin_parents', JSON.stringify(PARENTS));
if (!localStorage.getItem('admin_vendors')) localStorage.setItem('admin_vendors', JSON.stringify(VENDORS));
