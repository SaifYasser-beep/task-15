export default function Step1Personal() {
  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Personal info</h1>
        <p className="text-slate-400 mt-2 mb-6 text-sm">
          Please provide your name, email address, and phone number.
        </p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-800 mb-1">
              Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-slate-900 font-medium focus:outline-none focus:border-indigo-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-800 mb-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-slate-900 font-medium focus:outline-none focus:border-indigo-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-800 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="Enter your phone number"
              className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-slate-900 font-medium focus:outline-none focus:border-indigo-600"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end mt-8">
        <button className="bg-slate-900 hover:bg-slate-800 text-white font-medium px-6 py-3 rounded-lg transition-colors cursor-pointer">
          Next Step
        </button>
      </div>
    </div>
  );
}