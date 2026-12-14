import sideImg from "../assets/StepSide.svg";

<div className="w-full h-full bg-indigo-600 bg-cover bg-center bg-no-repeat rounded-xl p-8 flex flex-col gap-8"
     style={{ backgroundImage: `url(${sideImg})` }}></div>
const step = [
  { id: 1, title: "YOUR INFO" },
  { id: 2, title: "SELECT PLAN" },
  { id: 3, title: "ADD-ONS" },
  { id: 4, title: "SUMMARY" },
];

export default function Bar({ CurrentStep = 1 }) {
  return (
    <div className="w-full h-full bg-indigo-600  bg-cover bg-center bg-no-repeat rounded-xl p-10 text-white flex flex-col gap-4">
      {step.map((item) => (
        <div key={item.id} className="flex items-center gap-4">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold border ${
              CurrentStep === item.id
                ? "bg-sky-200 text-slate-900 border-sky-200"
                : "text-white border-white"
            }`}
          >
            {item.id}
          </div>
          <div>
            <p className="text-xs text-indigo-200">STEP {item.id}</p>
            <p className="text-sm font-bold tracking-wider">{item.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
}