document.addEventListener('DOMContentLoaded', function() {
    // Load all posts when page loads
    loadAllPosts();
    
    // Handle add post form submission
    const addPostForm = document.getElementById('addPostForm');
    addPostForm.addEventListener('submit', handleAddPost);
    
    // Handle edit post form submission
    const editPostForm = document.getElementById('editPostForm');
    editPostForm.addEventListener('submit', handleEditPost);
    
    // Handle cancel edit button
    const cancelEditBtn = document.getElementById('cancelEdit');
    cancelEditBtn.addEventListener('click', cancelEdit);
});

// Load all posts from localStorage
function loadAllPosts() {
    const postsList = document.getElementById('postsList');
    const posts = JSON.parse(localStorage.getItem('blogPosts')) || [];
    
    if (posts.length === 0) {
        postsList.innerHTML = '<p>No blog posts available yet.</p>';
        return;
    }
    
    postsList.innerHTML = posts.map((post, index) => `
        <div class="post-item" data-id="${index}">
            <div>
                <h3>${post.title}</h3>
                <p class="post-date">${post.date}</p>
            </div>
            <div class="post-actions">
                <button class="edit-btn" onclick="editPost(${index})">Edit</button>
                <button class="delete-btn" onclick="deletePost(${index})">Delete</button>
            </div>
        </div>
    `).join('');
}

// Handle adding a new post
function handleAddPost(e) {
    e.preventDefault();
    
    const title = document.getElementById('postTitle').value;
    const date = document.getElementById('postDate').value;
    const content = document.getElementById('postContent').value;
    
    if (!title || !date || !content) {
        alert('Please fill in all fields');
        return;
    }
    
    const newPost = {
        title,
        date,
        content
    };
    
    // Get existing posts or initialize empty array
    const posts = JSON.parse(localStorage.getItem('blogPosts')) || [];
    
    // Add new post
    posts.push(newPost);
    
    // Save back to localStorage
    localStorage.setItem('blogPosts', JSON.stringify(posts));
    
    // Reload posts
    loadAllPosts();
    
    // Reset form
    this.reset();
    
    // Notify user
    alert('Post added successfully!');
}

// Edit a post
function editPost(id) {
    const posts = JSON.parse(localStorage.getItem('blogPosts')) || [];
    const post = posts[id];
    
    if (!post) return;
    
    // Fill the edit form
    document.getElementById('editPostId').value = id;
    document.getElementById('editPostTitle').value = post.title;
    document.getElementById('editPostDate').value = post.date;
    document.getElementById('editPostContent').value = post.content;
    
    // Show edit section
    document.getElementById('editSection').style.display = 'block';
    
    // Scroll to edit section
    document.getElementById('editSection').scrollIntoView({ behavior: 'smooth' });
}

// Handle editing a post
function handleEditPost(e) {
    e.preventDefault();
    
    const id = document.getElementById('editPostId').value;
    const title = document.getElementById('editPostTitle').value;
    const date = document.getElementById('editPostDate').value;
    const content = document.getElementById('editPostContent').value;
    
    if (!title || !date || !content) {
        alert('Please fill in all fields');
        return;
    }
    
    const posts = JSON.parse(localStorage.getItem('blogPosts')) || [];
    
    // Update the post
    posts[id] = {
        title,
        date,
        content
    };
    
    // Save back to localStorage
    localStorage.setItem('blogPosts', JSON.stringify(posts));
    
    // Reload posts
    loadAllPosts();
    
    // Hide edit section
    document.getElementById('editSection').style.display = 'none';
    
    // Reset form
    this.reset();
    
    // Notify user
    alert('Post updated successfully!');
}

// Cancel editing
function cancelEdit() {
    document.getElementById('editSection').style.display = 'none';
    document.getElementById('editPostForm').reset();
}

// Delete a post
function deletePost(id) {
    if (!confirm('Are you sure you want to delete this post?')) {
        return;
    }
    
    const posts = JSON.parse(localStorage.getItem('blogPosts')) || [];
    
    // Remove the post
    posts.splice(id, 1);
    
    // Save back to localStorage
    localStorage.setItem('blogPosts', JSON.stringify(posts));
    
    // Reload posts
    loadAllPosts();
    
    // Notify user
    alert('Post deleted successfully!');
}