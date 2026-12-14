import Bar from "./Compontes/Bar";
import Forms from "./Compontes/forms";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-[940px] md:h-[600px] rounded-2xl shadow-lg p-4 flex flex-col md:flex-row gap-4">
        <div className="w-full md:w-[274px] shrink-0">
          <Bar CurrentStep={1} />
        </div>

        <div className="flex-1 px-4 md:px-16 py-6 md:py-8">
          <Forms />
        </div>
      </div>
    </div>
  );
}