import React, { useState, useEffect } from 'react';
import {
  Container, Row, Col, Card, Table, Badge, Button,
  Navbar, Nav, Modal, Form, Alert, Spinner
} from 'react-bootstrap';
import api from '../services/api';

const AdminDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  // State
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');


  // Add User Modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'STUDENT' });
  const [addLoading, setAddLoading] = useState(false);

  // View User Modal
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // Delete confirmation
  const [deleteLoading, setDeleteLoading] = useState(null);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/login';
  };

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const [usersRes, coursesRes] = await Promise.all([
        api.get('/admin/users'),
        api.get('/courses'),
      ]);
      setUsers(usersRes.data);
      setCourses(coursesRes.data);
    } catch (err) {
      setError('Failed to load data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);


  // Handle Add User
  const handleAddUser = async (e) => {
    e.preventDefault();
    setAddLoading(true);
    try {
      await api.post('/auth/register', newUser);
      setSuccess('User created successfully!');
      setShowAddModal(false);
      setNewUser({ name: '', email: '', password: '', role: 'STUDENT' });
      fetchUsers(); // Refresh list
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data || 'Failed to create user.');
    } finally {
      setAddLoading(false);
    }
  };

  // Handle View User
  const handleViewUser = (u) => {
    setSelectedUser(u);
    setShowViewModal(true);
  };

  // Handle Delete User
  const handleDeleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    setDeleteLoading(id);
    try {
      await api.delete(`/admin/users/${id}`);
      setSuccess('User deleted successfully!');
      setUsers(users.filter(u => u.id !== id));
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to delete user.');
    } finally {
      setDeleteLoading(null);
    }
  };

  const getRoleBadgeColor = (role) => {
    if (role === 'ADMIN') return 'danger';
    if (role === 'TEACHER') return 'warning';
    return 'info';
  };

  return (
    <div>
      {/* Navbar */}
      <Navbar bg="dark" variant="dark" expand="lg" className="px-4 py-3">
        <Navbar.Brand href="#">
          <strong>🎓 EduLearn</strong> &nbsp;
          <Badge bg="danger">Admin</Badge>
        </Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse className="justify-content-end">
          <Nav>
            <Navbar.Text className="me-3 text-white">👤 {user.name || 'Admin'}</Navbar.Text>
            <Button variant="outline-light" size="sm" onClick={handleLogout}>Logout</Button>
          </Nav>
        </Navbar.Collapse>
      </Navbar>

      <Container fluid className="py-4 px-4" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
        <h4 className="fw-bold mb-4 text-dark">📊 Admin Dashboard</h4>

        {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
        {success && <Alert variant="success" dismissible onClose={() => setSuccess('')}>{success}</Alert>}

        {/* Stats Cards */}
        <Row className="g-4 mb-4">
          <Col md={4}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Body className="d-flex align-items-center p-4">
                <div className="bg-primary bg-opacity-10 rounded-circle p-3 me-3">
                  <span style={{ fontSize: '1.8rem' }}>👥</span>
                </div>
                <div>
                  <div className="text-muted small fw-semibold">TOTAL USERS</div>
                  <div className="fs-2 fw-bold text-primary">{users.length}</div>
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Body className="d-flex align-items-center p-4">
                <div className="bg-warning bg-opacity-10 rounded-circle p-3 me-3">
                  <span style={{ fontSize: '1.8rem' }}>🧑‍🏫</span>
                </div>
                <div>
                  <div className="text-muted small fw-semibold">TEACHERS</div>
                  <div className="fs-2 fw-bold text-warning">{users.filter(u => u.role === 'TEACHER').length}</div>
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Body className="d-flex align-items-center p-4">
                <div className="bg-success bg-opacity-10 rounded-circle p-3 me-3">
                  <span style={{ fontSize: '1.8rem' }}>📚</span>
                </div>
                <div>
                  <div className="text-muted small fw-semibold">TOTAL COURSES</div>
                  <div className="fs-2 fw-bold text-success">{courses.length}</div>
                  <div className="text-muted" style={{fontSize:'0.75rem'}}>{courses.filter(c=>c.status==='PUBLISHED').length} published</div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Users Table */}
        <Card className="border-0 shadow-sm">
          <Card.Header className="bg-white border-bottom d-flex justify-content-between align-items-center py-3">
            <h6 className="mb-0 fw-bold">👤 All Users</h6>
            <Button variant="primary" size="sm" onClick={() => setShowAddModal(true)}>
              + Add User
            </Button>
          </Card.Header>
          <Card.Body className="p-0">
            {loading ? (
              <div className="text-center py-5">
                <Spinner animation="border" variant="primary" />
                <p className="mt-2 text-muted">Loading users...</p>
              </div>
            ) : users.length === 0 ? (
              <div className="text-center py-5 text-muted">No users found.</div>
            ) : (
              <Table hover responsive className="mb-0">
                <thead className="table-light">
                  <tr>
                    <th className="px-4 py-3">#</th>
                    <th className="py-3">Name</th>
                    <th className="py-3">Email</th>
                    <th className="py-3">Role</th>
                    <th className="py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u, idx) => (
                    <tr key={u.id}>
                      <td className="px-4 py-3">{idx + 1}</td>
                      <td className="py-3 fw-semibold">{u.name}</td>
                      <td className="py-3 text-muted">{u.email}</td>
                      <td className="py-3">
                        <Badge bg={getRoleBadgeColor(u.role)}>{u.role}</Badge>
                      </td>
                      <td className="py-3">
                        <Button
                          variant="outline-primary"
                          size="sm"
                          className="me-2"
                          onClick={() => handleViewUser(u)}
                        >
                          View
                        </Button>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          disabled={deleteLoading === u.id}
                          onClick={() => handleDeleteUser(u.id)}
                        >
                          {deleteLoading === u.id ? <Spinner size="sm" animation="border" /> : 'Delete'}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </Card.Body>
        </Card>
      </Container>

      {/* ===== ADD USER MODAL ===== */}
      <Modal show={showAddModal} onHide={() => setShowAddModal(false)} centered>
        <Modal.Header closeButton className="bg-primary text-white">
          <Modal.Title>➕ Add New User</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleAddUser}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter full name"
                value={newUser.name}
                onChange={e => setNewUser({ ...newUser, name: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email Address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                value={newUser.email}
                onChange={e => setNewUser({ ...newUser, email: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter password"
                value={newUser.password}
                onChange={e => setNewUser({ ...newUser, password: e.target.value })}
                required
                minLength={6}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Role</Form.Label>
              <Form.Select
                value={newUser.role}
                onChange={e => setNewUser({ ...newUser, role: e.target.value })}
              >
                <option value="STUDENT">Student</option>
                <option value="TEACHER">Teacher</option>
                <option value="ADMIN">Admin</option>
              </Form.Select>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button variant="primary" type="submit" disabled={addLoading}>
              {addLoading ? <><Spinner size="sm" animation="border" className="me-1" /> Creating...</> : 'Create User'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* ===== VIEW USER MODAL ===== */}
      <Modal show={showViewModal} onHide={() => setShowViewModal(false)} centered>
        <Modal.Header closeButton className="bg-dark text-white">
          <Modal.Title>👤 User Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedUser && (
            <div>
              <div className="text-center mb-4">
                <div
                  className="rounded-circle bg-primary text-white d-inline-flex align-items-center justify-content-center fw-bold fs-3 mb-2"
                  style={{ width: '80px', height: '80px' }}
                >
                  {selectedUser.name?.charAt(0).toUpperCase()}
                </div>
                <h5 className="fw-bold mb-1">{selectedUser.name}</h5>
                <Badge bg={getRoleBadgeColor(selectedUser.role)} className="px-3 py-1">{selectedUser.role}</Badge>
              </div>
              <Table bordered size="sm">
                <tbody>
                  <tr>
                    <td className="fw-semibold text-muted" style={{ width: '35%' }}>ID</td>
                    <td>{selectedUser.id}</td>
                  </tr>
                  <tr>
                    <td className="fw-semibold text-muted">Name</td>
                    <td>{selectedUser.name}</td>
                  </tr>
                  <tr>
                    <td className="fw-semibold text-muted">Email</td>
                    <td>{selectedUser.email}</td>
                  </tr>
                  <tr>
                    <td className="fw-semibold text-muted">Role</td>
                    <td>{selectedUser.role}</td>
                  </tr>
                </tbody>
              </Table>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowViewModal(false)}>Close</Button>
          <Button
            variant="danger"
            onClick={() => {
              setShowViewModal(false);
              handleDeleteUser(selectedUser.id);
            }}
          >
            Delete User
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default AdminDashboard;
