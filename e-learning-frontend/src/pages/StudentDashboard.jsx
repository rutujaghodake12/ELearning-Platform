import React, { useState } from 'react';
import {
  Container, Row, Col, Card, ProgressBar, Badge,
  Button, Navbar, Nav, Modal, ListGroup, Tab, Tabs
} from 'react-bootstrap';
import { enrolledCourses, exploreCourses } from '../data/coursesData';

const StudentDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedLecture, setSelectedLecture] = useState(null);
  const [showPlayer, setShowPlayer] = useState(false);
  const [showExplore, setShowExplore] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/login';
  };

  const openCourse = (course) => {
    setSelectedCourse(course);
    const nextLecture = course.lectures.find(l => !l.done) || course.lectures[0];
    setSelectedLecture(nextLecture);
    setShowPlayer(true);
    setShowExplore(false);
  };

  const openExploreCourse = (course) => {
    setSelectedCourse({ ...course, progress: 0, totalLectures: course.lectures.length, completedLectures: 0 });
    setSelectedLecture(course.lectures[0]);
    setShowPlayer(true);
    setShowExplore(false);
  };

  const selectLecture = (lecture) => setSelectedLecture(lecture);

  const categories = ['all', ...new Set(exploreCourses.map(c => c.category))];
  const filteredCourses = activeTab === 'all'
    ? exploreCourses
    : exploreCourses.filter(c => c.category === activeTab);

  return (
    <div>
      {/* Navbar */}
      <Navbar bg="dark" variant="dark" expand="lg" className="px-4 py-3">
        <Navbar.Brand href="#">
          <strong>🎓 EduLearn</strong> &nbsp;
          <Badge bg="info">Student</Badge>
        </Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse className="justify-content-end">
          <Nav className="align-items-center">
            <Navbar.Text className="me-3 text-white">👤 {user.name || 'Student'}</Navbar.Text>
            <Button variant="outline-light" size="sm" onClick={handleLogout}>Logout</Button>
          </Nav>
        </Navbar.Collapse>
      </Navbar>

      <Container fluid className="py-4 px-4" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
        {/* Welcome Banner */}
        <Card className="border-0 shadow-sm mb-4 text-white"
          style={{ background: 'linear-gradient(135deg, #0d6efd, #0dcaf0)' }}>
          <Card.Body className="px-4 py-4">
            <h4 className="fw-bold mb-1">Welcome back, {user.name || 'Student'}! 👋</h4>
            <p className="mb-0 opacity-75">You have {enrolledCourses.length} courses in progress. Keep learning!</p>
          </Card.Body>
        </Card>

        {/* Stats */}
        <Row className="g-3 mb-4">
          {[
            { label: 'Enrolled', value: enrolledCourses.length, emoji: '📘' },
            { label: 'Completed', value: 0, emoji: '✅' },
            { label: 'Hours Spent', value: '12h', emoji: '⏱️' },
            { label: 'Certificates', value: 0, emoji: '🏆' },
          ].map((stat, i) => (
            <Col md={3} key={i}>
              <Card className="border-0 shadow-sm text-center py-2">
                <Card.Body>
                  <div className="fs-2">{stat.emoji}</div>
                  <div className="fw-bold fs-4">{stat.value}</div>
                  <div className="text-muted small">{stat.label}</div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* My Courses */}
        <h5 className="fw-bold mb-3">📚 My Courses</h5>
        <Row className="g-4">
          {enrolledCourses.map(course => (
            <Col md={4} key={course.id}>
              <Card className="border-0 shadow-sm h-100">
                <Card.Body className="p-4">
                  <div className="d-flex align-items-center mb-3">
                    <div className={`bg-${course.color} bg-opacity-10 rounded-circle p-2 me-3`}
                      style={{ width: 50, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontSize: '1.5rem' }}>{course.emoji}</span>
                    </div>
                    <div>
                      <Badge bg={course.color} className="mb-1">{course.category}</Badge>
                      <h6 className="mb-0 fw-bold" style={{ fontSize: '0.9rem' }}>{course.title}</h6>
                    </div>
                  </div>
                  <p className="text-muted small mb-1">by {course.instructor}</p>
                  <p className="text-muted small mb-2">📖 {course.completedLectures}/{course.totalLectures} lectures</p>
                  <div className="d-flex justify-content-between mb-1">
                    <small className="text-muted">Progress</small>
                    <small className="fw-bold">{course.progress}%</small>
                  </div>
                  <ProgressBar variant={course.color} now={course.progress} className="mb-3" style={{ height: 8 }} />
                  <Button variant={`outline-${course.color}`} className="w-100 fw-semibold" onClick={() => openCourse(course)}>
                    ▶ Continue Learning
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}

          {/* Explore More Card */}
          <Col md={4}>
            <Card className="border-0 shadow-sm h-100 text-center"
              style={{ border: '2px dashed #dee2e6', cursor: 'pointer' }}
              onClick={() => setShowExplore(true)}>
              <Card.Body className="d-flex flex-column align-items-center justify-content-center p-4">
                <div className="fs-1 mb-3">🔍</div>
                <h6 className="fw-bold text-secondary">Browse More Courses</h6>
                <p className="text-muted small">{exploreCourses.length} courses available to explore</p>
                <Button variant="outline-primary" onClick={() => setShowExplore(true)}>Explore Now</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* ===== EXPLORE COURSES MODAL ===== */}
      <Modal show={showExplore} onHide={() => setShowExplore(false)} size="xl" centered>
        <Modal.Header closeButton className="bg-primary text-white">
          <Modal.Title>🔍 Explore All Courses</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ maxHeight: '75vh', overflowY: 'auto' }}>
          <Tabs activeKey={activeTab} onSelect={setActiveTab} className="mb-4">
            {categories.map(cat => (
              <Tab key={cat} eventKey={cat} title={cat === 'all' ? '🌐 All' : cat} />
            ))}
          </Tabs>
          <Row className="g-4">
            {filteredCourses.map(course => (
              <Col md={4} key={course.id}>
                <Card className="border-0 shadow-sm h-100">
                  <div className={`bg-${course.color} text-white p-3 rounded-top`}>
                    <div style={{ fontSize: '2rem' }}>{course.emoji}</div>
                    <h6 className="fw-bold mb-0 mt-2">{course.title}</h6>
                    <small className="opacity-75">by {course.instructor}</small>
                  </div>
                  <Card.Body className="p-3">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <Badge bg={course.color}>{course.category}</Badge>
                      <small className="text-warning fw-bold">⭐ {course.rating}</small>
                    </div>
                    <p className="text-muted small mb-2">📖 {course.lectures.length} lectures</p>
                    <ul className="list-unstyled mb-3">
                      {course.lectures.slice(0, 3).map(lec => (
                        <li key={lec.id} className="text-muted small mb-1">
                          <span className="me-1">▶</span>{lec.title}
                        </li>
                      ))}
                      {course.lectures.length > 3 && (
                        <li className="text-primary small">+{course.lectures.length - 3} more lectures...</li>
                      )}
                    </ul>
                    <Button variant={course.color} className="w-100 fw-bold" onClick={() => openExploreCourse(course)}>
                      🚀 Start Course
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowExplore(false)}>Close</Button>
        </Modal.Footer>
      </Modal>

      {/* ===== LECTURE PLAYER MODAL ===== */}
      <Modal show={showPlayer} onHide={() => setShowPlayer(false)} size="xl" centered fullscreen="lg-down">
        <Modal.Header closeButton className="bg-dark text-white py-2">
          <Modal.Title style={{ fontSize: '1rem' }}>
            {selectedCourse?.emoji} {selectedCourse?.title}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-0">
          {selectedCourse && selectedLecture && (
            <Row className="g-0" style={{ minHeight: '70vh' }}>
              <Col lg={8} className="bg-black">
                <div style={{ position: 'relative', paddingTop: '56.25%' }}>
                  <iframe
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                    src={`https://www.youtube.com/embed/${selectedLecture.videoId}?autoplay=1&rel=0`}
                    title={selectedLecture.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="p-3 bg-dark text-white">
                  <h6 className="mb-1 fw-bold">{selectedLecture.title}</h6>
                  <small className="text-secondary">
                    Lecture {selectedLecture.id} of {selectedCourse.lectures.length} · ⏱ {selectedLecture.duration}
                  </small>
                </div>
              </Col>
              <Col lg={4} style={{ overflowY: 'auto', maxHeight: '75vh' }}>
                <div className="p-3 bg-light border-bottom">
                  <h6 className="fw-bold mb-0">📋 Course Content</h6>
                  <small className="text-muted">{selectedCourse.lectures.length} lectures</small>
                </div>
                <ListGroup variant="flush">
                  {selectedCourse.lectures.map(lecture => (
                    <ListGroup.Item key={lecture.id} action
                      active={selectedLecture?.id === lecture.id}
                      onClick={() => selectLecture(lecture)}
                      className="d-flex align-items-start py-3"
                      style={{
                        cursor: 'pointer',
                        borderLeft: lecture.done
                          ? '4px solid #198754'
                          : selectedLecture?.id === lecture.id
                            ? '4px solid #0d6efd'
                            : '4px solid transparent'
                      }}>
                      <span className="me-2 mt-1" style={{ fontSize: '1.1rem' }}>
                        {lecture.done ? '✅' : selectedLecture?.id === lecture.id ? '▶️' : '⭕'}
                      </span>
                      <div style={{ flex: 1 }}>
                        <div className="fw-semibold" style={{ fontSize: '0.85rem', lineHeight: 1.3 }}>
                          {lecture.id}. {lecture.title}
                        </div>
                        <small className="text-muted">⏱ {lecture.duration}</small>
                      </div>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Col>
            </Row>
          )}
        </Modal.Body>
        <Modal.Footer className="py-2 bg-light">
          <div className="me-auto small text-muted">📺 Powered by YouTube · Real course content</div>
          {selectedLecture && selectedCourse && selectedLecture.id < selectedCourse.lectures.length && (
            <Button variant="primary" size="sm" onClick={() => {
              const next = selectedCourse.lectures.find(l => l.id === selectedLecture.id + 1);
              if (next) selectLecture(next);
            }}>
              Next Lecture ▶
            </Button>
          )}
          <Button variant="secondary" size="sm" onClick={() => setShowPlayer(false)}>Close</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default StudentDashboard;
