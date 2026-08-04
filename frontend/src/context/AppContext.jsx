import { createContext, useContext, useReducer, useEffect } from 'react'

const API_BASE_URL = import.meta.env.VITE_API_URL || ''
const buildApiUrl = (path) => `${API_BASE_URL}${path}`

/* ─── Initial State ─────────────────────────────────── */
const initialState = {
  isAuthenticated: false,
  user: null,
  goals: [],
  activities: [],
  challenges: [],
  posts: [],
  notifications: [],
  theme: 'light',
  analytics: null,
  leaderboard: [],
}

/* ─── Action Types ──────────────────────────────────── */
export const ACTIONS = {
  LOGIN: 'LOGIN',
  LOGOUT: 'LOGOUT',
  UPDATE_USER: 'UPDATE_USER',
  ADD_GOAL: 'ADD_GOAL',
  UPDATE_GOAL: 'UPDATE_GOAL',
  DELETE_GOAL: 'DELETE_GOAL',
  ADD_ACTIVITY: 'ADD_ACTIVITY',
  JOIN_CHALLENGE: 'JOIN_CHALLENGE',
  LEAVE_CHALLENGE: 'LEAVE_CHALLENGE',
  ADD_POST: 'ADD_POST',
  LIKE_POST: 'LIKE_POST',
  SET_GOALS: 'SET_GOALS',
  SET_CHALLENGES: 'SET_CHALLENGES',
  SET_POSTS: 'SET_POSTS',
  SET_ACTIVITIES: 'SET_ACTIVITIES',
  SET_ANALYTICS: 'SET_ANALYTICS',
  SET_LEADERBOARD: 'SET_LEADERBOARD',
  UPDATE_POST: 'UPDATE_POST',
}

/* ─── Reducer ───────────────────────────────────────── */
function appReducer(state, action) {
  switch (action.type) {
    case ACTIONS.LOGIN:
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload,
      }

    case ACTIONS.LOGOUT:
      return {
        ...initialState,
      }

    case ACTIONS.UPDATE_USER:
      return {
        ...state,
        user: { ...state.user, ...action.payload },
      }

    case ACTIONS.SET_GOALS:
      return {
        ...state,
        goals: action.payload,
      }

    case ACTIONS.SET_CHALLENGES:
      return {
        ...state,
        challenges: action.payload,
      }

    case ACTIONS.SET_POSTS:
      return {
        ...state,
        posts: action.payload,
      }

    case ACTIONS.SET_ACTIVITIES:
      return {
        ...state,
        activities: action.payload,
      }

    case ACTIONS.SET_ANALYTICS:
      return {
        ...state,
        analytics: action.payload,
      }

    case ACTIONS.SET_LEADERBOARD:
      return {
        ...state,
        leaderboard: action.payload,
      }

    case ACTIONS.ADD_GOAL:
      return {
        ...state,
        goals: [action.payload, ...state.goals],
      }

    case ACTIONS.UPDATE_GOAL:
      return {
        ...state,
        goals: state.goals.map((goal) =>
          (goal.id === action.payload.id || goal._id === action.payload._id || goal._id === action.payload.id || goal.id === action.payload._id)
            ? { ...goal, ...action.payload }
            : goal
        ),
      }

    case ACTIONS.DELETE_GOAL:
      return {
        ...state,
        goals: state.goals.filter((goal) => goal.id !== action.payload && goal._id !== action.payload),
      }

    case ACTIONS.ADD_ACTIVITY:
      return {
        ...state,
        activities: [action.payload, ...state.activities],
      }

    case ACTIONS.JOIN_CHALLENGE:
      return {
        ...state,
        challenges: state.challenges.map((c) =>
          (c.id === action.payload || c._id === action.payload)
            ? { ...c, joined: true, participants: c.participants + 1 }
            : c
        ),
      }

    case ACTIONS.LEAVE_CHALLENGE:
      return {
        ...state,
        challenges: state.challenges.map((c) =>
          (c.id === action.payload || c._id === action.payload)
            ? { ...c, joined: false, participants: Math.max(0, c.participants - 1) }
            : c
        ),
      }

    case ACTIONS.ADD_POST:
      return {
        ...state,
        posts: [action.payload, ...state.posts],
      }

    case ACTIONS.LIKE_POST:
      return {
        ...state,
        posts: state.posts.map((p) =>
          (p.id === action.payload.id || p._id === action.payload.id || p.id === action.payload._id || p._id === action.payload._id)
            ? { ...p, likes: action.payload.likes, liked: action.payload.liked }
            : p
        ),
      }

    case ACTIONS.UPDATE_POST:
      return {
        ...state,
        posts: state.posts.map((p) =>
          (p.id === action.payload.id || p._id === action.payload.id || p.id === action.payload._id || p._id === action.payload._id)
            ? { ...p, ...action.payload }
            : p
        ),
      }

    default:
      return state
  }
}

