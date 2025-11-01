/* eslint-env node */
/* global process */
import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())

// Mock database - In a real app, this would be a database
const portfolioData = {
  profile: {
    name: 'John Doe',
    title: 'Full Stack Developer & UI/UX Designer',
    bio: "I create beautiful, functional, and user-centered digital experiences that bring ideas to life.",
    about: "I'm a passionate developer with over 5 years of experience creating digital solutions. I love turning complex problems into simple, beautiful designs.",
    interests: "When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or enjoying outdoor activities.",
    quickFacts: [
      '🎓 Computer Science Graduate',
      '💼 5+ Years Experience',
      '🌍 Remote Work Enthusiast',
      '🚀 Always Learning'
    ]
  },
  skills: [
    'React', 'JavaScript', 'Node.js', 'Python',
    'Tailwind CSS', 'TypeScript', 'MongoDB', 'AWS',
    'Git', 'Docker', 'Figma', 'Adobe XD'
  ],
  projects: [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with React, Node.js, and Stripe integration.',
      tech: ['React', 'Node.js', 'MongoDB']
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Collaborative task management tool with real-time updates and team features.',
      tech: ['React', 'Firebase', 'Tailwind']
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'Beautiful weather app with location-based forecasts and interactive maps.',
      tech: ['JavaScript', 'OpenWeather API', 'Chart.js']
    }
  ],
  socialLinks: {
    linkedin: '#',
    github: '#',
    twitter: '#'
  }
}

// GET Routes

// Root info route
app.get('/', (req, res) => {
  res.type('application/json').send({
    message: 'Portfolio API is running',
    health: '/api/health',
    endpoints: {
      portfolio: '/api/portfolio',
      profile: '/api/portfolio/profile',
      skills: '/api/portfolio/skills',
      projects: '/api/portfolio/projects',
      projectById: '/api/portfolio/projects/:id',
      social: '/api/portfolio/social',
      preferences: '/api/preferences'
    }
  })
})

// Get all portfolio data
app.get('/api/portfolio', (req, res) => {
  res.json(portfolioData)
})

// Get profile information
app.get('/api/portfolio/profile', (req, res) => {
  res.json(portfolioData.profile)
})

// Get skills list
app.get('/api/portfolio/skills', (req, res) => {
  res.json(portfolioData.skills)
})

// Get all projects
app.get('/api/portfolio/projects', (req, res) => {
  res.json(portfolioData.projects)
})

// Get a specific project by ID
app.get('/api/portfolio/projects/:id', (req, res) => {
  const projectId = parseInt(req.params.id)
  const project = portfolioData.projects.find(p => p.id === projectId)
  
  if (!project) {
    return res.status(404).json({ error: 'Project not found' })
  }
  
  res.json(project)
})

// Get social links
app.get('/api/portfolio/social', (req, res) => {
  res.json(portfolioData.socialLinks)
})

// Get preferences (placeholder for future use)
app.get('/api/preferences', (req, res) => {
  res.json({
    theme: 'light',
    language: 'en',
    colorScheme: 'blue'
  })
})

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' })
})

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})

