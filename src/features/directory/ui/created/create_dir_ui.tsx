import { useState } from "react";
import { NewDirectory } from "./create_form";

export function CreateDirectoryUI() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  function toggleIsCreate() {
    setIsOpen(!isOpen)
  }

  return (
    <>
      <div className="flex flex-col gap-4">
        <button className="flex flex-row justify-center 
              items-center text-white bg-primary text-xl gap-2 px-10 py-2 rounded-xl
              active:bg-slate-700 focus-visible:bg-slate-700"
              onClick={toggleIsCreate}>
          <svg
            width="30"
            height="30"
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clip-path="url(#clip0_25_306)">
              <path
                d="M15 23.75H6.25C5.58696 23.75 4.95107 23.4866 4.48223 23.0178C4.01339 22.5489 3.75 21.913 3.75 21.25V7.5C3.75 6.83696 4.01339 6.20107 4.48223 5.73223C4.95107 5.26339 5.58696 5 6.25 5H11.25L15 8.75H23.75C24.413 8.75 25.0489 9.01339 25.5178 9.48223C25.9866 9.95107 26.25 10.587 26.25 11.25V15.625"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M20 23.75H27.5"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M23.75 20V27.5"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </g>
            <defs>
              <clipPath id="clip0_25_306">
                <rect width="30" height="30" fill="white" />
              </clipPath>
            </defs>
          </svg>
          Создать директорию
        </button>

        <div className="">
          {isOpen && <NewDirectory action={toggleIsCreate} />}
        </div>
      </div>
      
    </>
  );
}
