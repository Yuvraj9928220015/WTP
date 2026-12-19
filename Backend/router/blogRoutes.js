const express = require("express");
const multer = require("multer");
const slugify = require("slugify");
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const Blog = require("../Modal/Blog.js");

const router = express.Router();

// ───────────── Upload setup ─────────────
// Vercel pe disk read-only hota hai, sirf /tmp likhne layak hai (temporary)
const UPLOAD_DIR = process.env.VERCEL
  ? "/tmp/uploads"
  : path.join(process.cwd(), "uploads");

try {
  if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });
} catch (err) {
  console.warn("Upload dir create nahi hua:", err.message);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const safeName = file.originalname
      .replace(/\s+/g, "-")
      .replace(/[^a-zA-Z0-9._-]/g, "");
    cb(null, `${Date.now()}-${safeName}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith("image/")) return cb(null, true);
    cb(new Error("Only image files are allowed!"));
  },
});

function removeImage(url) {
  if (!url || !url.startsWith("/uploads/")) return;
  fs.unlink(path.join(UPLOAD_DIR, path.basename(url)), () => {});
}

// ───────────── Helpers ─────────────
const ALLOWED_CATEGORIES = ["Blog", "Guides"];

function cleanCategory(cat) {
  return ALLOWED_CATEGORIES.includes(cat) ? cat : "Blog";
}

function cleanHandle(str) {
  return (str || "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

// urlHandle -> slug -> _id (is order me dhundhta hai)
async function findBlog(identifier) {
  if (!identifier) return null;
  let blog = await Blog.findOne({ urlHandle: identifier });
  if (!blog) blog = await Blog.findOne({ slug: identifier });
  if (!blog && mongoose.isValidObjectId(identifier)) blog = await Blog.findById(identifier);
  return blog;
}

// slug / urlHandle dono me unique value nikalta hai (duplicate key error se bachne ke liye)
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

// ───────────── Routes ─────────────

// One-time migration (purane blogs me naye fields add karta hai)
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

// Editor ke andar image upload
router.post("/upload-image", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: "Image file required!" });
  }
  res.status(200).json({ success: true, url: `/uploads/${req.file.filename}` });
});

// CREATE
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { title, author, content, pageTitle, metaDescription, urlHandle, script, altTag, category } = req.body;

    if (!title || !content) {
      removeImage(req.file && `/uploads/${req.file.filename}`);
      return res.status(400).json({ success: false, message: "Title and Content required!" });
    }

    const imageUrl = req.file ? `/uploads/${req.file.filename}` : "";

    const baseSlug = slugify(title, { lower: true, strict: true });
    const autoSlug = await makeUniqueSlug(baseSlug);

    let finalHandle = cleanHandle(urlHandle);
    if (!finalHandle) {
      finalHandle = autoSlug;
    } else {
      const exists = await Blog.findOne({ $or: [{ urlHandle: finalHandle }, { slug: finalHandle }] });
      if (exists) {
        removeImage(imageUrl);
        return res.status(400).json({ success: false, message: "URL handle already exists." });
      }
    }

    const newBlog = new Blog({
      title,
      slug: autoSlug,
      author: author || "Barosché",
      content,
      image: imageUrl,
      altTag: altTag || title,
      pageTitle: pageTitle || title,
      metaDescription: metaDescription || "",
      urlHandle: finalHandle,
      script: script || "",
      category: cleanCategory(category),
    });

    const saved = await newBlog.save();
    res.status(201).json({ success: true, message: "Blog saved!", blog: saved });
  } catch (error) {
    removeImage(req.file && `/uploads/${req.file.filename}`);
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
  const newImageUrl = req.file ? `/uploads/${req.file.filename}` : null;
  try {
    const { title, author, content, pageTitle, metaDescription, urlHandle, script, altTag, category } = req.body;

    const blog = await findBlog(req.params.identifier);
    if (!blog) {
      removeImage(newImageUrl);
      return res.status(404).json({ success: false, message: "Blog not found" });
    }

    if (urlHandle) {
      const newHandle = cleanHandle(urlHandle);
      if (newHandle && newHandle !== blog.urlHandle) {
        const conflict = await Blog.findOne({
          _id: { $ne: blog._id },
          $or: [{ urlHandle: newHandle }, { slug: newHandle }],
        });
        if (conflict) {
          removeImage(newImageUrl);
          return res.status(400).json({ success: false, message: "URL handle already exists." });
        }
        blog.urlHandle = newHandle;
      }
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
    if (newImageUrl) blog.image = newImageUrl;

    const updated = await blog.save();
    if (newImageUrl) removeImage(oldImage); // purani image delete

    res.status(200).json({
      success: true,
      message: "Blog updated!",
      blog: updated,
      newSlug: updated.urlHandle || updated.slug,
    });
  } catch (error) {
    removeImage(newImageUrl);
    res.status(500).json({ success: false, message: "Error updating blog", error: error.message });
  }
});

// DELETE
router.delete("/:identifier", async (req, res) => {
  try {
    const blog = await findBlog(req.params.identifier);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
    const img = blog.image;
    await Blog.findByIdAndDelete(blog._id);
    removeImage(img);
    res.status(200).json({ success: true, message: "Blog deleted!" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error deleting blog", error: error.message });
  }
});

// Multer / upload errors ko JSON me return karo
router.use((err, req, res, next) => {
  res.status(400).json({ success: false, message: err.message || "Upload error" });
});

module.exports = router;