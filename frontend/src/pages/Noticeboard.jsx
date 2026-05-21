import { useState } from 'react';

const notices = [
  {
    id: 1,
    title: 'Dhinkachika Dhinkachika Dhikanka. Mon amar pagol hoye poddo',
    author: 'Admin',
    date: '23 June, 2026',
    category: 'Private',
    type: 'Feature',
    content:
      'Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.',
  },
];

function Noticeboard() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="noticeboard-page bg-gray-200 flex flex-col gap-4 min-h-screen p-4">
      <div className="flex h-16 justify-between items-center bg-cyan-100 static px-4 rounded-lg">
        <div className="flex items-center gap-2">
          <div className="opacity-50">
            <svg className="fill-current text-black mt-1" xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3">
              <path d="M440-160q-17 0-28.5-11.5T400-200v-240L168-736q-15-20-4.5-42t36.5-22h560q26 0 36.5 22t-4.5 42L560-440v240q0 17-11.5 28.5T520-160h-80Zm40-308 198-252H282l198 252Zm0 0Z" />
            </svg>
          </div>
          <div className="text-lg font-normal">Filter</div>
        </div>
        <div>
          <label className="text-lg mr-1 font-normal">Date</label>
          <input type="date" className="border rounded mr-7 pl-2 h-10 text-lg" />
        </div>
      </div>

      <div className="grid lg:grid-cols-4 sm:grid-cols-2 gap-4 mx-4">
        {notices.map((notice) => (
          <div key={notice.id} className="flex flex-col h-fit bg-white p-3 rounded">
            <div className="text-[19px] font-[500] font-serif text-wrap">{notice.title}</div>
            <div id="full-message-wrapper">
              <div className={`text-wrap text-justify ${expanded ? '' : 'hidden'}`}>
                {notice.content}
              </div>
              <div onClick={() => setExpanded(!expanded)} className="cursor-pointer text-blue-500 mt-2">
                {expanded ? 'Show less' : 'Show more'}
              </div>
            </div>

            <div className="flex flex-row justify-start text-gray-600 items-center mx-0.4 my-3">
              <div className="flex ml-3px items-center gap-1">
                <div>
                  <svg className="fill-current text-gray-600 mt-1" xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="22px" fill="#e3e3e3">
                    <path d="M367-527q-47-47-47-113t47-113q47-47 113-47t113 47q47 47 47 113t-47 113q-47 47-113 47t-113-47ZM160-160v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q66 0 130 15.5T736-378q29 15 46.5 43.5T800-272v112H160Zm80-80h480v-32q0-11-5.5-20T700-306q-54-27-109-40.5T480-360q-56 0-111 13.5T260-306q-9 5-14.5 14t-5.5 20v32Zm296.5-343.5Q560-607 560-640t-23.5-56.5Q513-720 480-720t-56.5 23.5Q400-673 400-640t23.5 56.5Q447-560 480-560t56.5-23.5ZM480-640Zm0 400Z" />
                  </svg>
                </div>
                <div className="font-['Nunito'] mr-7 ml-1 font-normal text-[18px]">{notice.author}</div>
              </div>
              <div className="flex items-center gap-1">
                <div>
                  <svg className="fill-current text-gray-600 mt-1" xmlns="http://www.w3.org/2000/svg" height="19px" viewBox="0 -960 960 960" width="21px" fill="#e3e3e3">
                    <path d="M200-640h560v-80H200v80Zm0 0v-80 80Zm0 560q-33 0-56.5-23.5T120-160v-560q0-33 23.5-56.5T200-800h40v-80h80v80h320v-80h80v80h40q33 0 56.5 23.5T840-720v227q-19-9-39-15t-41-9v-43H200v400h252q7 22 16.5 42T491-80H200Zm378.5-18.5Q520-157 520-240t58.5-141.5Q637-440 720-440t141.5 58.5Q920-323 920-240T861.5-98.5Q803-40 720-40T578.5-98.5ZM787-145l28-28-75-75v-112h-40v128l87 87Z" />
                  </svg>
                </div>
                <div className="font-['Nunito'] mr-4 ml-1 font-normal text-[16px]">{notice.date}</div>
              </div>
            </div>

            <div className="flex flex-row justify-between items-center">
              <div className="rounded-xl bg-purple-300 text-purple-900 px-2 py-1">{notice.category}</div>
              <div className="rounded-xl bg-pink-200 text-pink-500 px-2 py-1">{notice.type}</div>
              <div className="rounded-xl bg-blue-200 text-blue-800 px-2 py-1">Pagli</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Noticeboard;
