const express = require('express');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const multer = require('multer');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'alpha-secret-key-2024';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@alphastore.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

// Middleware
app.use(helmet({
    contentSecurityPolicy: false,
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static('public'));

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

// Data files paths
const USERS_FILE = path.join(dataDir, 'users.json');
const STATS_FILE = path.join(dataDir, 'stats.json');
const PRODUCTS_FILE = path.join(__dirname, 'data', 'products.js');

// Initialize default data files
function initDataFiles() {
    if (!fs.existsSync(USERS_FILE)) {
        const hashedPassword = bcrypt.hashSync(ADMIN_PASSWORD, 10);
        fs.writeFileSync(USERS_FILE, JSON.stringify([{
            id: 1,
            email: ADMIN_EMAIL,
            password: hashedPassword,
            name: 'المشرف العام',
            role: 'admin',
            isActive: true,
            createdAt: new Date().toISOString(),
            lastLogin: null
        }], null, 2));
    }
    
    if (!fs.existsSync(STATS_FILE)) {
        fs.writeFileSync(STATS_FILE, JSON.stringify({
            totalVisits: 0,
            uniqueVisitors: [],
            dailyStats: {},
            monthlyStats: {},
            productViews: {},
            lastUpdated: new Date().toISOString()
        }, null, 2));
    }
    
    // Initialize products file if not exists
    if (!fs.existsSync(PRODUCTS_FILE)) {
        fs.writeFileSync(PRODUCTS_FILE, 'module.exports = [];');
    }
}
initDataFiles();

// Helper functions
const readUsers = () => JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
const writeUsers = (data) => fs.writeFileSync(USERS_FILE, JSON.stringify(data, null, 2));
const readStats = () => JSON.parse(fs.readFileSync(STATS_FILE, 'utf8'));
const writeStats = (data) => fs.writeFileSync(STATS_FILE, JSON.stringify(data, null, 2));

// Helper function to get products safely
const getProducts = () => {
    try {
        delete require.cache[require.resolve('./data/products.js')];
        return require('./data/products.js');
    } catch (err) {
        return [];
    }
};

// JWT Middleware
const authenticateToken = (req, res, next) => {
    const token = req.cookies.token || req.headers['authorization']?.split(' ')[1];
    
    if (!token) {
        return res.redirect('/admin/login');
    }
    
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        res.clearCookie('token');
        return res.redirect('/admin/login');
    }
};

const requireAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'غير مصرح' });
    }
    next();
};

// File upload configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = path.join(__dirname, 'public/images/products');
        if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'product-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ 
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only image files allowed'));
        }
    }
});

// ========== ROUTES ==========

// Visitor tracking middleware
app.use((req, res, next) => {
    if (!req.path.startsWith('/admin') && !req.path.startsWith('/api')) {
        const stats = readStats();
        const today = new Date().toISOString().split('T')[0];
        const month = today.substring(0, 7);
        
        // Track total visits
        stats.totalVisits++;
        
        // Track daily stats
        if (!stats.dailyStats[today]) {
            stats.dailyStats[today] = 0;
        }
        stats.dailyStats[today]++;
        
        // Track monthly stats
        if (!stats.monthlyStats[month]) {
            stats.monthlyStats[month] = 0;
        }
        stats.monthlyStats[month]++;
        
        // Track unique visitors (simple IP-based)
        const visitorId = req.ip || req.connection.remoteAddress;
        if (!stats.uniqueVisitors.includes(visitorId)) {
            stats.uniqueVisitors.push(visitorId);
        }
        
        stats.lastUpdated = new Date().toISOString();
        writeStats(stats);
    }
    next();
});

// API Products - Show ALL products (fixed)
app.get('/api/products', (req, res) => {
    try {
        const products = getProducts();
        res.json(products);
    } catch (err) {
        console.error('Error loading products:', err);
        res.status(500).json({ message: 'Error loading products' });
    }
});

