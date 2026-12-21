const express = require("express");
const multer = require("multer");
const slugify = require("slugify");
const mongoose = require("mongoose");
const cloudinary = require("cloudinary").v2;
const Blog = require("../Modal/Blog.js");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

const router = express.Router();
const FOLDER = "wtp-blogs";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 4 * 1024 * 1024 }, // Vercel ki request limit 4.5MB hai
  fileFilter: (req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith("image/")) return cb(null, true);
    cb(new Error("Only image files are allowed!"));
  },
});

function uploadImage(file) {
  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ folder: FOLDER }, (err, result) =>
        err ? reject(err) : resolve(result.secure_url)
      )
      .end(file.buffer);
  });
}

async function removeImage(url) {
  const match = url && url.match(/\/upload\/(?:v\d+\/)?(wtp-blogs\/[^.]+)\./);
  if (!match) return;
  try {
    await cloudinary.uploader.destroy(match[1]);
  } catch (err) {
    console.warn("Image delete nahi hui:", err.message);
  }
}

const ALLOWED_CATEGORIES = ["Blog", "Guides"];
const cleanCategory = (cat) => (ALLOWED_CATEGORIES.includes(cat) ? cat : "Blog");

const cleanHandle = (str) =>
  (str || "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

async function findBlog(identifier) {
  if (!identifier) return null;
  let blog = await Blog.findOne({ urlHandle: identifier });
  if (!blog) blog = await Blog.findOne({ slug: identifier });
  if (!blog && mongoose.isValidObjectId(identifier)) blog = await Blog.findById(identifier);
  return blog;
}

async function makeUniqueSlug(base) {
  const root = base || `blog-${Date.now()}`;
  let candidate = root;
  let n = 1;
  while (await Blog.exists({ $or: [{ slug: candidate }, { urlHandle: candidate }] })) {
    n += 1;
    candidate = `${root}-${n}`;
  }
  return candidate;
}

router.get("/migrate/add-fields", async (req, res) => {
  try {
    const blogs = await Blog.find();
    let updated = 0;
    for (const blog of blogs) {
      let changed = false;
      if (!blog.pageTitle) { blog.pageTitle = blog.title; changed = true; }
      if (blog.metaDescription === undefined) { blog.metaDescription = ""; changed = true; }
      if (!blog.urlHandle) { blog.urlHandle = blog.slug; changed = true; }
      if (blog.script === undefined) { blog.script = ""; changed = true; }
      if (!blog.altTag) { blog.altTag = blog.title || ""; changed = true; }
      if (!blog.category) { blog.category = "Blog"; changed = true; }
      if (changed) { await blog.save(); updated++; }
    }
    res.json({ success: true, message: `${updated} blogs updated!` });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.get("/category/:category", async (req, res) => {
  try {
    const category = cleanCategory(req.params.category);
    const blogs = await Blog.find({ category }).sort({ createdAt: -1 });
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Error fetching blogs by category", error: error.message });
  }
});

router.post("/upload-image", upload.single("image"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: "Image file required!" });
  }
  try {
    const url = await uploadImage(req.file);
    res.status(200).json({ success: true, url });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// CREATE
router.post("/", upload.single("image"), async (req, res) => {
  let imageUrl = "";
  try {
    const { title, author, content, pageTitle, metaDescription, urlHandle, script, altTag, category } = req.body;

    if (!title || !content) {
      return res.status(400).json({ success: false, message: "Title and Content required!" });
    }

    const autoSlug = await makeUniqueSlug(slugify(title, { lower: true, strict: true }));

    let finalHandle = cleanHandle(urlHandle);
    if (!finalHandle) {
      finalHandle = autoSlug;
    } else if (await Blog.findOne({ $or: [{ urlHandle: finalHandle }, { slug: finalHandle }] })) {
      return res.status(400).json({ success: false, message: "URL handle already exists." });
    }

    if (req.file) imageUrl = await uploadImage(req.file);

    const saved = await new Blog({
      title,
      slug: autoSlug,
      author: author || "Admin",
      content,
      image: imageUrl,
      altTag: altTag || title,
      pageTitle: pageTitle || title,
      metaDescription: metaDescription || "",
      urlHandle: finalHandle,
      script: script || "",
      category: cleanCategory(category),
    }).save();

    res.status(201).json({ success: true, message: "Blog saved!", blog: saved });
  } catch (error) {
    await removeImage(imageUrl);
    res.status(500).json({ success: false, message: "Error saving blog", error: error.message });
  }
});

// LIST
router.get("/", async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Error fetching blogs", error: error.message });
  }
});

// SINGLE
router.get("/:identifier", async (req, res) => {
  try {
    const blog = await findBlog(req.params.identifier);
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    res.status(200).json(blog);
  } catch (error) {
    res.status(500).json({ message: "Error fetching blog", error: error.message });
  }
});

// UPDATE
router.put("/:identifier", upload.single("image"), async (req, res) => {
  let newImageUrl = null;
  try {
    const { title, author, content, pageTitle, metaDescription, urlHandle, script, altTag, category } = req.body;

    const blog = await findBlog(req.params.identifier);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });

    const newHandle = cleanHandle(urlHandle);
    if (newHandle && newHandle !== blog.urlHandle) {
      const conflict = await Blog.findOne({
        _id: { $ne: blog._id },
        $or: [{ urlHandle: newHandle }, { slug: newHandle }],
      });
      if (conflict) {
        return res.status(400).json({ success: false, message: "URL handle already exists." });
      }
      blog.urlHandle = newHandle;
    }

    blog.title = title || blog.title;
    blog.author = author || blog.author;
    blog.content = content || blog.content;
    blog.altTag = altTag !== undefined ? altTag : blog.altTag;
    blog.pageTitle = pageTitle || blog.pageTitle;
    blog.metaDescription = metaDescription !== undefined ? metaDescription : blog.metaDescription;
    blog.script = script !== undefined ? script : blog.script;
    if (category !== undefined) blog.category = cleanCategory(category);

    const oldImage = blog.image;
    if (req.file) {
      newImageUrl = await uploadImage(req.file);
      blog.image = newImageUrl;
    }

    const updated = await blog.save();
    if (newImageUrl) await removeImage(oldImage);

    res.status(200).json({
      success: true,
      message: "Blog updated!",
      blog: updated,
      newSlug: updated.urlHandle || updated.slug,
    });
  } catch (error) {
    await removeImage(newImageUrl);
    res.status(500).json({ success: false, message: "Error updating blog", error: error.message });
  }
});

// DELETE
router.delete("/:identifier", async (req, res) => {
  try {
    const blog = await findBlog(req.params.identifier);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
    await Blog.findByIdAndDelete(blog._id);
    await removeImage(blog.image);
    res.status(200).json({ success: true, message: "Blog deleted!" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error deleting blog", error: error.message });
  }
});

router.use((err, req, res, next) => {
  res.status(400).json({ success: false, message: err.message || "Upload error" });
});

module.exports = router;