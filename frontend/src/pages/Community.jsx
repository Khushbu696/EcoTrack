import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { mockGroups } from '../data/mockData'
import './Community.css'

function Community() {
  const { state, addPost, likePost } = useApp()
  const { posts } = state
  const [newPostContent, setNewPostContent] = useState('')

  const handlePostSubmit = (e) => {
    e.preventDefault()
    if (!newPostContent.trim()) return

    addPost({
      content: newPostContent,
      tags: ['ecotrack', 'update'],
      comments: 0
    })
    setNewPostContent('')
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Community 🌍</h1>
        <p>Share your journey, get inspired, and join eco-groups.</p>
      </div>

      <div className="community-layout">
        {/* Main Feed */}
        <div className="community-main">
          {/* Create Post */}
          <div className="card create-post-card mb-lg">
            <form onSubmit={handlePostSubmit}>
              <textarea 
                className="form-textarea post-input" 
                placeholder="Share your latest eco achievement or tip..."
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                rows="3"
              ></textarea>
              <div className="create-post-actions">
                <button type="button" className="btn-icon text-muted" title="Add Image">📷</button>
                <button type="submit" className="btn btn-primary btn-sm">Post</button>
              </div>
            </form>
          </div>

          {/* Feed */}
          <div className="posts-feed">
            {posts.map(post => (
              <div key={post.id} className="card post-card">
                <div className="post-header">
                  <div className="post-avatar">{post.avatar}</div>
                  <div className="post-author-info">
                    <span className="post-author">{post.author}</span>
                    <span className="post-time">
                      {new Date(post.timestamp).toLocaleDateString(undefined, { 
                        month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
                      })}
                    </span>
                  </div>
                </div>
                
                <div className="post-content">
                  {post.content}
                </div>

                {post.tags && post.tags.length > 0 && (
                  <div className="post-tags">
                    {post.tags.map(tag => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                )}

                <div className="post-actions">
                  <button 
                    className={`btn-action ${post.liked ? 'liked' : ''}`}
                    onClick={() => likePost(post.id)}
                  >
                    {post.liked ? '💚' : '🤍'} {post.likes}
                  </button>
                  <button className="btn-action">
                    💬 {post.comments} Comments
                  </button>
                  <button className="btn-action ml-auto">
                    ↗️ Share
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="community-sidebar">
          <div className="card sticky-card">
            <h2 className="section-heading">Suggested Groups</h2>
            <div className="groups-list">
              {mockGroups.map(group => (
                <div key={group.id} className="group-item">
                  <div className="group-icon">{group.icon}</div>
                  <div className="group-info">
                    <h4>{group.name}</h4>
                    <span>{group.members.toLocaleString()} members</span>
                  </div>
                  <button className={`btn ${group.joined ? 'btn-ghost' : 'btn-secondary'} btn-sm`}>
                    {group.joined ? 'Joined' : 'Join'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Community
