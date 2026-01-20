import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import Course from "./models/Course.js";

dotenv.config();

const seedCourses = async () => {
  try {
    await connectDB();

    await Course.deleteMany();

    const courses = [
      {
        name: "Introduction to JavaScript",
        description: "Learn the fundamentals of JavaScript, the language of the web.",
        link: "https://www.youtube.com/watch?v=W6NZfCO5SIk",
        teacherName: "John Doe",
        teacherDetails: "Senior JavaScript Developer"
      },
      {
        name: "React for Beginners",
        description: "Build modern user interfaces with React and components.",
        link: "https://www.youtube.com/watch?v=DLX62G4lc44",
        teacherName: "Jane Smith",
        teacherDetails: "Frontend Engineer"
      },
      {
        name: "MongoDB Basics",
        description: "Understand NoSQL databases and how to model data in MongoDB.",
        link: "https://www.youtube.com/watch?v=ofme2o29ngU",
        teacherName: "Alex Lee",
        teacherDetails: "Backend Engineer"
      }
    ];

    await Course.insertMany(courses);

    console.log("Sample courses seeded");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedCourses();


