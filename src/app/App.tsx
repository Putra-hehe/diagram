import UseCaseDiagram from './components/UseCaseDiagram';
import ActivityDiagram from './components/ActivityDiagram';
import StateDiagram from './components/StateDiagram';
import ClassDiagram from './components/ClassDiagram';
import SequenceDiagram from './components/SequenceDiagram';

export default function App() {
  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-[1400px] mx-auto space-y-16">
        <h1 className="text-3xl font-bold text-center mb-12">
          Diagram UML - Sistem Pemesanan Makanan Kantin Online
        </h1>

        <UseCaseDiagram />
        <ActivityDiagram />
        <StateDiagram />
        <ClassDiagram />
        <SequenceDiagram />
      </div>
    </div>
  );
}