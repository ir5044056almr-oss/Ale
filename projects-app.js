class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Algo salió mal</h1>
            <button onClick={() => window.location.reload()} className="px-6 py-2 bg-[var(--primary-color)] text-white rounded-lg">
              Recargar Página
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function ProjectsApp() {
  try {
    const [user, setUser] = React.useState(null);

    React.useEffect(() => {
      const currentUser = getCurrentUser();
      if (!currentUser) {
        window.location.href = 'index.html';
      } else {
        setUser(currentUser);
      }
    }, []);

    if (!user) return null;

    const projects = [
      { id: 1, name: 'Sistema de Ventas', status: 'En Progreso', progress: 75, team: 5, dueDate: '2025-02-15' },
      { id: 2, name: 'Aplicación Móvil', status: 'En Progreso', progress: 45, team: 3, dueDate: '2025-03-20' },
      { id: 3, name: 'Portal Web', status: 'Completado', progress: 100, team: 4, dueDate: '2024-12-30' },
      { id: 4, name: 'Sistema ERP', status: 'Planificación', progress: 15, team: 6, dueDate: '2025-05-10' }
    ];

    return (
      <div className="flex h-screen bg-gray-50" data-name="projects-app" data-file="projects-app.js">
        <Sidebar user={user} />
        
        <div className="flex-1 flex flex-col overflow-hidden ml-[var(--sidebar-width)]">
          <Topbar user={user} />
          
          <main className="flex-1 overflow-y-auto p-6">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900">Proyectos</h1>
              <p className="text-gray-600 mt-1">Gestiona todos tus proyectos activos</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map(project => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </main>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ProjectsApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <ProjectsApp />
  </ErrorBoundary>
);