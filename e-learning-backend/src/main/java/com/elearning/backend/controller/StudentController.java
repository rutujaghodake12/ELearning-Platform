package com.elearning.backend.controller;

import com.elearning.backend.model.Course;
import com.elearning.backend.model.Enrollment;
import com.elearning.backend.model.User;
import com.elearning.backend.repository.CourseRepository;
import com.elearning.backend.repository.EnrollmentRepository;
import com.elearning.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/student")
public class StudentController {

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/{studentId}/enroll/{courseId}")
    public ResponseEntity<?> enrollInCourse(@PathVariable Long studentId, @PathVariable Long courseId) {
        Optional<User> studentOpt = userRepository.findById(studentId);
        Optional<Course> courseOpt = courseRepository.findById(courseId);

        if(studentOpt.isPresent() && courseOpt.isPresent()) {
            // Check if already enrolled
            if(enrollmentRepository.findByStudentIdAndCourseId(studentId, courseId).isPresent()) {
                return ResponseEntity.badRequest().body("Already enrolled in this course");
            }

            Enrollment enrollment = new Enrollment();
            enrollment.setStudent(studentOpt.get());
            enrollment.setCourse(courseOpt.get());
            enrollment.setProgress(0);

            return ResponseEntity.ok(enrollmentRepository.save(enrollment));
        }
        return ResponseEntity.badRequest().body("Student or Course not found");
    }

    @GetMapping("/{studentId}/enrollments")
    public ResponseEntity<List<Enrollment>> getStudentEnrollments(@PathVariable Long studentId) {
        return ResponseEntity.ok(enrollmentRepository.findByStudentId(studentId));
    }
}
