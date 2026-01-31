let posts = [];
let idCounter = 1;

// CREATE
createPost = (req, res) => {
  const { title, content, author } = req.body;

  if (!title || !content || !author) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const newPost = {
    id: idCounter++,
    title: String,
    content: String,
    author: String,
    createdAt: new Date()
  };

  posts.push(newPost);
  res.status(201).json(newPost);
};

// READ ALL
getAllPosts = (req, res) => {
  res.json(posts);
};

// READ ONE
getPostById = (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.json(post);
};

// UPDATE
updatePost = (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  const { title, content, author } = req.body;

  post.title = title ?? post.title;
  post.content = content ?? post.content;
  post.author = author ?? post.author;

  res.json(post);
};

// DELETE
deletePost = (req, res) => {
  const index = posts.findIndex(p => p.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: "Post not found" });
  }

  posts.splice(index, 1);
  res.json({ message: "Post deleted successfully" });
};

module.exports = createPost
module.exports = getAllPosts
module.exports = getPostById
module.exports = updatePost
module.exports = deletePost