// API: All products for admin (including out of stock)
app.get('/api/admin/products', authenticateToken, requireAdmin, (req, res) => {
    try {
        const products = getProducts();
        res.json(products);
    } catch (err) {
        console.error('Error loading products:', err);
        res.status(500).json({ message: 'Error loading products' });
    }
});

app.get('/api/products/:id', (req, res) => {
    try {
        const products = getProducts();
        const product = products.find(p => p.id == req.params.id);
        if (product) {
            // Track product view
            const stats = readStats();
            if (!stats.productViews[product.id]) {
                stats.productViews[product.id] = 0;
            }
            stats.productViews[product.id]++;
            writeStats(stats);
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (err) {
        console.error('Error loading product:', err);
        res.status(500).json({ message: 'Error loading product' });
    }
});

// Admin Auth Routes
app.get('/admin/login', (req, res) => {
    res.render('admin/login', { error: null });
});

app.post('/admin/login', async (req, res) => {
    const { email, password } = req.body;
    const users = readUsers();
    const user = users.find(u => u.email === email && u.isActive);
    
    if (!user || !await bcrypt.compare(password, user.password)) {
        return res.render('admin/login', { error: 'بيانات الدخول غير صحيحة' });
    }
    
    // Update last login
    user.lastLogin = new Date().toISOString();
    writeUsers(users);
    
    const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role, name: user.name },
        JWT_SECRET,
        { expiresIn: '24h' }
    );
    
    res.cookie('token', token, { 
        httpOnly: true, 
        secure: process.env.NODE_ENV === 'production',
        maxAge: 24 * 60 * 60 * 1000 
    });
    
    res.redirect('/admin/dashboard');
});

app.get('/admin/logout', (req, res) => {
    res.clearCookie('token');
    res.redirect('/admin/login');
});

// Admin Dashboard
app.get('/admin/dashboard', authenticateToken, requireAdmin, (req, res) => {
    const stats = readStats();
    const users = readUsers();
    const products = getProducts();
    
    // Calculate stats
    const today = new Date().toISOString().split('T')[0];
    const month = today.substring(0, 7);
    
    res.render('admin/dashboard', {
        user: req.user,
        stats: {
            totalVisits: stats.totalVisits,
            uniqueVisitors: stats.uniqueVisitors.length,
            todayVisits: stats.dailyStats[today] || 0,
            monthVisits: stats.monthlyStats[month] || 0,
            totalProducts: products.length,
            totalUsers: users.filter(u => u.role === 'user').length,
            totalAdmins: users.filter(u => u.role === 'admin').length
        },
        recentStats: {
            daily: Object.entries(stats.dailyStats).slice(-7),
            monthly: Object.entries(stats.monthlyStats).slice(-6)
        }
    });
});

// Admin Products Management
app.get('/admin/products', authenticateToken, requireAdmin, (req, res) => {
    const products = getProducts();
    res.render('admin/products', { user: req.user, products });
});

