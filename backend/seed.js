import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Project from './models/Project.js';

dotenv.config();

const projects = [
    {
        title: "E-commerce Platform",
        description: "A full-stack e-commerce solution with React, Node.js, and MongoDB. Features include user authentication, product search, shopping cart, and Stripe payment integration.",
        technologies: ["React", "Node.js", "Express", "MongoDB", "Redux"],
        githubLink: "https://github.com",
        liveLink: "https://example.com",
        imageUrl: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80"
    },
    {
        title: "Task Management Dashboard",
        description: "A productivity app with drag-and-drop kanban boards, real-time collaboration via WebSockets, and comprehensive analytics.",
        technologies: ["Vue.js", "Firebase", "Tailwind CSS", "Socket.io"],
        githubLink: "https://github.com",
        liveLink: "https://example.com",
        imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80"
    },
    {
        title: "AI Image Generator",
        description: "A web interface for a custom-trained Stable Diffusion model, allowing users to generate high-quality images from text prompts.",
        technologies: ["Python", "Flask", "React", "PyTorch"],
        githubLink: "https://github.com",
        liveLink: "https://example.com",
        imageUrl: "https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=800&q=80"
    }
];

const seedData = async () => {
    try {
        await connectDB();
        await Project.deleteMany();
        await Project.insertMany(projects);
        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

seedData();
