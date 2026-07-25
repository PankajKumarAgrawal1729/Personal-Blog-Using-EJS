import express from 'express';
import session from 'express-session';
import { readBlogs, readParticularBlog, writeBlog, updateBlogData, deleteBlogData } from './database/db.js';
import crypto from 'crypto';

const app = express();

app.set("view engine", 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: 'super_secret_cryptographic_key', // Used to sign the session ID cookie
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 60000 }
}));

function checkAdminAuth(req, res, next) {
    if (req.session && req.session.isAdminAuthenticated) {
        return next();
    }

    res.render('index', {
        title: "Admin Login Gate",
        pagePath: "pages/login"
    });
}

// ROUTE: Public Blog Page (Accessible by anyone)
app.get('/home', async (req, res) => {
    const blogs = await readBlogs();
    res.render('index', {
        title: "Personal Blog",
        pagePath: "pages/homePage",
        blogsData: blogs
    });
});

// ROUTE: Public Particular Blog Page (Accessible by anyone)
app.get('/article/:id', async (req, res) => {
    const blogId = req.params.id;
    const article = await readParticularBlog(blogId);

    if (!article) {
        return res.status(404).send('Article not found');
    }

    res.render('index', {
        title: article.title,
        pagePath: "pages/readArticle",
        article: article
    });
});

app.get('/admin', checkAdminAuth, async (req, res) => {
    const blogs = await readBlogs();
    
    res.render('index', {
        title: "Admin Dashboard",
        pagePath: "pages/adminPage",
        blogsData: blogs
    })
});

app.get('/new', checkAdminAuth, (req, res) => {
    let date = new Date();
    date = date.toDateString();
    res.render('index', {
        title: "Add New Blog",
        pagePath: "pages/newArticle",
        publishedDate: date
    })
});

app.post('/publish', checkAdminAuth, async (req, res) => {
    const { blogTitle, publishedDate, blogData } = req.body;
    const id = crypto.randomUUID();
    await writeBlog({ id, title: blogTitle, data: blogData, publishedDate })
    res.redirect('/admin');
});

app.post("/admin/login-auth", (req, res) => {
    const { username, password } = req.body;

    if (username === 'admin' && password === "Secret@1234") {
        req.session.isAdminAuthenticated = true;

        res.redirect('/admin');
    } else {
        req.session.destroy(() => res.redirect('/home'));
    }
});


app.post('/admin/logout', (req, res) => {
    req.session.destroy(() => {
        res.clearCookie('connect.sid');
        res.redirect('/home');
    });
});

app.get("/delete/:id", checkAdminAuth, async (req, res) => {
    const id = req.params.id;
    await deleteBlogData(id);
    res.redirect('/admin');
});

app.get("/edit/:id", checkAdminAuth, async (req, res) => {
    const blogId = req.params.id;
    const article = await readParticularBlog(blogId);

    if (!article) {
        return res.status(404).send('Article not found');
    }

    res.render('index', {
        title: "Add New Blog",
        pagePath: "pages/updateArticle",
        article: article
    });
});

app.post('/update/:id', checkAdminAuth, async (req, res) => {
    const id = req.params.id;
    const { blogTitle, publishedDate, blogData } = req.body;

    await updateBlogData(id, { id, title: blogTitle, data: blogData, publishedDate });
    res.redirect("/admin");
})

app.get('/', (req, res) => {
    res.redirect('/home');
});

app.listen(3000, () => console.log("Server started"));