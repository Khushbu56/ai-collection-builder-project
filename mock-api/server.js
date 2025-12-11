import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())

// Template database
const TEMPLATES = {
  wedding: {
    id: 'wedding',
    title: 'Wedding Gift',
    description: 'Collect donations for a wedding gift',
    category: 'wedding',
    suggestedAmounts: [25, 50, 100, 200],
  },
  'baby-shower': {
    id: 'baby-shower',
    title: 'Baby Shower Gift',
    description: 'Collect donations for a baby shower gift',
    category: 'baby-shower',
    suggestedAmounts: [15, 25, 50, 100],
  },
  retirement: {
    id: 'retirement',
    title: 'Retirement Party',
    description: 'Collect donations for a retirement gift',
    category: 'retirement',
    suggestedAmounts: [25, 50, 75, 150],
  },
  'staff-giving': {
    id: 'staff-giving',
    title: 'Staff Giving',
    description: 'Collect donations for staff gifts',
    category: 'staff-giving',
    suggestedAmounts: [10, 20, 50, 100],
  },
}

// Feedback messages
const FEEDBACK: Record<string, string> = {
  wedding: "Here's a wedding gift collection for you",
  'baby-shower': "Group gift collection for a baby shower",
  retirement: "Retirement party gift collection",
  'staff-giving': "Staff giving collection",
  default: "Here are some templates for your collection",
}

// Simulate AI API call
app.post('/api/ai/generate-collection', async (req, res) => {
  const { userPrompt } = req.body

  // Simulate latency
  await new Promise((resolve) => setTimeout(resolve, 1500))

  // Error simulation
  if (userPrompt.toLowerCase().includes('error')) {
    return res.status(500).json({ error: 'Failed to generate collection' })
  }

  // Determine template based on prompt
  let category = 'wedding' // default
  let templates = [TEMPLATES.wedding]

  const prompt = userPrompt.toLowerCase()
  if (prompt.includes('baby') || prompt.includes('shower')) {
    category = 'baby-shower'
    templates = [TEMPLATES['baby-shower']]
  } else if (prompt.includes('retirement') || prompt.includes('retire')) {
    category = 'retirement'
    templates = [TEMPLATES.retirement]
  } else if (prompt.includes('staff') || prompt.includes('colleague')) {
    category = 'staff-giving'
    templates = [TEMPLATES['staff-giving']]
  }

  // If suggestion chip was clicked, map directly
  if (userPrompt === 'Wedding' || userPrompt === 'Christmas') {
    templates = [TEMPLATES.wedding]
  } else if (userPrompt === 'Baby Shower') {
    templates = [TEMPLATES['baby-shower']]
  } else if (userPrompt === 'Retirement') {
    templates = [TEMPLATES.retirement]
  } else if (userPrompt === 'Staff Giving') {
    templates = [TEMPLATES['staff-giving']]
  }

  const feedback = FEEDBACK[category] || FEEDBACK.default

  res.json({
    templates: templates.map((t) => ({
      ...t,
      image: null, // Images would be served separately
    })),
    feedback,
    generatedAt: new Date().toISOString(),
  })
})

// Authentication endpoint
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body

  console.log('Login attempt:', { email, password })

  // Simulate latency
  await new Promise((resolve) => setTimeout(resolve, 800))

  // Simple validation - in production, use proper authentication
  if (email === 'test@example.com' && password === 'password123') {
    console.log('User authenticated: test@example.com')
    return res.json({
      id: '1',
      email: 'test@example.com',
      name: 'Molly',
    })
  }

  // Demo users
  const demoUsers = {
    'demo@example.com': { password: 'demo123', name: 'Demo User' },
    'user@example.com': { password: 'user123', name: 'User' },
  }

  if (demoUsers[email] && demoUsers[email].password === password) {
    console.log(`User authenticated: ${email}`)
    return res.json({
      id: Math.random().toString(36).substr(2, 9),
      email,
      name: demoUsers[email].name,
    })
  }

  console.log('Authentication failed for:', email)
  res.status(401).json({ error: 'Invalid credentials' })
})

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.listen(PORT, () => {
  console.log(`Mock API server running on http://localhost:${PORT}`)
})
