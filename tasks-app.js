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

function TasksApp() {
  try {
    const [user, setUser] = React.useState(null);
    const [tasks, setTasks] = React.useState([
      { id: 1, title: 'Diseñar interfaz de usuario', priority: 'Alta', status: 'pending', assignee: 'María', dueDate: '2025-01-05' },
      { id: 2, title: 'Implementar API REST', priority: 'Media', status: 'in_progress', assignee: 'Carlos', dueDate: '2025-01-10' },
      { id: 3, title: 'Revisar código de seguridad', priority: 'Alta', status: 'pending', assignee: 'Ana', dueDate: '2025-01-03' },
      { id: 4, title: 'Actualizar documentación', priority: 'Baja', status: 'completed', assignee: 'Juan', dueDate: '2024-12-28' },
      { id: 5, title: 'Optimizar base de datos', priority: 'Media', status: 'in_progress', assignee: 'Roberto', dueDate: '2025-01-08' }
    ]);

    React.useEffect(() => {
      const currentUser = getCurrentUser();
      if (!currentUser) {
        window.location.href = 'index.html';
      } else {
        setUser(currentUser);
      }
    }, []);

    const toggleTask = (id) => {
      setTasks(tasks.map(task => 
        task.id === id ? { ...task, status: task.status === 'completed' ? 'pending' : 'completed' } : task
      ));
    };

    if (!user) return null;

    return (
      <div className="flex h-screen bg-gray-50" data-name="tasks-app" data-file="tasks-app.js">
        <Sidebar user={user} />
        
        <div className="flex-1 flex flex-col overflow-hidden ml-[var(--sidebar-width)]">
          <Topbar user={user} />
          
          <main className="flex-1 overflow-y-auto p-6">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900">Tareas</h1>
              <p className="text-gray-600 mt-1">Organiza y completa tus tareas pendientes</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="divide-y divide-gray-200">
                {tasks.map(task => (
                  <TaskItem key={task.id} task={task} onToggle={toggleTask} />
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  } catch (error) {
    console.error('TasksApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <TasksApp />
  </ErrorBoundary>
);