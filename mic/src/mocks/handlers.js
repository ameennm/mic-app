import { http, HttpResponse } from 'msw'

// Mock Data
const users = [
  {
    id: 'user-admin-123',
    email: 'admin@test.com',
    role: 'admin',
    full_name: 'Admin User',
    phone: '1234567890'
  },
  {
    id: 'user-teacher-123',
    email: 'teacher@test.com',
    role: 'teacher',
    full_name: 'Teacher One',
    phone: '0987654321',
    employee_code: 'T001',
    department_id: 'dept-1'
  },
  {
    id: 'user-student-123',
    email: 'student@test.com',
    role: 'student',
    full_name: 'Student One',
    phone: '1112223333',
    roll_number: 'CS001',
    batch_id: 'batch-1'
  }
]

export const handlers = [
  // Mock Auth Login
  http.post('https://mock.supabase.co/auth/v1/token', async ({ request }) => {
    const url = new URL(request.url)
    const grantType = url.searchParams.get('grant_type')

    // For password login
    if (grantType === 'password') {
      const { email, password } = await request.json()

      const user = users.find(u => u.email === email)

      if (user) {
        return HttpResponse.json({
          access_token: 'mock-access-token-' + user.id,
          token_type: 'bearer',
          expires_in: 3600,
          refresh_token: 'mock-refresh-token',
          user: {
            id: user.id,
            aud: 'authenticated',
            role: 'authenticated',
            email: user.email,
            email_confirmed_at: new Date().toISOString(),
            user_metadata: {
                full_name: user.full_name,
                role: user.role
            }
          }
        })
      }

      return HttpResponse.json({ error: 'Invalid login credentials' }, { status: 400 })
    }

    return HttpResponse.json({ error: 'Unsupported grant_type' }, { status: 400 })
  }),

  // Mock Get User
  http.get('https://mock.supabase.co/auth/v1/user', ({ request }) => {
    const authHeader = request.headers.get('Authorization')
    if (!authHeader) return HttpResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const token = authHeader.split(' ')[1]
    const userId = token.replace('mock-access-token-', '')
    const user = users.find(u => u.id === userId)

    if (user) {
      return HttpResponse.json({
        id: user.id,
        aud: 'authenticated',
        role: 'authenticated',
        email: user.email,
        email_confirmed_at: new Date().toISOString(),
        user_metadata: {
            full_name: user.full_name,
            role: user.role
        }
      })
    }

    return HttpResponse.json({ error: 'User not found' }, { status: 404 })
  }),

  // Mock Table Selects (Generic handler for demonstration)
  http.get('https://mock.supabase.co/rest/v1/users', ({ request }) => {
    const url = new URL(request.url)
    const id = url.searchParams.get('id')?.replace('eq.', '')

    if (id) {
       const user = users.find(u => u.id === id)
       return HttpResponse.json(user ? [user] : [])
    }
    return HttpResponse.json(users)
  })
]
