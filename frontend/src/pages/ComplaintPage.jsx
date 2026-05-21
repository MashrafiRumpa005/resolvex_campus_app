import { useState } from 'react';
import { Link } from 'react-router-dom';

function ComplaintPage() {
  const [privacy, setPrivacy] = useState('Private');
  const [issueType, setIssueType] = useState('');

  return (
    <div className="complaint-page flex items-center justify-center min-h-screen px-4">
      <header className="absolute inset-x-0 top-0 z-50">
        <nav aria-label="Global" className="flex items-center justify-between p-6 lg:px-8">
          <div className="flex lg:flex-1">
            <Link to="/" className="-m-1.5 p-1.5">
              <img src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500" alt="ResolveX logo" className="h-8 w-auto" />
            </Link>
          </div>
          <div className="hidden lg:flex lg:gap-x-12">
            <Link to="/" className="text-sm/6 font-semibold text-blue-900 hover:text-blue-800 transition-colors">Overview</Link>
            <Link to="/complaint" className="text-sm/6 font-semibold text-blue-900 hover:text-blue-800 transition-colors">Reports</Link>
            <Link to="/noticeboard" className="text-sm/6 font-semibold text-blue-900 hover:text-blue-800 transition-colors">Notice</Link>
            <Link to="/about" className="text-sm/6 font-semibold text-blue-900 hover:text-blue-800 transition-colors">About</Link>
          </div>
          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            <Link to="/login" className="text-sm/6 font-semibold text-blue-900 hover:text-blue-800 transition-colors">Log in →</Link>
          </div>
        </nav>
      </header>

      <div className="form-card flex flex-col p-6 md:p-10 w-full max-w-3xl mt-24 mb-10">
        <div className="flex flex-row gap-2 items-center mb-6 border-b border-gray-200/50 pb-4">
          <svg className="fill-current text-red-600" xmlns="http://www.w3.org/2000/svg" height="35px" viewBox="0 -960 960 960" width="35px">
            <path d="M479.89-263q22.49 0 37.8-15.39 15.31-15.4 15.31-37.5Q533-338 517.79-354q-15.2-16-37.68-16t-37.8 15.89q-15.31 15.9-15.31 38 0 22.11 15.21 37.61 15.2 15.5 37.68 15.5ZM434.5-412h91v-282h-91v282ZM320-95 95-319.76V-640l224.76-225H640l225 224.76V-320L640.24-95H320Z" />
          </svg>
          <div className="font-[700] text-2xl font-['Montserrat'] text-red-600 uppercase tracking-tight">New Report</div>
        </div>

        <div className="text-gray-800">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-5 md:p-3">
            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-sm text-gray-700 ml-1">Privacy</label>
              <select
                value={privacy}
                onChange={(e) => setPrivacy(e.target.value)}
                className="rounded-md px-3 py-2 bg-white/90"
              >
                <option>Private</option>
                <option>Public</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-sm text-gray-700 ml-1">Name</label>
              <input type="text" defaultValue="Rumpa" readOnly className="rounded-md px-3 py-2 bg-white/50 text-gray-600" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-sm text-gray-700 ml-1">Department</label>
              <input type="text" defaultValue="CSE" readOnly className="rounded-md px-3 py-2 bg-white/50 text-gray-600" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-sm text-gray-700 ml-1">Student ID</label>
              <input type="text" defaultValue="2203109" readOnly className="rounded-md px-3 py-2 bg-white/50 text-gray-600" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-sm text-gray-700 ml-1">Issue Date</label>
              <input type="date" className="rounded-md px-3 py-2 bg-white/90" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-bold text-sm text-gray-700 ml-1">Issue Type</label>
              <select
                value={issueType}
                onChange={(e) => setIssueType(e.target.value)}
                className="rounded-md px-3 py-2 bg-white/90"
              >
                <option value="" disabled>--Select Category--</option>
                <option>Electrical</option>
                <option>Technical</option>
                <option>IT</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label className="font-bold text-sm text-gray-700 ml-1">Location</label>
              <input type="text" placeholder="Campus location..." className="rounded-md px-3 py-2 bg-white/90" />
            </div>
            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label className="font-bold text-sm text-gray-700 ml-1">Description</label>
              <textarea placeholder="Tell us what happened..." className="rounded-md px-3 py-2 h-24 bg-white/90 resize-none" />
            </div>
          </form>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 mt-6 md:px-3">
          <div className="flex items-center gap-2 text-gray-800 bg-blue-100/80 px-3 py-2 rounded-md border border-blue-200">
            <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" className="fill-blue-600">
              <path d="M422-422.5H176v-116h246v-246h116v246h246v116H538v246H422v-246Z" />
            </svg>
            <label className="bg-white px-2 py-0.5 rounded text-sm cursor-pointer hover:bg-gray-100 font-semibold shadow-sm">
              Choose file
              <input type="file" className="hidden" />
            </label>
            <p className="text-xs text-blue-900/70 truncate max-w-[120px]">No file chosen</p>
          </div>
          <button className="bg-red-600 text-white h-10 px-10 rounded-md font-bold hover:bg-red-700 transition-all shadow-lg active:scale-95">
            Submit
          </button>
        </div>
      </div>


    </div>
  );
}

export default ComplaintPage;
