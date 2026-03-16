package com.elearning.backend.controller;

import com.elearning.backend.model.Course;
import com.elearning.backend.model.User;
import com.elearning.backend.repository.CourseRepository;
import com.elearning.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/courses")
public class CourseController {

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private UserRepository userRepository;

    // GET all courses
    @GetMapping
    public ResponseEntity<List<Course>> getAllCourses() {
        return ResponseEntity.ok(courseRepository.findAll());
    }

    // GET course by id
    @GetMapping("/{id}")
    public ResponseEntity<?> getCourseById(@PathVariable Long id) {
        return courseRepository.findById(id)
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElse(ResponseEntity.badRequest().body("Course not found"));
    }

    // GET courses by teacher
    @GetMapping("/teacher/{teacherId}")
    public ResponseEntity<List<Course>> getCoursesByTeacher(@PathVariable Long teacherId) {
        return ResponseEntity.ok(courseRepository.findByTeacherId(teacherId));
    }

    // POST create course
    @PostMapping("/teacher/{teacherId}")
    public ResponseEntity<?> createCourse(@PathVariable Long teacherId, @RequestBody Course courseRequest) {
        Optional<User> teacherOpt = userRepository.findById(teacherId);
        if (teacherOpt.isPresent()) {
            Course course = new Course();
            course.setTitle(courseRequest.getTitle());
            course.setDescription(courseRequest.getDescription());
            course.setCategory(courseRequest.getCategory());
            course.setTeacher(teacherOpt.get());
            course.setStatus(courseRequest.getStatus() != null ? courseRequest.getStatus() : "DRAFT");
            return ResponseEntity.ok(courseRepository.save(course));
        }
        return ResponseEntity.badRequest().body("Teacher not found");
    }

    // PUT update course
    @PutMapping("/{id}")
    public ResponseEntity<?> updateCourse(@PathVariable Long id, @RequestBody Course courseRequest) {
        Optional<Course> courseOpt = courseRepository.findById(id);
        if (courseOpt.isPresent()) {
            Course course = courseOpt.get();
            if (courseRequest.getTitle() != null) course.setTitle(courseRequest.getTitle());
            if (courseRequest.getDescription() != null) course.setDescription(courseRequest.getDescription());
            if (courseRequest.getCategory() != null) course.setCategory(courseRequest.getCategory());
            if (courseRequest.getStatus() != null) course.setStatus(courseRequest.getStatus());
            return ResponseEntity.ok(courseRepository.save(course));
        }
        return ResponseEntity.badRequest().body("Course not found");
    }

    // DELETE course
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteCourse(@PathVariable Long id) {
        if (!courseRepository.existsById(id)) {
            return ResponseEntity.badRequest().body("Course not found");
        }
        courseRepository.deleteById(id);
        return ResponseEntity.ok("Course deleted successfully");
    }
}