/* ─── Context ───────────────────────────────────────── */
const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState, (init) => {
    try {
      const saved = sessionStorage.getItem('ecotrack_state')
      if (saved) {
        const parsed = JSON.parse(saved)
        return { ...init, ...parsed }
      }
    } catch {
      /* ignore parse errors */
    }
    return init
  })

  // Persist auth state to sessionStorage
  useEffect(() => {
    sessionStorage.setItem(
      'ecotrack_state',
      JSON.stringify({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        goals: state.goals,
        activities: state.activities,
        challenges: state.challenges,
        posts: state.posts,
        analytics: state.analytics,
        leaderboard: state.leaderboard,
      })
    )
  }, [state])

  // Helper to make authorized API requests
  const apiRequest = async (url, options = {}) => {
    const token = state.user?.token
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    }
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }
    const response = await fetch(buildApiUrl(url), { ...options, headers })
    const json = await response.json()
    if (!response.ok) {
      throw new Error(json.message || 'API request failed')
    }
    return json.data
  }

  // Refresh all state data from server
  const refreshUserData = async () => {
    if (!state.isAuthenticated || !state.user?.token) return
    try {
      // 1. Fetch user data (sync profile stats, badges, points)
      const userData = await apiRequest('/api/users/me')
      dispatch({ type: ACTIONS.UPDATE_USER, payload: userData })

      // 2. Fetch goals
      const goalsData = await apiRequest('/api/goals')
      dispatch({ type: ACTIONS.SET_GOALS, payload: goalsData })

      // 3. Fetch challenges
      const challengesData = await apiRequest('/api/challenges')
      dispatch({ type: ACTIONS.SET_CHALLENGES, payload: challengesData })

      // 4. Fetch posts
      const postsData = await apiRequest('/api/posts')
      dispatch({ type: ACTIONS.SET_POSTS, payload: postsData })

      // 5. Fetch activities
      const activitiesData = await apiRequest('/api/activities')
      dispatch({ type: ACTIONS.SET_ACTIVITIES, payload: activitiesData })

      // 6. Fetch analytics
      const analyticsData = await apiRequest('/api/analytics')
      dispatch({ type: ACTIONS.SET_ANALYTICS, payload: analyticsData })

      // 7. Fetch leaderboard
      const leaderboardData = await apiRequest('/api/users/leaderboard')
      dispatch({ type: ACTIONS.SET_LEADERBOARD, payload: leaderboardData })
    } catch (err) {
      console.error('Failed to sync data with database:', err)
    }
  }

  // Background reload of data when user token is active
  useEffect(() => {
    if (state.isAuthenticated && state.user?.token) {
      refreshUserData()
    }
  }, [state.isAuthenticated, state.user?.token])

  /* ── Action Creators with MongoDB Persistence ── */
  const login = async (credentials) => {
    const response = await fetch(buildApiUrl('/api/auth/login'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    })
    const json = await response.json()
    if (!response.ok) {
      throw new Error(json.message || 'Login failed')
    }
    dispatch({ type: ACTIONS.LOGIN, payload: json.data })
    return json.data
  }

  const register = async (name, email, password) => {
    const response = await fetch(buildApiUrl('/api/auth/signup'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    })
    const json = await response.json()
    if (!response.ok) {
      throw new Error(json.message || 'Registration failed')
    }
    dispatch({ type: ACTIONS.LOGIN, payload: json.data })
    return json.data
  }

  const logout = () => {
    sessionStorage.removeItem('ecotrack_state')
    dispatch({ type: ACTIONS.LOGOUT })
  }

  const addGoal = async (goal) => {
    const newGoal = await apiRequest('/api/goals', {
      method: 'POST',
      body: JSON.stringify(goal),
    })
    dispatch({ type: ACTIONS.ADD_GOAL, payload: newGoal })
    refreshUserData()
  }

  const updateGoal = async (goal) => {
    const goalId = goal.id || goal._id
    const updated = await apiRequest(`/api/goals/${goalId}`, {
      method: 'PUT',
      body: JSON.stringify({ progress: goal.progress }),
    })
    dispatch({ type: ACTIONS.UPDATE_GOAL, payload: updated })
    refreshUserData()
  }

  const deleteGoal = async (id) => {
    await apiRequest(`/api/goals/${id}`, {
      method: 'DELETE',
    })
    dispatch({ type: ACTIONS.DELETE_GOAL, payload: id })
    refreshUserData()
  }

  const joinChallenge = async (id) => {
    await apiRequest(`/api/challenges/${id}/join`, {
      method: 'PUT',
    })
    dispatch({ type: ACTIONS.JOIN_CHALLENGE, payload: id })
    refreshUserData()
  }

  const leaveChallenge = async (id) => {
    await apiRequest(`/api/challenges/${id}/leave`, {
      method: 'PUT',
    })
    dispatch({ type: ACTIONS.LEAVE_CHALLENGE, payload: id })
    refreshUserData()
  }

  const addPost = async (post) => {
    const newPost = await apiRequest('/api/posts', {
      method: 'POST',
      body: JSON.stringify({ content: post.content, tags: post.tags }),
    })
    dispatch({ type: ACTIONS.ADD_POST, payload: newPost })
    refreshUserData()
  }

  const likePost = async (id) => {
    const updatedPost = await apiRequest(`/api/posts/${id}/like`, {
      method: 'PUT',
    })
    dispatch({
      type: ACTIONS.LIKE_POST,
      payload: { id, liked: updatedPost.liked, likes: updatedPost.likes },
    })
  };

  const commentPost = async (id, content) => {
    const updatedPost = await apiRequest(`/api/posts/${id}/comments`, {
      method: 'POST',
      body: JSON.stringify({ content }),
    })
    dispatch({
      type: ACTIONS.UPDATE_POST,
      payload: updatedPost,
    })
    refreshUserData()
  }

  const updateUser = async (data) => {
    const updatedUser = await apiRequest('/api/users/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    })
    dispatch({ type: ACTIONS.UPDATE_USER, payload: updatedUser })
  }

  return (
    <AppContext.Provider
      value={{
        state,
        dispatch,
        login,
        register,
        logout,
        addGoal,
        updateGoal,
        deleteGoal,
        joinChallenge,
        leaveChallenge,
        addPost,
        likePost,
        commentPost,
        updateUser,
        refreshUserData,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

/* ─── Custom Hook ───────────────────────────────────── */
export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
