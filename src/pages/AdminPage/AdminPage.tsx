import { useState, useEffect } from 'react';
import { Modal, Button, Form, Card, ListGroup } from 'react-bootstrap';
import { db, auth } from './firebaseconfig';
import { collection, addDoc, getDocs, Timestamp, doc, deleteDoc } from 'firebase/firestore';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import './AdminPage.css';
import { useNavigate } from "react-router-dom";
import { routes } from "../../navigation/routes";


export const AdminPage = () => {
  const navigate = useNavigate();
  interface ResourceType {
    readings: { name: string; url: string; id: string }[];
    videos: { name: string; url: string; id: string }[];
    manuals: { name: string; url: string; id: string }[];
    links: { name: string; url: string; id: string }[];
  }

  const [resources, setResources] = useState<ResourceType>({
    readings: [],
    videos: [],
    manuals: [],
    links: []
  });

  const [showAddModal, setShowAddModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(true);
  const [formData, setFormData] = useState({
    category: '',
    title: '',
    url: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const collections = {
    readings: collection(db, "reading"),
    videos: collection(db, "video"),
    manuals: collection(db, "manual"),
    links: collection(db, "url")
  };

  useEffect(() => {
    const checkLogin = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsLoggedIn(true);
        setShowLoginModal(false);
        loadResources();
      }
    });
    
    return () => checkLogin();
  }, []);

  const loadResources = async () => {
    const newResources = {...resources};
    
    for (const type in collections) {
      const collectionKey = type as keyof typeof collections;
      const snapshot = await getDocs(collections[collectionKey]);
      newResources[collectionKey] = snapshot.docs.map(doc => ({
        ...doc.data() as { name: string; url: string },
        id: doc.id
      }));
    }
    
    setResources(newResources);
  };

  const handleAddResource = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!formData.category || !formData.title || !formData.url) {
      setError('Please fill all fields');
      return;
    }
    try {
      await addDoc(collections[formData.category as keyof typeof collections], {
        name: formData.title,
        url: formData.url,
        timeStamp: Timestamp.now()
      });
      setFormData({...formData, title: '', url: ''});
      setShowAddModal(false);
      loadResources();
    } catch (err) {
      setError('Failed to add resource');
    }
  };

  function promptDelete(collectionName: string, id: string){
    const answer = window.confirm("Are you sure you want to DELETE?")
    if(answer){
      handleDelete(collectionName , id);
    }

  }

  const handleDelete = async (collectionName: string, id: string) => {
    try {
      const collectionMap: Record<string, string> = {
        readings: "reading",
        videos: "video",
        manuals: "manual",
        links: "url"
      };
      
      const correctCollectionName = collectionMap[collectionName] || collectionName;
      await deleteDoc(doc(db, correctCollectionName, id));
      loadResources();
    } catch (err) {
      setError('Failed to delete resource');
    }
  };

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, formData.email, formData.password);
      setShowLoginModal(false);
      setError('');
    } catch (err) {
      setError('Wrong email or password');
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setIsLoggedIn(false);
    setShowLoginModal(true);
  };

  const handleInputChange = (e: React.ChangeEvent<any>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (!isLoggedIn) {
    return (
      <Modal show={showLoginModal} centered>
        <Modal.Header>
          <Modal.Title>Admin Login</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleLogin}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            {error && <p className="text-danger">{error}</p>}
            <Button type="submit" className="w-100">Login</Button>
                <button
                       onClick={() =>
                         navigate(
                           routes.find((route) => route.path === "/dashboard")?.path || "/"
                         )
                       }
                     >
                       Back
                     </button>
          </Form>
        </Modal.Body>
      </Modal>
    );
  }

  return (
    <div className="admin-page">
      <header className="admin-header">
        <h1>Admin Dashboard</h1>
        <div>
          <button onClick={() => navigate(routes.find(route => route.path === "/dashboard")?.path || "/")}>
                Go Back
          </button>
          <Button onClick={() => setShowAddModal(true)} className="me-2">
            Add Resource
          </Button>
          <Button variant="danger" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </header>

      <div className="resource-sections">
        {Object.entries(resources).map(([type, items]) => (
          <Card key={type} className="resource-card">
            <Card.Header>{type.charAt(0).toUpperCase() + type.slice(1)}</Card.Header>
            <Card.Body>
              <ListGroup>
                {(items as { name: string; url: string; id: string }[]).map((item, i) => (
                  <ListGroup.Item key={i}>
                    <a href={item.url} target="_blank" rel="noreferrer">
                      {item.name}
                    </a>
                    <Button 
                      variant="danger" 
                      size="sm" 
                      onClick={() => promptDelete(type, item.id)}
                      className="ms-2"
                    >
                      Delete
                    </Button>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>
        ))}
      </div>
      <Modal show={showAddModal} onHide={() => setShowAddModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Resource</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleAddResource}>
            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Select 
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
              >
                <option value="">Select category</option>
                <option value="readings">Readings</option>
                <option value="videos">Videos</option>
                <option value="manuals">Manuals</option>
                <option value="links">Links</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>URL</Form.Label>
              <Form.Control
                type="url"
                name="url"
                value={formData.url}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            {error && <p className="text-danger">{error}</p>}
            <Button type="submit">Add Resource</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};