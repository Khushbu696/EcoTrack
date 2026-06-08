import { createContext, useContext, useReducer, useEffect } from 'react'
import { mockUser, mockGoals, mockActivities, mockChallenges, mockPosts } from '../data/mockData'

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
}

/* ─── Reducer ───────────────────────────────────────── */
function appReducer(state, action) {
  switch (action.type) {
    case ACTIONS.LOGIN:
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload,
        goals: mockGoals,
        activities: mockActivities,
        challenges: mockChallenges,
        posts: mockPosts,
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

    case ACTIONS.ADD_GOAL:
      return {
        ...state,
        goals: [action.payload, ...state.goals],
      }

    case ACTIONS.UPDATE_GOAL:
      return {
        ...state,
        goals: state.goals.map((goal) =>
          goal.id === action.payload.id ? { ...goal, ...action.payload } : goal
        ),
      }

    case ACTIONS.DELETE_GOAL:
      return {
        ...state,
        goals: state.goals.filter((goal) => goal.id !== action.payload),
      }

    case ACTIONS.ADD_ACTIVITY:
      return {
        ...state,
        activities: [action.payload, ...state.activities],
        user: {
          ...state.user,
          points: (state.user?.points || 0) + (action.payload.points || 10),
        },
      }

    case ACTIONS.JOIN_CHALLENGE:
      return {
        ...state,
        challenges: state.challenges.map((c) =>
          c.id === action.payload
            ? { ...c, joined: true, participants: c.participants + 1 }
            : c
        ),
      }

    case ACTIONS.LEAVE_CHALLENGE:
      return {
        ...state,
        challenges: state.challenges.map((c) =>
          c.id === action.payload
            ? { ...c, joined: false, participants: c.participants - 1 }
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
          p.id === action.payload
            ? { ...p, likes: p.likes + 1, liked: true }
            : p
        ),
      }

    case ACTIONS.SET_GOALS:
      return {
        ...state,
        goals: action.payload,
      }

    default:
      return state
  }
}

/* ─── Context ───────────────────────────────────────── */
const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState, (init) => {
    // Hydrate from sessionStorage for page refresh persistence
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
      })
    )
  }, [state])

  /* ── Helper action creators ── */
  const login = (credentials) => {
    // Mock login — in production this would call an API
    const user = { ...mockUser, email: credentials.email }
    dispatch({ type: ACTIONS.LOGIN, payload: user })
  }

  const logout = () => {
    sessionStorage.removeItem('ecotrack_state')
    dispatch({ type: ACTIONS.LOGOUT })
  }

  const addGoal = (goal) => {
    const newGoal = {
      ...goal,
      id: Date.now(),
      progress: 0,
      createdAt: new Date().toISOString(),
    }
    dispatch({ type: ACTIONS.ADD_GOAL, payload: newGoal })
  }

  const updateGoal = (goal) => {
    dispatch({ type: ACTIONS.UPDATE_GOAL, payload: goal })
  }

  const deleteGoal = (id) => {
    dispatch({ type: ACTIONS.DELETE_GOAL, payload: id })
  }

  const joinChallenge = (id) => {
    dispatch({ type: ACTIONS.JOIN_CHALLENGE, payload: id })
  }

  const leaveChallenge = (id) => {
    dispatch({ type: ACTIONS.LEAVE_CHALLENGE, payload: id })
  }

  const addPost = (post) => {
    const newPost = {
      ...post,
      id: Date.now(),
      likes: 0,
      liked: false,
      author: state.user?.name || 'Anonymous',
      avatar: state.user?.avatar || '🌿',
      timestamp: new Date().toISOString(),
    }
    dispatch({ type: ACTIONS.ADD_POST, payload: newPost })
  }

  const likePost = (id) => {
    dispatch({ type: ACTIONS.LIKE_POST, payload: id })
  }

  const updateUser = (data) => {
    dispatch({ type: ACTIONS.UPDATE_USER, payload: data })
  }

  return (
    <AppContext.Provider
      value={{
        state,
        dispatch,
        login,
        logout,
        addGoal,
        updateGoal,
        deleteGoal,
        joinChallenge,
        leaveChallenge,
        addPost,
        likePost,
        updateUser,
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
