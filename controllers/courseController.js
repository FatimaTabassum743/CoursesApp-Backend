import Course from "../models/Course.js";

// @desc    Get all courses
// @route   GET /api/courses
// @access  Public
export const getCourses = async (req, res, next) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.json(courses);
  } catch (error) {
    next(error);
  }
};

// @desc    Create new course
// @route   POST /api/courses
// @access  Teacher (password-protected via frontend login)
export const createCourse = async (req, res, next) => {
  try {
    const { name, description, link, teacherName, teacherDetails } = req.body;

    if (!name || !description || !link || !teacherName || !teacherDetails) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const course = await Course.create({
      name,
      description,
      link,
      teacherName,
      teacherDetails
    });

    res.status(201).json(course);
  } catch (error) {
    next(error);
  }
};

// @desc    Update course
// @route   PUT /api/courses/:id
// @access  Teacher
export const updateCourse = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description, link, teacherName, teacherDetails } = req.body;

    const course = await Course.findById(id);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    course.name = name ?? course.name;
    course.description = description ?? course.description;
    course.link = link ?? course.link;
    course.teacherName = teacherName ?? course.teacherName;
    course.teacherDetails = teacherDetails ?? course.teacherDetails;

    const updated = await course.save();

    res.json(updated);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete course
// @route   DELETE /api/courses/:id
// @access  Teacher
export const deleteCourse = async (req, res, next) => {
  try {
    const { id } = req.params;
    const course = await Course.findById(id);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    await course.deleteOne();

    res.json({ message: "Course removed" });
  } catch (error) {
    next(error);
  }
};