// Add product with stock field
app.post('/admin/products', authenticateToken, requireAdmin, upload.single('image'), (req, res) => {
    try {
        const products = getProducts();
        
        const newProduct = {
            id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
            nameAr: req.body.nameAr,
            nameEn: req.body.nameEn,
            price: parseFloat(req.body.price) || 0,
            stock: parseInt(req.body.stock) || 0,
            isAvailable: req.body.isAvailable === 'on' || req.body.isAvailable === 'true' || true,
            image: req.file ? `images/products/${req.file.filename}` : 'images/product-default.jpg',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        products.push(newProduct);
        
        // Save to file
        const productsContent = `module.exports = ${JSON.stringify(products, null, 4)};`;
        fs.writeFileSync(PRODUCTS_FILE, productsContent);
        
        console.log('Product added successfully:', newProduct);
        res.redirect('/admin/products');
    } catch (err) {
        console.error('Error adding product:', err);
        res.status(500).send('Error adding product: ' + err.message);
    }
});

// Edit product with stock update
app.post('/admin/products/:id/edit', authenticateToken, requireAdmin, upload.single('image'), (req, res) => {
    try {
        const products = getProducts();
        const product = products.find(p => p.id == req.params.id);
        
        if (product) {
            product.nameAr = req.body.nameAr || product.nameAr;
            product.nameEn = req.body.nameEn || product.nameEn;
            product.price = parseFloat(req.body.price) || product.price;
            
            // Update stock
            if (req.body.stock !== undefined) {
                product.stock = parseInt(req.body.stock) || 0;
            }
            
            // Update availability
            if (req.body.isAvailable !== undefined) {
                product.isAvailable = req.body.isAvailable === 'on' || req.body.isAvailable === 'true';
            } else {
                product.isAvailable = (product.stock || 0) > 0;
            }
            
            product.updatedAt = new Date().toISOString();
            
            if (req.file) {
                product.image = `images/products/${req.file.filename}`;
            }
            
            const productsContent = `module.exports = ${JSON.stringify(products, null, 4)};`;
            fs.writeFileSync(PRODUCTS_FILE, productsContent);
            
            console.log('Product updated successfully:', product);
        }
        
        res.redirect('/admin/products');
    } catch (err) {
        console.error('Error updating product:', err);
        res.status(500).send('Error updating product: ' + err.message);
    }
});

app.post('/admin/products/:id/delete', authenticateToken, requireAdmin, (req, res) => {
    try {
        let products = getProducts();
        products = products.filter(p => p.id != req.params.id);
        
        const productsContent = `module.exports = ${JSON.stringify(products, null, 4)};`;
        fs.writeFileSync(PRODUCTS_FILE, productsContent);
        
        res.redirect('/admin/products');
    } catch (err) {
        console.error('Error deleting product:', err);
        res.status(500).send('Error deleting product: ' + err.message);
    }
});

// Admin Users Management
app.get('/admin/users', authenticateToken, requireAdmin, (req, res) => {
    const users = readUsers();
    res.render('admin/users', { user: req.user, users });
});

app.post('/admin/users', authenticateToken, requireAdmin, async (req, res) => {
    const users = readUsers();
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    
    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        email: req.body.email,
        password: hashedPassword,
        name: req.body.name,
        role: req.body.role || 'user',
        isActive: true,
        createdAt: new Date().toISOString(),
        lastLogin: null
    };
    
    users.push(newUser);
    writeUsers(users);
    res.redirect('/admin/users');
});

app.post('/admin/users/:id/toggle', authenticateToken, requireAdmin, (req, res) => {
    const users = readUsers();
    const user = users.find(u => u.id == req.params.id);
    if (user && user.id !== req.user.id) {
        user.isActive = !user.isActive;
        writeUsers(users);
    }
    res.redirect('/admin/users');
});

// Admin Stats
app.get('/admin/stats', authenticateToken, requireAdmin, (req, res) => {
    const stats = readStats();
    const products = getProducts();
    
    // Get top viewed products
    const topProducts = Object.entries(stats.productViews)
        .map(([id, views]) => {
            const product = products.find(p => p.id == id);
            return { 
                id, 
                views, 
                nameAr: product?.nameAr || 'Unknown',
                nameEn: product?.nameEn || 'Unknown'
            };
        })
        .sort((a, b) => b.views - a.views)
        .slice(0, 10);
    
    res.render('admin/stats', { 
        user: req.user, 
        stats,
        topProducts,
        productsCount: products.length
    });
});

// API: Stats for charts
app.get('/api/stats', authenticateToken, requireAdmin, (req, res) => {
    const stats = readStats();
    res.json({
        daily: stats.dailyStats,
        monthly: stats.monthlyStats,
        productViews: stats.productViews
    });
});

// Home route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handling
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

app.listen(PORT, () => {
    console.log(`🚀 Alpha Store running on http://localhost:${PORT}`);
    console.log(`👤 Admin Panel: http://localhost:${PORT}/admin/login`);
});

module.exports = app;