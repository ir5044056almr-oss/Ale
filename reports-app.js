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

function ReportsApp() {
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

    return (
      <div className="flex h-screen bg-gray-50" data-name="reports-app" data-file="reports-app.js">
        <Sidebar user={user} />
        
        <div className="flex-1 flex flex-col overflow-hidden ml-[var(--sidebar-width)]">
          <Topbar user={user} />
          
          <main className="flex-1 overflow-y-auto p-6">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900">Reportes</h1>
              <p className="text-gray-600 mt-1">Análisis y estadísticas del sistema</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <ReportCard title="Tasa de Finalización" value="87%" icon="check-circle" color="green" />
              <ReportCard title="Eficiencia del Equipo" value="92%" icon="trending-up" color="blue" />
              <ReportCard title="Proyectos a Tiempo" value="75%" icon="clock" color="orange" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <BarChart />
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Resumen Mensual</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-600">Proyectos Completados</span>
                    <span className="font-bold text-gray-900">8</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-600">Tareas Finalizadas</span>
                    <span className="font-bold text-gray-900">142</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-gray-600">Horas Trabajadas</span>
                    <span className="font-bold text-gray-900">1,240</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-gray-600">Satisfacción del Cliente</span>
                    <span className="font-bold text-gray-900">4.8/5</span>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ReportsApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <ReportsApp />
  </ErrorBoundary>
);