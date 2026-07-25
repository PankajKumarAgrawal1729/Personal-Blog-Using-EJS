import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

// Replicating __dirname for module-based type compatibility
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, 'blogs.json');

async function writeBlogs(blogObject) {
    try {
        const jsonString = JSON.stringify(blogObject, null, 2);
        await fs.writeFile(filePath, jsonString, 'utf-8');
        console.log("file written Successfully");
    } catch (error) {
        console.error("Error writing file:", error);
    }
}

export async function writeBlog(blog) {
    try {
        let blogs = await readBlogs();
        
        blogs.push(blog);
        await writeBlogs(blogs);
    } catch (error) {
        console.error("Error writing blog Error:", error);
    }
}

export async function readBlogs() {
    try {
        let blogs = await fs.readFile(filePath, 'utf8');
        blogs = blogs.length === 0 ? [] : await JSON.parse(blogs);
        return blogs;
    } catch (error) {
        // If file doesn't exist yet, return an empty structure
        if (error.code === 'ENOENT') {
            return [];
        }
        console.error("Error reading file:", error);
    }
}
export async function readParticularBlog(blogId) {
    try {
        const blogs = await readBlogs(); 
        const blog = blogs.find(blog => blog.id === blogId);
        
        return blog;
        
    } catch (error) {
        console.error("Error Read blog:", error);
    }
}
export async function updateBlogData(blogId, updatedData) {
    try {
        let blogs = await readBlogs();
        
        blogs = blogs.map((blog) => {
            if(blog.id === blogId) {
                return {...blog, ...updatedData};
            }
            return blog;
        });

        await writeBlogs(blogs);
        console.log(`Blog ${blogId} updated successfully`);
    } catch (error) {
        console.error("Error updating file", error);
    }
}

export async function deleteBlogData(blogId) {
    try {
        let blogs = await readBlogs();
        
        blogs = blogs.filter(blog => blog.id !== blogId);

        await writeBlogs(blogs);
        console.log(`Blog ${blogId} deleted successfully`);
        return true;
    } catch (error) {
        console.error("Error deleted file", error);
    }
}