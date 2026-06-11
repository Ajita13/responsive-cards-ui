function CourseCard() {
  return (
    <div className="course-container">

      <div className="card">
        <img
          src="https://cdn-icons-png.flaticon.com/512/1126/1126012.png"
          alt="React"
        />
        <h2>React JS Course</h2>
        <p><strong>Instructor:</strong> John Smith</p>
        <p><strong>Duration:</strong> 8 Weeks</p>
        <p><strong>Rating:</strong> ⭐ 4.8</p>
        <p><strong>Fee:</strong> ₹4999</p>
      </div>

      <div className="card">
        <img
          src="https://cdn-icons-png.flaticon.com/512/5968/5968350.png"
          alt="Python"
        />
        <h2>Python Programming</h2>
        <p><strong>Instructor:</strong> David Miller</p>
        <p><strong>Duration:</strong> 10 Weeks</p>
        <p><strong>Rating:</strong> ⭐ 4.9</p>
        <p><strong>Fee:</strong> ₹5999</p>
      </div>

      <div className="card">
        <img
          src="https://cdn-icons-png.flaticon.com/512/732/732212.png"
          alt="HTML"
        />
        <h2>HTML & CSS</h2>
        <p><strong>Instructor:</strong> Sarah Johnson</p>
        <p><strong>Duration:</strong> 6 Weeks</p>
        <p><strong>Rating:</strong> ⭐ 4.7</p>
        <p><strong>Fee:</strong> ₹2999</p>
      </div>

      <div className="card">
        <img
          src="https://cdn-icons-png.flaticon.com/512/5968/5968292.png"
          alt="JavaScript"
        />
        <h2>JavaScript Mastery</h2>
        <p><strong>Instructor:</strong> Michael Brown</p>
        <p><strong>Duration:</strong> 12 Weeks</p>
        <p><strong>Rating:</strong> ⭐ 4.8</p>
        <p><strong>Fee:</strong> ₹6499</p>
      </div>

      <div className="card">
        <img
          src="https://cdn-icons-png.flaticon.com/512/732/732190.png"
          alt="CSS"
        />
        <h2>CSS Design Course</h2>
        <p><strong>Instructor:</strong> Emma Wilson</p>
        <p><strong>Duration:</strong> 5 Weeks</p>
        <p><strong>Rating:</strong> ⭐ 4.6</p>
        <p><strong>Fee:</strong> ₹2499</p>
      </div>

      <div className="card">
        <img
          src="https://cdn-icons-png.flaticon.com/512/919/919853.png"
          alt="Data Science"
        />
        <h2>Data Science</h2>
        <p><strong>Instructor:</strong> Robert Davis</p>
        <p><strong>Duration:</strong> 16 Weeks</p>
        <p><strong>Rating:</strong> ⭐ 5.0</p>
        <p><strong>Fee:</strong> ₹9999</p>
      </div>

    </div>
  );
}

export default CourseCard;