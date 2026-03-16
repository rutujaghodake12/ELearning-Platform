import React, { useState, useEffect } from 'react';
import {
  Container, Row, Col, Card, Table, Badge, Button,
  Navbar, Nav, Modal, Form, Alert, Spinner, ListGroup
} from 'react-bootstrap';
import api from '../services/api';
import { allCatalogCourses } from '../data/coursesData';

const TeacherDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const [dbCourses, setDbCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Create / Edit modal
  const [showModal, setShowModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [formData, setFormData] = useState({ title: '', description: '', category: '', status: 'DRAFT' });
  const [saving, setSaving] = useState(false);

  // Lecture preview modal (for catalog courses)
  const [showPreview, setShowPreview] = useState(false);
  const [previewCourse, setPreviewCourse] = useState(null);
  const [selectedLecture, setSelectedLecture] = useState(null);

  const [deleteLoading, setDeleteLoading] = useState(null);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/login';
  };

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/courses/teacher/${user.id}`);
      setDbCourses(res.data);
    } catch {
      // silently fail - may be a new teacher with no courses
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user.id) fetchCourses();
    else setLoading(false);
  }, []);

  const openCreate = () => {
    setEditingCourse(null);
    setFormData({ title: '', description: '', category: '', status: 'DRAFT' });
    setShowModal(true);
  };

  const openEdit = (course) => {
    setEditingCourse(course);
    setFormData({ title: course.title, description: course.description || '', category: course.category, status: course.status });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editingCourse) {
        await api.put(`/courses/${editingCourse.id}`, formData);
        setSuccess('Course updated successfully!');
      } else {
        await api.post(`/courses/teacher/${user.id}`, formData);
        setSuccess('Course created successfully!');
      }
      setShowModal(false);
      fetchCourses();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data || 'Failed to save course.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (courseId) => {
    if (!window.confirm('Delete this course?')) return;
    setDeleteLoading(courseId);
    try {
      await api.delete(`/courses/${courseId}`);
      setSuccess('Course deleted!');
      setDbCourses(dbCourses.filter(c => c.id !== courseId));
      setTimeout(() => setSuccess(''), 3000);
    } catch {
      setError('Failed to delete course.');
    } finally {
      setDeleteLoading(null);
    }
  };

  const openPreview = (course) => {
    setPreviewCourse(course);
    setSelectedLecture(course.lectures[0]);
    setShowPreview(true);
  };

  const getStatusBadge = (status) =>
    status === 'PUBLISHED'
      ? <Badge bg="success">Published</Badge>
      : <Badge bg="secondary">Draft</Badge>;

  // Combine DB courses + catalog courses for display
  const allCourses = [...dbCourses, ...allCatalogCourses];

  return (
    <div>
      {/* Navbar */}
      <Navbar bg="dark" variant="dark" expand="lg" className="px-4 py-3">
        <Navbar.Brand href="#">
          <strong>🎓 EduLearn</strong> &nbsp;
          <Badge bg="warning" text="dark">Teacher</Badge>
        </Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse className="justify-content-end">
          <Nav>
            <Navbar.Text className="me-3 text-white">👤 {user.name || 'Teacher'}</Navbar.Text>
            <Button variant="outline-light" size="sm" onClick={handleLogout}>Logout</Button>
          </Nav>
        </Navbar.Collapse>
      </Navbar>

      <Container fluid className="py-4 px-4" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="fw-bold text-dark mb-0">🏫 Teacher Portal</h4>
          <Button variant="primary" onClick={openCreate}>+ Create New Course</Button>
        </div>

        {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
        {success && <Alert variant="success" dismissible onClose={() => setSuccess('')}>{success}</Alert>}

        {/* Stats */}
        <Row className="g-4 mb-4">
          <Col md={4}>
            <Card className="border-0 shadow-sm text-center py-3">
              <Card.Body>
                <div className="fs-1">📖</div>
                <div className="fs-3 fw-bold text-primary">{allCourses.length}</div>
                <div className="text-muted">Total Courses</div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="border-0 shadow-sm text-center py-3">
              <Card.Body>
                <div className="fs-1">✅</div>
                <div className="fs-3 fw-bold text-success">
                  {allCourses.filter(c => c.status === 'PUBLISHED').length}
                </div>
                <div className="text-muted">Published</div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="border-0 shadow-sm text-center py-3">
              <Card.Body>
                <div className="fs-1">🎬</div>
                <div className="fs-3 fw-bold text-info">
                  {allCatalogCourses.reduce((acc, c) => acc + c.lectures.length, 0)}
                </div>
                <div className="text-muted">Total Lectures</div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Courses Table */}
        <Card className="border-0 shadow-sm">
          <Card.Header className="bg-white border-bottom py-3">
            <h6 className="mb-0 fw-bold">📚 All Courses</h6>
          </Card.Header>
          <Card.Body className="p-0">
            {loading ? (
              <div className="text-center py-5">
                <Spinner animation="border" variant="primary" />
              </div>
            ) : (
              <Table hover responsive className="mb-0">
                <thead className="table-light">
                  <tr>
                    <th className="px-4 py-3">#</th>
                    <th className="py-3">Course Title</th>
                    <th className="py-3">Instructor</th>
                    <th className="py-3">Category</th>
                    <th className="py-3">Lectures</th>
                    <th className="py-3">Status</th>
                    <th className="py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {allCourses.map((course, idx) => {
                    const isDbCourse = !!course.createdAt || (course.teacher !== undefined);
                    return (
                      <tr key={`${isDbCourse ? 'db' : 'cat'}-${course.id}`}>
                        <td className="px-4 py-3 text-muted">{idx + 1}</td>
                        <td className="py-3">
                          <div className="fw-semibold">
                            {course.emoji && <span className="me-1">{course.emoji}</span>}
                            {course.title}
                          </div>
                          {course.description && (
                            <small className="text-muted">
                              {course.description.substring(0, 55)}{course.description.length > 55 ? '…' : ''}
                            </small>
                          )}
                        </td>
                        <td className="py-3 text-muted small">{course.instructor || (course.teacher?.name) || user.name}</td>
                        <td className="py-3"><Badge bg="info">{course.category}</Badge></td>
                        <td className="py-3 text-center">
                          {course.lectures ? (
                            <Badge bg="primary" pill>{course.lectures.length}</Badge>
                          ) : '—'}
                        </td>
                        <td className="py-3">{getStatusBadge(course.status || 'PUBLISHED')}</td>
                        <td className="py-3">
                          {course.lectures && (
                            <Button variant="outline-success" size="sm" className="me-1" onClick={() => openPreview(course)}>
                              ▶ Preview
                            </Button>
                          )}
                          {isDbCourse && (
                            <>
                              <Button variant="outline-primary" size="sm" className="me-1" onClick={() => openEdit(course)}>✏️</Button>
                              <Button variant="outline-danger" size="sm" disabled={deleteLoading === course.id}
                                onClick={() => handleDelete(course.id)}>
                                {deleteLoading === course.id ? <Spinner size="sm" animation="border" /> : '🗑'}
                              </Button>
                            </>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </Table>
            )}
          </Card.Body>
        </Card>
      </Container>

      {/* ===== CREATE / EDIT MODAL ===== */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton className={editingCourse ? 'bg-warning' : 'bg-primary text-white'}>
          <Modal.Title>{editingCourse ? '✏️ Edit Course' : '➕ Create New Course'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            {error && <Alert variant="danger">{error}</Alert>}
            <Form.Group className="mb-3">
              <Form.Label>Course Title <span className="text-danger">*</span></Form.Label>
              <Form.Control type="text" placeholder="e.g. Introduction to React"
                value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={3} placeholder="What will students learn?"
                value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Category <span className="text-danger">*</span></Form.Label>
              <Form.Select value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} required>
                <option value="">-- Select a category --</option>
                {['Technology','Data Science','Design','Business','Programming','AI / ML','DevOps','Mobile','Security','Mathematics','Other'].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })}>
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
              </Form.Select>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button variant={editingCourse ? 'warning' : 'primary'} type="submit" disabled={saving}>
              {saving ? <><Spinner size="sm" animation="border" className="me-1" />Saving...</> : editingCourse ? 'Save Changes' : 'Create Course'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* ===== LECTURE PREVIEW MODAL ===== */}
      <Modal show={showPreview} onHide={() => setShowPreview(false)} size="xl" centered fullscreen="lg-down">
        <Modal.Header closeButton className="bg-dark text-white py-2">
          <Modal.Title style={{ fontSize: '1rem' }}>
            {previewCourse?.emoji} {previewCourse?.title} — Lecture Preview
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-0">
          {previewCourse && selectedLecture && (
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
                    Lecture {selectedLecture.id} of {previewCourse.lectures.length} · ⏱ {selectedLecture.duration}
                  </small>
                </div>
              </Col>
              <Col lg={4} style={{ overflowY: 'auto', maxHeight: '75vh' }}>
                <div className="p-3 bg-light border-bottom">
                  <h6 className="fw-bold mb-0">📋 Lectures</h6>
                  <small className="text-muted">{previewCourse.lectures.length} total</small>
                </div>
                <ListGroup variant="flush">
                  {previewCourse.lectures.map(lec => (
                    <ListGroup.Item key={lec.id} action active={selectedLecture?.id === lec.id}
                      onClick={() => setSelectedLecture(lec)}
                      className="d-flex align-items-start py-3"
                      style={{ cursor: 'pointer', borderLeft: selectedLecture?.id === lec.id ? '4px solid #0d6efd' : '4px solid transparent' }}>
                      <span className="me-2">{selectedLecture?.id === lec.id ? '▶️' : '⭕'}</span>
                      <div>
                        <div className="fw-semibold" style={{ fontSize: '0.85rem' }}>{lec.id}. {lec.title}</div>
                        <small className="text-muted">⏱ {lec.duration}</small>
                      </div>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Col>
            </Row>
          )}
        </Modal.Body>
        <Modal.Footer className="bg-light py-2">
          {selectedLecture && previewCourse && selectedLecture.id < previewCourse.lectures.length && (
            <Button size="sm" variant="primary"
              onClick={() => setSelectedLecture(previewCourse.lectures.find(l => l.id === selectedLecture.id + 1))}>
              Next ▶
            </Button>
          )}
          <Button size="sm" variant="secondary" onClick={() => setShowPreview(false)}>Close</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default TeacherDashboard;
